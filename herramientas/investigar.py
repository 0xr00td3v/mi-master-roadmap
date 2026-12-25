"""Índice privado por página, búsqueda y referencias. Python 3.10+."""
import argparse
import re
import sqlite3
import subprocess
import sys
import tempfile
from contextlib import closing
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
sys.path.insert(0, str(ROOT))
import atlas

LOCAL = ROOT / "generado"
DB = LOCAL / "investigacion.sqlite"


def paginas(p):
    if p.suffix.lower() == ".pdf":
        result = subprocess.run(["pdftotext", "-layout", str(p.resolve()), "-"],
                                check=True, capture_output=True, timeout=180)
        yield from result.stdout.decode("utf8").split("\f")
    else:
        yield p.read_text(encoding="utf8")


def indexar(carpeta, db=DB):
    db.parent.mkdir(exist_ok=True, parents=True)
    with tempfile.TemporaryDirectory(dir=db.parent) as d:
        tmp = Path(d) / "nuevo.db"
        with closing(sqlite3.connect(tmp)) as con:
            con.execute("CREATE VIRTUAL TABLE corpus USING fts5(titulo, pagina UNINDEXED, url UNINDEXED, texto)")
            for p in sorted(carpeta.rglob("*")):
                if p.is_symlink() or not p.is_file() or p.suffix.lower() not in {".pdf", ".txt", ".md"}:
                    continue
                for i, texto in enumerate(paginas(p), 1):
                    texto = " ".join(texto.split())
                    for j in range(0, len(texto), 1400):
                        con.execute("INSERT INTO corpus VALUES (?,?,?,?)",
                                    (str(p.relative_to(carpeta)), i, p.resolve().as_uri()+f"#page={i}", texto[j:j+1600]))
            con.commit()
            size = con.execute("SELECT count(*) FROM corpus").fetchone()[0]
        if not size:
            raise ValueError("Sin texto recuperable. Comprueba la ruta o aplica OCR al PDF escaneado.")
        tmp.replace(db)
    return size


def buscar(q, db=DB, hibrida=False, limite=8, exacta=False):
    if not db.is_file():
        raise ValueError("Primero ejecuta indexar")
    tokens = re.findall(r"\w+", q.lower())[:32]
    if not tokens:
        return []
    expr = '"' + " ".join(tokens) + '"' if exacta else " OR ".join('"'+w+'"' for w in dict.fromkeys(tokens))
    with closing(sqlite3.connect(db.as_uri()+'?mode=ro', uri=True)) as con:
        rows = con.execute("SELECT rowid,* FROM corpus WHERE corpus MATCH ? ORDER BY bm25(corpus) LIMIT ?",
                           (expr, max(40, limite))).fetchall()
        if not hibrida:
            return rows[:limite]
        import numpy as np
        from sklearn.feature_extraction.text import TfidfVectorizer
        from sklearn.decomposition import TruncatedSVD
        from sklearn.preprocessing import normalize
        docs = con.execute("SELECT rowid,* FROM corpus").fetchall()
    if len(docs) < 4:
        return rows[:limite]
    X = TfidfVectorizer(strip_accents="unicode", max_features=30000).fit_transform(
        [r[-1] for r in docs]+[q])
    dim = min(64, X.shape[0]-2, X.shape[1]-1)
    if dim < 2:
        return rows[:limite]
    latent = normalize(TruncatedSVD(dim, random_state=0).fit_transform(X))
    scores = latent[:-1] @ latent[-1]
    semantic = [docs[i] for i in np.argsort(-scores)[:40] if scores[i] > 0.05]
    rank = {}
    for order in (rows, semantic):
        for i, row in enumerate(order):
            rank[row] = rank.get(row, 0) + 1/(61+i)
    return sorted(rank, key=rank.get, reverse=True)[:limite]


class ArchivoLocal:
    def __init__(self, db=DB):
        self.db = db

    def __call__(self, query_or_queries, exclude_urls=()):
        result = {}
        queries = [query_or_queries] if isinstance(query_or_queries, str) else query_or_queries
        for q in queries:
            for _, title, page, url, text in buscar(q, self.db):
                if url not in exclude_urls:
                    result.setdefault(url, dict(url=url, title=f"{title} · p. {page}",
                                                description=title, snippets=[]))["snippets"].append(text)
        return list(result.values())[:4]


def ubicaciones(consultas, db=DB):
    if not db.is_file():
        return []
    lugares = {}
    for q in dict.fromkeys(consultas):
        for _, titulo, pagina, url, _ in buscar(q, db, exacta=True):
            lugar = lugares.setdefault(url, dict(titulo=titulo, pagina=pagina, url=url, consultas=[]))
            if q not in lugar["consultas"]:
                lugar["consultas"].append(q)
    return list(lugares.values())


def dossier(args):
    from herramientas.expediente import armar, guardar
    nodes, _ = atlas.load()
    if args.id not in nodes:
        raise ValueError("ID de tema desconocido")
    k = args.id
    consultas = [args.consulta] if args.consulta else [nodes[k]["en"], nodes[k]["t"]]
    rutas = ubicaciones(consultas)
    informe = armar(k, nodes, args.red, args.limite, args.consulta, rutas)
    informe["indice_local"] = DB.is_file()
    carpeta = guardar(informe, LOCAL / "investigaciones")
    for api, datos in informe["proveedores"].items():
        print(api, datos.get("error", datos.get("resultados")))
    print(len(informe["obras"]), "registros agrupados ·", len(rutas), "páginas locales ·",
          len(informe["sin_referencia_directa"]), "conceptos sin referencia directa")
    for i, obra in enumerate(informe["obras"], 1):
        f = obra["registros"][0]
        motivo = ", ".join(f.get("motivos", [])) or ("entidad" if f["tipo"] == "entidad" else
                  "título coincidente" if f["coincide_titulo"] else "revisar pertinencia")
        print(f"{i}. {f['titulo']} · {f['tipo']} · {f['origen']} · {motivo} · {f['url']}")
        if f.get("parte"):
            print("   ", f["parte"])
        if f.get("paginas_pdf"):
            print("    Coincidencias PDF ·", ", ".join(map(str, f["paginas_pdf"])))
        if obra["discrepancias"]:
            print("    Revisar", ", ".join(obra["discrepancias"]))
    for lugar in rutas:
        print(lugar["url"])
    for t in informe["posibles_terminos"]:
        print("Revisar término ·", t["termino"])
    print("Expediente y RIS ·", carpeta)
    if args.red and all("error" in estado for estado in informe["proveedores"].values()):
        raise SystemExit("Fallaron todos los proveedores solicitados. Se conservan los resultados locales.")


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="op", required=True)
    idx = sub.add_parser("indexar")
    idx.add_argument("carpeta", type=Path)
    search = sub.add_parser("buscar")
    search.add_argument("consulta")
    modo = search.add_mutually_exclusive_group()
    modo.add_argument("--hibrida", action="store_true")
    modo.add_argument("--exacta", action="store_true")
    from herramientas.catalogos import APIS
    d = sub.add_parser("expediente")
    d.add_argument("id")
    d.add_argument("--consulta", help="reemplaza el nombre público del tema")
    d.add_argument("--limite", type=int, choices=range(1, 21), default=5)
    d.add_argument("--red", nargs="+", choices=APIS, default=[], help="envía la consulta a estos catálogos")
    args = p.parse_args()
    if args.op == "expediente":
        return dossier(args)
    if args.op == "indexar":
        print(indexar(args.carpeta), "fragmentos")
    elif args.op == "buscar":
        for _, title, page, url, text in buscar(args.consulta, hibrida=args.hibrida, exacta=args.exacta):
            print(f"{title} · p. {page} · {url}\n{text[:280]}\n")


if __name__ == "__main__":
    try:
        main()
    except (ValueError, ImportError, sqlite3.Error) as exc:
        sys.exit(str(exc))
