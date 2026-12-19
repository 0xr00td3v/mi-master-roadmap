"""Consultas explícitas. La caché local nunca forma parte de la publicación."""
import json
import sqlite3
from contextlib import closing
import subprocess
from datetime import date
from pathlib import Path
from urllib.parse import urlencode, quote
from urllib.request import Request, urlopen

from sistema.atlas import home, read


def request(base, **params):
    req = Request(base+"?"+urlencode(params), headers={
        "User-Agent":"AtlasEstudio/2.0 (https://github.com/0xr00td3v/mi-master-roadmap)"})
    with urlopen(req, timeout=10) as response:
        return json.loads(response.read(2_000_000))


def cache(key, lang):
    return home()/"cache"/"wikipedia"/f"{key}.{lang}.json"


def wiki(card, lang, refresh=False, title=None):
    if lang not in ("es","en"):
        raise ValueError("Idioma desconocido")
    file = cache(card["id"],lang)
    if file.exists() and not refresh:
        return read(file)
    base = "https://"+lang+".wikipedia.org"
    term = title or card["titulo"]
    if lang == "en" and not title and cache(card["id"],"es").exists():
        term = read(cache(card["id"],"es")).get("en") or term
    raw = request(base+"/w/api.php", action="query", format="json", formatversion=2,
                  titles=term, redirects=1, prop="extracts|info|pageprops|langlinks",
                  lllang="en", exintro=1, explaintext=1, exchars=950)
    page = raw["query"]["pages"][0]
    if "missing" in page or "disambiguation" in page.get("pageprops",{}):
        raise ValueError("Selecciona un título inequívoco con --titulo")
    rev = int(page["lastrevid"])
    item = dict(titulo=page["title"], resumen=page["extract"], fecha=str(date.today()),
                url=f"{base}/w/index.php?oldid={rev}", revision=rev,
                autores=base+"/w/index.php?"+urlencode(dict(title=page["title"],action="history")),
                en=next((v["title"] for v in page.get("langlinks",[]) if v["lang"]=="en"),None),
                qid=page.get("pageprops",{}).get("wikibase_item"), licencia="CC BY-SA 4.0")
    if not item["resumen"]:
        raise ValueError("Sin introducción en Wikipedia")
    file.parent.mkdir(parents=True,exist_ok=True)
    file.write_text(json.dumps(item, ensure_ascii=False),encoding="utf8")
    return item


def index(data):
    with closing(sqlite3.connect(home()/"indice.db")) as conn, conn as db:
        db.execute("DROP TABLE IF EXISTS textos")
        db.execute("CREATE VIRTUAL TABLE textos USING fts5(origen, texto)")
        rows = [(p["path"],p["title"]+"\n"+p["text"]) for p in data["pages"].values()]
        for f in (home()/"cache/wikipedia").glob("*.json"):
            rows.append((f.name,read(f)["resumen"]))
        for folder in ("documentos","cuaderno"):
            for f in (home()/folder).rglob("*"):
                if not f.is_file():
                    continue
                if f.suffix.lower()==".pdf":
                    text = subprocess.check_output(["pdftotext","-enc","UTF-8",str(f.resolve()),"-"]).decode()
                elif f.suffix.lower() in (".md",".txt"):
                    text = f.read_text(encoding="utf8")
                else:
                    continue
                rows.append((str(f),text))
        db.executemany("INSERT INTO textos VALUES (?,?)",rows)
    print(len(rows),"documentos indexados")


def register(commands):
    commands.add_parser("indexar")
    commands.add_parser("consultar").add_argument("texto")
    commands.add_parser("openalex").add_argument("texto")
    sub = commands.add_parser("wikipedia")
    sub.add_argument("id")
    sub.add_argument("--idioma",choices=["es","en"],default="es")
    sub.add_argument("--titulo")
    sub.add_argument("--actualizar",action="store_true")
    commands.add_parser("wikidata").add_argument("texto")
    commands.add_parser("importar-eventos").add_argument("archivo",type=Path)
    commands.add_parser("exportar-eventos")
    commands.add_parser("programa")
    commands.add_parser("obsidian")
    sub = commands.add_parser("importar-apuntes", help="Pasar los apuntes del navegador al cuaderno de Obsidian")
    sub.add_argument("archivo", type=Path, nargs="?", help="JSON exportado; por defecto ATLAS_HOME/apuntes-web.json")
    commands.add_parser("respaldo", help="Copia comprimida de ATLAS_HOME (cuaderno, eventos, apuntes)")


def run(a,data):
    if a.cmd=="indexar":
        return index(data)
    if a.cmd=="consultar":
        if not (home()/"indice.db").exists():
            index(data)
        with closing(sqlite3.connect(home()/"indice.db")) as conn, conn as db:
            for row in db.execute("SELECT origen,snippet(textos,1,'[',']','…',18) FROM textos "
                                  "WHERE textos MATCH ? ORDER BY rank LIMIT 20",
                                  ('"'+a.texto.replace('"','""')+'"',)):
                print(*row,sep=" · ")
        return
    if a.cmd=="wikipedia":
        out=wiki(data["fichas"][a.id],a.idioma,a.actualizar or bool(a.titulo),a.titulo)
    elif a.cmd=="wikidata":
        out=request("https://www.wikidata.org/w/api.php",action="wbsearchentities",
                    search=a.texto,language="es",format="json",limit=5)["search"]
    else:
        result=request("https://api.openalex.org/works",search=a.texto,per_page=5)
        out=[{k:v.get(k) for k in ("id","title","doi","cited_by_count","publication_year")}
             for v in result["results"]]
    if a.cmd!="wikipedia":
        import hashlib
        folder=home()/"bandeja"
        folder.mkdir(exist_ok=True)
        target=folder/(a.cmd+"-"+hashlib.sha256(a.texto.encode()).hexdigest()[:16]+".json")
        target.write_text(json.dumps(out,ensure_ascii=False,indent=2),encoding="utf8")
        print(target)
    print(json.dumps(out,ensure_ascii=False,indent=2))
