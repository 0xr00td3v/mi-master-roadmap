"""Índice público del Atlas. Nunca se sirve la raíz de la bóveda."""
import base64
import json
import os
import re
import shutil
import subprocess
import tempfile
from http.server import BaseHTTPRequestHandler, HTTPServer
from pathlib import Path
from urllib.parse import urlsplit

from sistema import capas, atlas
from sistema.motor import roadmap

ROOT = Path(__file__).resolve().parents[1]
WEB = ROOT / "web"
MANIFEST = WEB / "publicacion.txt"
OUT = WEB / "dist"
PRIVATE = {"Hoy.md", "Catálogo.md", "Mis fuentes.md", "Bitácora de laboratorio.md", "Mi día.md"}
AREAS = {"conceptos", "aula", "campus", "guia", "biblioteca", "mapas", "rutas", "roadmap", "plantillas", "metodo"}
ASSETS = {".svg", ".pdf", ".canvas"}


def public_paths():
    seen = set()
    for raw in MANIFEST.read_text(encoding="utf8").splitlines():
        name = raw.strip()
        if not name or name.startswith("#"):
            continue
        p = Path(name)
        if (not p.parts or p.is_absolute() or p.as_posix() != name or name in seen
                or p.name in PRIVATE or "privado" in p.parts or any(s.startswith(".") for s in p.parts)
                or (p.parts[0] not in AREAS and name not in {"Inicio.md", "Manual de estudio.md"})
                or p.suffix not in ASSETS | {".md"} or not (ROOT/p).is_file()
                or (ROOT/p).resolve() != ROOT/p):
            raise SystemExit(f"Ruta no publicable o repetida en {MANIFEST.name} · {name}")
        seen.add(name)
        yield p


def public_note(path, source):
    """En los documentos mixtos solo salen los bloques del temario."""
    fm, body = roadmap.frontmatter(source)
    if path.parts[0] in {"roadmap", "rutas", "biblioteca"} and path.stem != "Campos de la ciencia (FORD)":
        blocks = []
        for kind in ("gen", "taller"):
            start, end = (f"%% {kind}:{suffix} %%" for suffix in ("inicio", "fin"))
            if kind == "taller" and start not in body and fm.get("tipo") != "unidad":
                continue
            if body.count(start) != 1 or body.count(end) != 1 or body.index(start) > body.index(end):
                raise SystemExit(f"Revisa los límites públicos de {path}")
            blocks.append(body.split(start)[1].split(end)[0].strip())
        body = "\n\n".join(blocks)
    if re.search(r"^## (?:Mi recorrido|Mis preguntas|Mi trabajo|Mis notas de lectura|Mis registros)\b", body, re.M):
        raise SystemExit(f"Hay una sección personal en el bloque público de {path}")
    title = re.search(r"^# (.+)$", body, re.M)
    name = fm.get("titulo") or (title[1] if title else path.stem)
    body = body.replace("<!-- Generado por estudio.py -->", "")
    body = re.sub(r"^# .+$", "", body, count=1, flags=re.M) if title else body
    return name, body.strip(), fm


def slug(value):
    return re.sub(r"[^a-z0-9]+", "-", capas.norm(value)).strip("-")


def make_index():
    paths = list(public_paths())
    nodes, root = roadmap.scan(ROOT)
    routes, tops = roadmap.scan_rutas(ROOT, nodes)
    for n in [*nodes.values(), *routes.values()]:
        if n["path"].relative_to(ROOT) not in paths:
            raise SystemExit(f"Falta aprobar el nodo curricular {n['id']} en {MANIFEST.name}")
    ideas, lookup = capas.graph()
    units = capas.activities(nodes, ideas)
    pages, assets, names = {}, {}, {}
    for p in paths:
        if p.parts[0] == "conceptos":
            continue
        if p.suffix in ASSETS:
            if p.name in assets:
                raise SystemExit(f"Adjunto ambiguo · {p.name}")
            assets[p.name] = base64.b64encode((ROOT/p).read_bytes()).decode("ascii")
            continue
        title, body, fm = public_note(p, (ROOT/p).read_text(encoding="utf8"))
        stem = p.stem
        group = p.parts[0] if len(p.parts) > 1 else "guia"
        key = fm.get("id") or "nota-" + slug(stem)
        if group == "biblioteca":
            key = "fuente-" + stem
        if key in pages or stem in names or not re.fullmatch(r"[A-Za-z0-9_-]+", key):
            raise SystemExit(f"Identificador duplicado o inválido · {p} · {key}")
        record = dict(title=title, stem=stem, kind=group, text=body, path=p.as_posix())
        if key in nodes:
            n = nodes[key]
            record.update(kind=n["tipo"], parent=n["padre"], code=n["codigo"],
                          children=[c["id"] for c in n["hijos"]], requires=n["requiere"])
            if key in units:
                record.update(idea=units[key]["idea"], topics=units[key]["temas"])
        elif key in routes:
            r = routes[key]
            record.update(kind="ruta", steps=[s["id"].replace("#^", "/") for s in r["pasos"]],
                          parent=r["padre"], level=r["cobertura"])
        elif group == "biblioteca":
            record.update(access=fm.get("acceso"), sourceType=fm.get("tipo"))
        elif stem.startswith("Def · "):
            term = stem.removeprefix("Def · ")
            record.update(kind="definicion", idea=lookup.get(capas.norm(term)), aliases=fm.get("aliases", []))
        elif "bases" in p.parts or "retos" in p.parts:
            record.update(kind="practica", code=stem.split()[0])
        elif "laboratorios" in p.parts:
            record.update(kind="laboratorio")
        names[stem] = key
        pages[key] = record

    # Las fichas y el atlas se complementan, con un solo destino para cada idea.
    for k, idea in ideas.items():
        key = "idea-" + k
        stem = "Def · " + idea["nombre"]
        local = pages.get(names.get(stem))
        if key in pages:
            raise SystemExit("Clave de idea duplicada · " + key)
        pages[key] = dict(title=idea["nombre"], stem=idea["nombre"], kind="idea", idea=k,
                          aliases=idea["alias"], text=local["text"] if local else "",
                          path=local["path"] if local else f"conceptos/{k}.md")
        if local:
            local["redirect"] = key
    for stem, key in names.items():
        names[stem] = pages[key].get("redirect", key)
    for key in [k for k, page in pages.items() if "redirect" in page]:
        del pages[key]
    return dict(**atlas.integrate(paths, pages, names, ideas), pages=pages, assets=assets, names=names, ideas=ideas,
                roots=[n["id"] for n in root["hijos"]], routes=[r["id"] for r in tops])


def summary(data):
    pages = list(data["pages"].values())
    print(f'{len(pages)} artículos y fichas · {len(data["ideas"])} conceptos · '
          f'{sum("steps" in p for p in pages)} rutas · '
          f'{sum(len(p.get("topics", {})) for p in pages)} temas · {len(data["assets"])} adjuntos', flush=True)


def build(check=False):
    data = make_index()
    summary(data)
    if not shutil.which("node") or not shutil.which("npm"):
        raise SystemExit("Instala Node.js 22+ con npm para construir la web. El HTML ya generado se abre sin Node.")
    with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
        folder = Path(tmp)
        if not (WEB / "node_modules/esbuild").exists():
            env = os.environ.copy()
            env.setdefault("npm_config_cache", str(folder/"cache"))
            subprocess.run([shutil.which("npm"), "ci", "--ignore-scripts", "--no-fund", "--no-audit"],
                           cwd=WEB, env=env, check=True)
        (folder/"data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
        subprocess.run(["node", "compilar.mjs", str(folder)], cwd=WEB, check=True)
        if check:
            subprocess.run(["node", "--test", "pruebas.mjs"], cwd=WEB, check=True)
        else:
            OUT.mkdir(exist_ok=True)
            (folder/"index.html").replace(OUT/"index.html")
            (OUT/".nojekyll").touch()
            print("Web lista · web/dist/index.html", flush=True)


def save_notes(profile):
    """Copia en disco de los apuntes del navegador. Conserva las diez últimas versiones."""
    if not isinstance(profile, dict) or not isinstance(profile.get("notes", {}), dict):
        raise ValueError("Formato de apuntes incorrecto")
    from datetime import datetime
    folder = atlas.home()/"apuntes-web"
    folder.mkdir(exist_ok=True)
    raw = json.dumps(profile, ensure_ascii=False, indent=1)
    target = atlas.home()/"apuntes-web.json"
    tmp = target.with_suffix(".tmp")
    tmp.write_text(raw, encoding="utf8")
    tmp.replace(target)
    copy = folder/(datetime.now().strftime("%Y%m%d-%H%M%S")+".json")
    copy.write_text(raw, encoding="utf8")
    for old in sorted(folder.glob("*.json"))[:-10]:
        old.unlink()
    return {"guardado": str(target), "notas": len(profile.get("notes", {}))}


def stamp():
    files = [MANIFEST, ROOT/"rutas/principal.yml", ROOT/"rutas/especializaciones/series.json", *(ROOT/p for p in public_paths()), *WEB.glob("*.mjs"), *WEB.glob("*.css"),
             WEB/"index.html", *capas.DATA.glob("*.tsv"), *(ROOT/"conceptos").glob("*.md")]
    return tuple(p.stat().st_mtime_ns for p in files)


def serve(port):
    if not 0 < port <= 65535:
        raise SystemExit("Elige un puerto entre 1 y 65535.")
    previous = stamp()

    import secrets
    token = secrets.token_hex(32)
    cards = make_index()["fichas"]

    class Atlas(BaseHTTPRequestHandler):
        def do_POST(self):
            if (self.path not in ("/api/eventos","/api/wiki","/api/apuntes") or self.headers.get("Host") not in
                    (f"127.0.0.1:{port}", f"localhost:{port}") or self.headers.get("X-Atlas") != token):
                return self.send_error(403)
            try:
                size = int(self.headers.get("Content-Length", "0"))
                if not 0 < size <= 8_000_000:
                    return self.send_error(413)
                request = json.loads(self.rfile.read(size))
                if self.path == "/api/apuntes":
                    events = save_notes(request)
                elif self.path == "/api/wiki":
                    from sistema.recursos import wiki
                    key, lang = request
                    events = wiki(cards[key],lang)
                else:
                    events = atlas.store(cards, request)
                body = json.dumps(events).encode()
            except (ValueError, KeyError, TypeError, OSError):
                return self.send_error(400)
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(body)))
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            nonlocal previous, cards
            if urlsplit(self.path).path not in ("/", "/index.html"):
                return self.send_error(404)
            try:
                current = stamp()
                if current != previous:
                    build()
                    cards = make_index()["fichas"]
                    previous = current
                content = (OUT/"index.html").read_bytes()
                if self.headers.get("Host") in (f"127.0.0.1:{port}", f"localhost:{port}"):
                    content = content.replace(b"<head>", f'<head><meta name="atlas-local" content="{token}">'.encode(),1)
                    content = content.replace(b"default-src 'none';", b"default-src 'none'; connect-src 'self';",1)
            except (OSError, subprocess.CalledProcessError, SystemExit) as exc:
                print(exc, flush=True)
                return self.send_error(503, "Revisa la terminal y recarga la pagina.")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)

    with HTTPServer(("127.0.0.1", port), Atlas) as server:
        print(f"Atlas local · http://127.0.0.1:{port}/ · Ctrl+C para salir", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def run(args):
    if args.accion == "indexar":
        data = make_index()
        summary(data)
        for key, page in data["pages"].items():
            try:
                print(key, "·", page["title"])
            except BrokenPipeError:
                break
        return
    build(check=args.accion == "validar")
    if args.accion == "servir":
        serve(args.puerto)
