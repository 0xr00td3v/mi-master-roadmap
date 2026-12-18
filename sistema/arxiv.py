"""Consultas locales, búsquedas opcionales Atom y fichas de arXiv."""
import csv
import re
from datetime import date
from pathlib import Path
from time import time
from urllib.parse import urlencode
from urllib.request import Request, urlopen
from xml.etree import ElementTree as ET

ROOT = Path(__file__).resolve().parents[1]
BASE = "https://arxiv.org"
API = "https://export.arxiv.org/api/query"
ATOM = "{http://www.w3.org/2005/Atom}"
CATEGORY = r"[a-z][a-z-]*(?:\.[a-zA-Z-]+)?"
IDENTIFIER = re.compile(
    rf"(?:arXiv:|https?://(?:www\.)?arxiv\.org/(?:abs|pdf)/)?"
    rf"(?P<id>(?:\d{{2}}(?:0[1-9]|1[0-2])\.\d{{4,5}}|{CATEGORY}/\d{{7}})"
    r"(?P<version>v[1-9]\d*)?)(?:\.pdf)?", re.ASCII)


def topics():
    with (ROOT/"campus/investigacion/temas.tsv").open(encoding="utf8") as f:
        return {r["area"]: (r["categoria"], r["busqueda"])
                for r in csv.DictReader(f, delimiter="\t")}


def search_link(term):
    return BASE + "/search/?" + urlencode(dict(query=term, searchtype="all"))


def register(commands):
    arxiv = commands.add_parser("arxiv", help="Temas, artículos y fichas de investigación")
    actions = arxiv.add_subparsers(dest="accion", required=True)
    actions.add_parser("temas", help="Ver las áreas del atlas y sus búsquedas")
    search = actions.add_parser("buscar", help="Enlaces locales o consulta opcional a la API")
    search.add_argument("texto", nargs="*")
    search.add_argument("--categoria")
    search.add_argument("--consultar", action="store_true", help="Pedir cinco resultados a arXiv")
    card = actions.add_parser("ficha", help="Aceptar ID, URL de resumen o de PDF")
    card.add_argument("id")
    card.add_argument("--guardar", action="store_true", help="Crear una ficha privada con versión")
    card.add_argument("--titulo", default="")
    card.add_argument("--catalogo", action="store_true", help="Añadir a Mis fuentes con título y versión")


def query(term, category, folder):
    """Una sola petición manual. Respeta un intervalo mínimo entre consultas locales."""
    parts = ["cat:" + category] if category else []
    if term:
        parts.append('all:"' + term.replace('"', ' ') + '"')
    params = urlencode(dict(search_query=" AND ".join(parts), max_results=5,
                            sortBy="submittedDate", sortOrder="descending"))
    folder.mkdir(parents=True, exist_ok=True)
    stamp = folder/"ultima-consulta-arxiv"
    if stamp.exists() and time()-stamp.stat().st_mtime < 3:
        raise SystemExit("Espera al menos tres segundos entre consultas a la API.")
    stamp.touch()
    request = Request(API + "?" + params, headers={
        "User-Agent": "MiMasterRoadmap/1.0 (+https://github.com/0xr00td3v/mi-master-roadmap)"})
    try:
        with urlopen(request, timeout=12) as stream:
            feed = ET.fromstring(stream.read(2_000_000))
        if feed.tag != ATOM+"feed":
            raise ValueError("Respuesta distinta de Atom")
        entries = feed.findall(ATOM+"entry")
        for item in entries:
            title = " ".join(item.findtext(ATOM+"title", "").split())
            identifier = IDENTIFIER.fullmatch(item.findtext(ATOM+"id", ""))
            if not identifier:
                raise ValueError("Entrada de error o sin identificador de arXiv")
            print(item.findtext(ATOM+"published", "")[:10], title)
            print(BASE+"/abs/"+identifier["id"])
        if not entries:
            print("Sin resultados. Prueba una frase más corta.")
    except (OSError, ValueError, ET.ParseError) as exc:
        raise SystemExit(f"No se pudo consultar arXiv ({exc}). Conserva los enlaces anteriores.")


def run(args, aula, add_source):
    if args.accion == "temas":
        for area, (category, term) in topics().items():
            print(area, "·", category, "·", term)
        print(BASE+"/category_taxonomy")
        return
    if args.accion == "buscar":
        term = " ".join(" ".join(args.texto).split())
        category = args.categoria
        if category:
            if not re.fullmatch(CATEGORY, category):
                raise SystemExit("Revisa la categoría en arxiv.org/category_taxonomy")
            print(f"{BASE}/list/{category}/recent")
        if term:
            print(search_link(term))
        if not (term or category):
            raise SystemExit("Escribe palabras de búsqueda o indica --categoria")
        if args.consultar:
            query(term, category, aula/"privado")
        return
    match = IDENTIFIER.fullmatch(args.id.strip())
    if not match:
        raise SystemExit("Usa un ID o URL de arXiv, por ejemplo 1706.03762v1.")
    key = match["id"]
    url = BASE+"/abs/"+key
    pdf = BASE+"/pdf/"+key
    print(url, pdf, sep="\n")
    if not (args.guardar or args.catalogo):
        return
    if not match["version"]:
        raise SystemExit("Consulta el historial y especifica la versión leída, como v1.")
    title = " ".join(args.titulo.split())
    if args.catalogo and not title:
        raise SystemExit("Usa --titulo para identificar el artículo en el catálogo.")
    if args.guardar:
        path = aula/"privado/arxiv"/(key.replace("/", "_")+".md")
        path.parent.mkdir(parents=True, exist_ok=True)
        try:
            with path.open("x", encoding="utf8") as f:
                f.write(f"""# arXiv {key}

{title or 'Título pendiente'} · [Resumen]({url}) · [PDF]({pdf}) · Ficha creada el {date.today()}
[[Observatorio arXiv]] · [[Réplica y publicación]]

## Procedencia
Autores, categoría, fecha de versión, cambios, DOI, revisión editorial, licencia y Zotero.

## Antes de leer
Unidad y folio físico · pregunta concreta · predicción refutable · prerrequisito pendiente.

## Qué sostiene el artículo
Afirmación en mis palabras · sección y página · figura o ecuación · supuestos · límites.

## Prueba independiente
Línea base · métrica y tolerancia fijadas antes de medir · datos permitidos · versiones · comando.

## Resultado y defensa
Resultado observado · discrepancia · qué lo refutaría · enlace al proyecto · próxima variante.
""")
            print(path)
        except FileExistsError:
            print("Ficha ya existente, sin sobrescribir.", path)
    if args.catalogo:
        add_source(f"{title} · arXiv {key}", url, "arXiv")
