"""Índice público del Atlas. Nunca se sirve la raíz de la bóveda."""
import base64
import json
import os
import re
import shutil
import subprocess
import tempfile
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer as HTTPServer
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


def build(check=False, local=False):
    """Compila el lector: un único HTML de solo lectura en web/dist/index.html."""
    from sistema import lector
    make_index()  # valida temario, fichas y enlaces antes de publicar
    data = lector.make_data(local=local)
    if not shutil.which("node") or not shutil.which("npm"):
        raise SystemExit("Instala Node.js 22+ con npm para construir la web. El HTML ya generado se abre sin Node.")
    with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
        folder = Path(tmp)
        installed = WEB/"node_modules/.package-lock.json"
        if (not installed.exists()
                or installed.stat().st_mtime_ns < (WEB/"package-lock.json").stat().st_mtime_ns
                or not {k for k in json.loads((WEB/"package-lock.json").read_text(encoding="utf8"))["packages"] if k}
                       <= json.loads(installed.read_text(encoding="utf8")).get("packages", {}).keys()):
            print("Instalando las dependencias de la web (npm ci)…", flush=True)
            env = os.environ.copy()
            env.setdefault("npm_config_cache", str(folder/"cache"))
            subprocess.run([shutil.which("npm"), "ci", "--ignore-scripts", "--no-fund", "--no-audit"],
                           cwd=WEB, env=env, check=True)
        (folder/"data.json").write_text(json.dumps(data, ensure_ascii=False, separators=(",", ":")), encoding="utf8")
        subprocess.run(["node", "compilar.mjs", str(folder)], cwd=WEB, check=True)
        if check:
            subprocess.run(["node", "--test", "pruebas.mjs"], cwd=WEB, check=True)
        else:
            target = OUT/("local.html" if local else "index.html")
            OUT.mkdir(exist_ok=True)
            (folder/"index.html").replace(target)
            (OUT/".nojekyll").touch()
            print(f"Web lista · {target.relative_to(ROOT)}", flush=True)


def stamp():
    files = [ROOT/"Roadmap.md", *(ROOT/"conceptos").glob("*.md"), *WEB.glob("*.mjs"), *WEB.glob("*.css"),
             WEB/"index.html", atlas.home()/"progreso.db"]
    return tuple(p.stat().st_mtime_ns if p.exists() else 0 for p in files)


def serve(port):
    """Solo lectura: presenta el roadmap y las fichas. Escribes en Obsidian; la página se rehace sola."""
    if not 0 < port <= 65535:
        raise SystemExit("Elige un puerto entre 1 y 65535.")
    previous = None  # la primera visita siempre reconstruye: local.html puede ser de otra versión
    import threading
    lock = threading.Lock()  # el servidor atiende en paralelo (Python carga varios archivos a la vez)

    class Atlas(BaseHTTPRequestHandler):
        def do_GET(self):
            nonlocal previous
            path = urlsplit(self.path).path
            if self.headers.get("Host") not in (f"127.0.0.1:{port}", f"localhost:{port}"):
                return self.send_error(403)
            if path.startswith("/pyodide/"):
                return self.python(path.removeprefix("/pyodide/"))
            if path not in ("/", "/index.html"):
                return self.send_error(404)
            try:
                with lock:
                    current = stamp()
                    if current != previous or not (OUT/"local.html").exists():
                        build(local=True)
                        previous = stamp()
                    content = (OUT/"local.html").read_bytes()
            except (OSError, ValueError, subprocess.CalledProcessError, SystemExit) as exc:
                print(exc, flush=True)
                return self.send_error(503, "Revisa la terminal y recarga la pagina.")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)

        def python(self, name):
            """Python en el navegador sin conexión: los archivos de Pyodide instalados con npm."""
            types = {".js": "text/javascript", ".mjs": "text/javascript", ".wasm": "application/wasm",
                     ".zip": "application/zip", ".json": "application/json"}
            folder = WEB/"node_modules/pyodide"
            target = folder/name
            if "/" in name or target.suffix not in types or not target.is_file():
                return self.send_error(404)
            content = target.read_bytes()
            self.send_response(200)
            self.send_header("Content-Type", types[target.suffix])
            self.send_header("Cache-Control", "max-age=86400")
            self.send_header("Content-Length", str(len(content)))
            self.end_headers()
            self.wfile.write(content)

        def log_message(self, *args):
            pass

    try:
        server = HTTPServer(("127.0.0.1", port), Atlas)
    except OSError as exc:
        if exc.errno == 98 or "in use" in str(exc):
            raise SystemExit(f"El puerto {port} ya está en uso (¿otro «estudio.py web» abierto?).\n"
                             f"Ciérralo con: fuser -k {port}/tcp\n"
                             f"o usa otro: python3 estudio.py web servir --puerto {port + 1}")
        raise
    with server:
        print(f"Atlas local · http://127.0.0.1:{port}/ · escribe en Obsidian y recarga · Ctrl+C para salir", flush=True)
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
    if args.accion == "servir":
        return serve(args.puerto)
    build(check=args.accion == "validar")
