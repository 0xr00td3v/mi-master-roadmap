"""Resuelve fuentes concretas para cada tema del temario y las guarda en datos/fuentes-temas.json.

    python3 herramientas/resolver_fuentes.py [--limite N] [--sin-articulos] [--correo tu@correo]

Para cada tema busca:
  - su artículo exacto en Wikipedia en inglés (por su nombre en inglés, siguiendo redirecciones)
    y en español (por el enlace interlingüe de Wikidata o por su título en español);
  - su elemento de Wikidata;
  - hasta tres artículos científicos de OpenAlex cuyo título contiene el nombre del tema,
    primero revisiones y después los más citados, con enlace abierto cuando existe.

Solo guarda lo que existe de verdad: un artículo de Wikipedia que no aparece o que es una página de
desambiguación no se guarda. Necesita conexión a internet; se ejecuta desde tu equipo. Solo usa la biblioteca estándar.
"""
import argparse
import importlib.util
import json
import sys
import threading
import time
import urllib.error
import urllib.parse
import urllib.request
from concurrent.futures import ThreadPoolExecutor
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
SALIDA = ROOT/"datos"/"fuentes-temas.json"
AGENTE = "BibliotecaCC/1.0 (https://github.com/0xr00td3v/mi-master-roadmap)"

spec = importlib.util.spec_from_file_location("atlas", ROOT/"atlas.py")
atlas = importlib.util.module_from_spec(spec)
spec.loader.exec_module(atlas)


class Ritmo:
    """Limita las peticiones por segundo entre todos los hilos."""

    def __init__(self, por_segundo):
        self.intervalo, self.siguiente, self.cerrojo = 1 / por_segundo, 0.0, threading.Lock()

    def esperar(self):
        with self.cerrojo:
            ahora = time.monotonic()
            espera = self.siguiente - ahora
            self.siguiente = max(ahora, self.siguiente) + self.intervalo
        if espera > 0:
            time.sleep(espera)


def pedir(url, ritmo, intentos=5):
    for i in range(intentos):
        ritmo.esperar()
        try:
            req = urllib.request.Request(url, headers={"User-Agent": AGENTE, "Accept": "application/json"})
            with urllib.request.urlopen(req, timeout=30) as r:
                return json.load(r)
        except urllib.error.HTTPError as e:
            if e.code in (429, 500, 502, 503, 504):
                time.sleep(2 ** i)
                continue
            return None
        except (urllib.error.URLError, TimeoutError, json.JSONDecodeError):
            time.sleep(2 ** i)
    return None


def wikipedia(lang, titulos, ritmo):
    """{título pedido: (título final, QID)} para los que existen y no son desambiguación."""
    out = {}
    lista = sorted(set(t for t in titulos if t and len(t) < 250))
    for i in range(0, len(lista), 50):
        lote = lista[i:i + 50]
        q = urllib.parse.urlencode({"action": "query", "format": "json", "formatversion": 2, "redirects": 1,
                                    "prop": "pageprops", "ppprop": "wikibase_item|disambiguation",
                                    "titles": "|".join(lote)})
        d = pedir(f"https://{lang}.wikipedia.org/w/api.php?{q}", ritmo)
        if not d:
            continue
        cadena = {}
        for clave in ("normalized", "redirects"):
            for x in d.get("query", {}).get(clave, []):
                cadena[x["from"]] = x["to"]
        paginas = {p["title"]: p for p in d.get("query", {}).get("pages", [])}
        for t in lote:
            final = t
            for _ in range(3):
                final = cadena.get(final, final)
            p = paginas.get(final)
            if not p or p.get("missing") or p.get("invalid") or "disambiguation" in p.get("pageprops", {}):
                continue
            out[t] = (p["title"], p.get("pageprops", {}).get("wikibase_item"))
    return out


def wikidata(qids, ritmo):
    """{QID: {'es': título, 'en': título}} a partir de los enlaces interlingüísticos."""
    out = {}
    lista = sorted(set(q for q in qids if q))
    for i in range(0, len(lista), 50):
        q = urllib.parse.urlencode({"action": "wbgetentities", "format": "json", "props": "sitelinks",
                                    "sitefilter": "eswiki|enwiki", "ids": "|".join(lista[i:i + 50])})
        d = pedir(f"https://www.wikidata.org/w/api.php?{q}", ritmo)
        for qid, e in (d or {}).get("entities", {}).items():
            s = e.get("sitelinks", {})
            out[qid] = {k[:2]: v["title"] for k, v in s.items()}
    return out


def openalex(nombre, ritmo, correo):
    """Hasta tres trabajos cuyo título contiene el nombre: revisiones primero y después por citas."""
    filtro = f'title.search:"{nombre.replace(chr(34), "")}"'
    q = {"filter": filtro, "sort": "cited_by_count:desc", "per_page": 10,
         "select": "display_name,publication_year,doi,type,cited_by_count,open_access,primary_location"}
    if correo:
        q["mailto"] = correo
    d = pedir("https://api.openalex.org/works?" + urllib.parse.urlencode(q), ritmo)
    trabajos = []
    for w in (d or {}).get("results", []):
        url = (w.get("open_access") or {}).get("oa_url") or w.get("doi") or \
            ((w.get("primary_location") or {}).get("landing_page_url"))
        if not url or not url.startswith(("https://", "http://")) or not w.get("display_name"):
            continue
        trabajos.append((w["type"] == "review", w.get("cited_by_count") or 0, w["display_name"].strip(),
                         w.get("publication_year"), url))
    trabajos.sort(key=lambda x: (not x[0], -x[1]))
    return [[t, a, u, 1 if r else 0] for r, _, t, a, u in trabajos[:3]]


def buscable(nombre):
    """Evita buscar artículos para nombres demasiado cortos o genéricos."""
    palabras = [p for p in nombre.replace("-", " ").split() if len(p) > 1]
    return len(nombre) >= 6 and (len(palabras) >= 2 or len(nombre) >= 8)


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--limite", type=int, help="solo los primeros N temas (para probar)")
    ap.add_argument("--sin-articulos", action="store_true", help="solo Wikipedia y Wikidata")
    ap.add_argument("--correo", default="", help="correo para el grupo educado de OpenAlex")
    args = ap.parse_args()

    nodes, order = atlas.load()
    temas = [k for k in order if nodes[k]["k"] != "raiz"][: args.limite]
    wiki_ritmo, oa_ritmo = Ritmo(5), Ritmo(8)
    t0 = time.time()

    en = wikipedia("en", [nodes[k]["en"] for k in temas], wiki_ritmo)
    print(f"Wikipedia en inglés: {len(en)} artículos para {len(temas)} temas", flush=True)
    faltan = [k for k in temas if nodes[k]["en"] not in en]
    es_directo = wikipedia("es", [nodes[k]["t"] for k in faltan], wiki_ritmo)
    print(f"Wikipedia en español por título: {len(es_directo)} más", flush=True)
    qids = [v[1] for v in en.values()] + [v[1] for v in es_directo.values()]
    enlaces = wikidata(qids, wiki_ritmo)
    print(f"Wikidata: {len(enlaces)} elementos", flush=True)

    # Una ejecución parcial no debe borrar resultados de otros temas.
    datos = json.loads(SALIDA.read_text(encoding="utf8")) if SALIDA.exists() else {}
    for k in temas:
        n = nodes[k]
        w, qid = {}, None
        if n["en"] in en:
            w["en"], qid = en[n["en"]]
        elif n["t"] in es_directo:
            w["es"], qid = es_directo[n["t"]]
        if qid:
            w.update({lang: t for lang, t in enlaces.get(qid, {}).items() if lang not in w})
        entrada = {}
        if w:
            entrada["w"] = w
        if qid:
            entrada["q"] = qid
        if entrada:
            datos.setdefault(k, {}).update(entrada)

    if not args.sin_articulos:
        candidatos = [k for k in temas if nodes[k]["k"] != "grupo" and buscable(nodes[k]["en"])]
        hechos = [0]

        def uno(k):
            p = openalex(nodes[k]["en"], oa_ritmo, args.correo)
            hechos[0] += 1
            if hechos[0] % 500 == 0:
                print(f"OpenAlex: {hechos[0]}/{len(candidatos)} · {time.time() - t0:.0f} s", flush=True)
            return k, p
        with ThreadPoolExecutor(6) as ex:
            for k, p in ex.map(uno, candidatos):
                if p:
                    datos.setdefault(k, {})["p"] = p

    SALIDA.parent.mkdir(exist_ok=True)
    temporal = SALIDA.with_suffix(".tmp")
    temporal.write_text(json.dumps(dict(sorted(datos.items())), ensure_ascii=False, separators=(",", ":")) + "\n",
                      encoding="utf8")
    temporal.replace(SALIDA)
    con_w = sum(1 for v in datos.values() if "w" in v)
    con_p = sum(1 for v in datos.values() if "p" in v)
    print(f"Listo en {time.time() - t0:.0f} s · {len(temas)} temas · {con_w} con Wikipedia · "
          f"{con_p} con artículos · {SALIDA.relative_to(ROOT)}")


if __name__ == "__main__":
    sys.exit(main())
