"""Índice privado por página, búsqueda y preparación de esquemas. Python 3.10+."""
import argparse
import json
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


def buscar(q, db=DB, hibrida=False, limite=8):
    if not db.is_file():
        raise ValueError("Primero ejecuta indexar")
    tokens = list(dict.fromkeys(re.findall(r"\w+", q.lower())))[:32]
    if not tokens:
        return []
    expr = " OR ".join('"'+w+'"' for w in tokens)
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


def esquema(k, modelo):
    nodes, _ = atlas.load()
    if k not in nodes:
        raise ValueError("ID de tema desconocido")
    if not DB.exists():
        raise ValueError("Falta el índice local")
    from knowledge_storm import STORMWikiRunner, STORMWikiRunnerArguments, STORMWikiLMConfigs
    from knowledge_storm.lm import OllamaClient
    config = STORMWikiLMConfigs()
    for name in ("conv_simulator", "question_asker", "outline_gen", "article_gen", "article_polish"):
        lm = OllamaClient(model=modelo, url="http://localhost", port=11434, max_tokens=1000,
                          stop=("\n\n---",))
        getattr(config, "set_"+name+"_lm")(lm)
    destino = LOCAL / "borradores" / k
    destino.mkdir(exist_ok=True, parents=True)
    args = STORMWikiRunnerArguments(output_dir=str(destino), max_conv_turn=2, max_perspective=3,
                                    search_top_k=4, max_thread_num=1)
    runner = STORMWikiRunner(args, config, ArchivoLocal())
    runner.run(topic=re.sub(r"[^\w -]", " ", nodes[k]["en"]).strip() or k, do_research=True,
               do_generate_outline=True, do_generate_article=False, do_polish_article=False)
    print("Esquema pendiente de revisión", destino)


def main():
    p = argparse.ArgumentParser(description=__doc__)
    sub = p.add_subparsers(dest="op", required=True)
    idx = sub.add_parser("indexar")
    idx.add_argument("carpeta", type=Path)
    search = sub.add_parser("buscar")
    search.add_argument("consulta")
    search.add_argument("--hibrida", action="store_true")
    storm = sub.add_parser("storm")
    storm.add_argument("id")
    storm.add_argument("--modelo", required=True)
    args = p.parse_args()
    if args.op == "indexar":
        print(indexar(args.carpeta), "fragmentos")
    elif args.op == "buscar":
        for _, title, page, url, text in buscar(args.consulta, hibrida=args.hibrida):
            print(f"{title} · p. {page} · {url}\n{text[:280]}\n")
    else:
        esquema(args.id, args.modelo)


if __name__ == "__main__":
    main()
