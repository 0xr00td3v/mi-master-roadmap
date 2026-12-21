"""Consultas bibliográficas explícitas. Solo se envía la cadena pública de búsqueda."""
import json
from html import unescape
import os
import re
import time
from urllib.parse import urlencode, urlsplit
from urllib.request import Request, build_opener, HTTPRedirectHandler
from urllib.error import HTTPError
from xml.etree import ElementTree as ET

APIS = {
    "crossref": "https://api.crossref.org/works",
    "openalex": "https://api.openalex.org/works",
    "semantic": "https://api.semanticscholar.org/graph/v1/paper/search",
    "dblp": "https://dblp.org/search/publ/api",
    "arxiv": "https://export.arxiv.org/api/query",
    "wikidata": "https://www.wikidata.org/w/api.php",
}


def limpio(valor):
    return " ".join(str(valor or "").split())


def ficha(titulo, url, tipo="artículo", autores=(), anio=None, doi=None, **extras):
    doi = re.sub(r"^(https?://(dx\.)?doi.org/|doi:\s*)", "", limpio(doi).lower())
    if not re.fullmatch(r"10\.\d{4,9}/\S+", doi):
        doi = ""
    url = limpio(url) or ("https://doi.org/" + doi if doi else "")
    if not limpio(titulo) or urlsplit(url).scheme not in ("https", "http") or not urlsplit(url).hostname:
        raise ValueError("Registro sin título o URL pública")
    return dict(titulo=limpio(unescape(re.sub(r"<[^>]+>", "", titulo))), url=url, tipo=limpio(tipo), doi=doi,
                autores=[limpio(a) for a in autores if limpio(a)], anio=limpio(anio), **extras)


def primero(x):
    return (x or [""])[0]


def normalizar(api, raw):
    if api == "arxiv":
        raiz = ET.fromstring(raw)
        if raiz.tag != "{http://www.w3.org/2005/Atom}feed":
            raise ValueError("Se esperaba Atom")
        for e in raiz.findall("{*}entry"):
            url = e.findtext("{*}id", "").replace("http://arxiv.org/", "https://arxiv.org/")
            if "/api/errors" in url:
                raise ValueError("Consulta rechazada")
            yield ficha(e.findtext("{*}title"), url, "preprint",
                        [x.text for x in e.findall("{*}author/{*}name")],
                        e.findtext("{*}published", "")[:4], e.findtext("{*}doi"))
        return
    data = json.loads(raw)
    if "error" in data:
        raise ValueError("Error del proveedor")
    if api == "crossref":
        for r in data["message"]["items"]:
            autores = [a.get("name") or ", ".join(filter(None, [a.get("family"), a.get("given")]))
                       for a in r.get("author", [])]
            fecha = r.get("issued", {}).get("date-parts") or [[]]
            yield ficha(primero(r.get("title")), r.get("URL"), r.get("type"), autores,
                        primero(fecha[0]), r.get("DOI"), obra=primero(r.get("container-title")),
                        paginas=r.get("page", ""))
    elif api == "openalex":
        for r in data["results"]:
            yield ficha(r.get("display_name"), r["id"], r.get("type"),
                        [a["author"]["display_name"] for a in r["authorships"]],
                        r.get("publication_year"), r.get("doi"),
                        palabras=[limpio(x["display_name"]) for x in r.get("keywords") or []])
    elif api == "semantic":
        for r in data["data"]:
            yield ficha(r["title"], r["url"], "publicación", [a["name"] for a in r["authors"]],
                        r.get("year"), (r.get("externalIds") or {}).get("DOI"))
    elif api == "dblp":
        for hit in data["result"]["hits"].get("hit", []):
            r = hit["info"]
            autores = r.get("authors", {}).get("author", [])
            if not isinstance(autores, list):
                autores = [autores]
            yield ficha(r["title"], r["url"], r.get("type"),
                        [a["text"] if isinstance(a, dict) else a for a in autores],
                        r.get("year"), r.get("doi"), paginas=r.get("pages", ""))
    elif api == "wikidata":
        for r in data["search"]:
            yield ficha(r["label"], "https://www.wikidata.org/wiki/" + r["id"], "entidad")


class SinRedireccion(HTTPRedirectHandler):
    def redirect_request(self, *args):
        return None


def consultar(api, q, n):
    params = {
        "crossref": {"query.bibliographic": q, "rows": n},
        "openalex": {"search": q, "per_page": n},
        "semantic": {"query": q, "limit": n, "fields": "title,url,year,authors,externalIds"},
        "dblp": {"q": q, "format": "json", "h": n},
        "arxiv": {"search_query": 'all:"'+q.replace('"', '')+'"', "max_results": n},
        "wikidata": {"action": "wbsearchentities", "search": q, "language": "en",
                     "limit": n, "format": "json"},
    }[api]
    headers = {"User-Agent": "BibliotecaCC/2.0 (https://github.com/0xr00td3v/mi-master-roadmap)"}
    if api == "openalex" and os.getenv("OPENALEX_API_KEY"):
        params["api_key"] = os.environ["OPENALEX_API_KEY"]
    if api == "semantic" and os.getenv("S2_API_KEY"):
        headers["x-api-key"] = os.environ["S2_API_KEY"]
    req = Request(APIS[api] + "?" + urlencode(params), headers=headers)
    with build_opener(SinRedireccion).open(req, timeout=14) as r:
        raw = r.read(4_000_001)
    if len(raw) > 4_000_000:
        raise ValueError("Respuesta demasiado grande")
    if raw.lstrip().lower().startswith((b"<!doctype html", b"<html")):
        raise ValueError("HTML en lugar de metadatos")
    return list(normalizar(api, raw))[:n]


def federar(apis, q, n, pedir=consultar):
    estados, filas = {}, []
    for api in dict.fromkeys(apis):
        inicio = time.monotonic()
        try:
            lote = pedir(api, q, n)
            filas.extend(dict(f, origen=api) for f in lote)
            estados[api] = {"resultados": len(lote)}
        except HTTPError as exc:
            estados[api] = {"error": f"HTTP {exc.code}"}
        except ValueError as exc:
            estados[api] = {"error": "Respuesta HTML" if str(exc).startswith("HTML ") else "Datos inválidos"}
        except (OSError, TypeError, KeyError, AttributeError, ET.ParseError) as exc:
            estados[api] = {"error": type(exc).__name__}
        estados[api]["segundos"] = round(time.monotonic()-inicio, 2)
    return estados, filas
