#!/usr/bin/env python3
"""Atlas · biblioteca de investigación de Ciencias de la Computación.

El temario vive en temario/*.md como listas anidadas: cada línea es un tema y, entre
barras, su nombre en inglés (para buscar fuentes):

    # Arquitectura de computadores | Computer architecture
    - Unidad central de procesamiento | Central processing unit
      - Unidad aritmético-lógica | Arithmetic logic unit

Tus notas viven en notas/<id>.md (Obsidian). La web solo presenta.

    python3 atlas.py tree [tema] [--nivel N]   el árbol, como `tree` en Unix
    python3 atlas.py web [--puerto N]           la biblioteca en http://127.0.0.1:4321/
    python3 atlas.py construir                  web/dist/index.html, un archivo suelto
    python3 atlas.py validar                    comprueba el temario
"""
import argparse
import json
import re
import shutil
import subprocess
import sys
import tempfile
import threading
import unicodedata
from datetime import datetime
from http.server import BaseHTTPRequestHandler, ThreadingHTTPServer
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
TEMARIO = ROOT/"temario"
NOTAS = ROOT/"notas"
WEB = ROOT/"web"
RAIZ = dict(id="ciencias-de-la-computacion", t="Ciencias de la computación", en="Computer science")
ITEM = re.compile(r"^( *)- (.+?)\s*$")


def slug(text):
    text = unicodedata.normalize("NFKD", text).encode("ascii", "ignore").decode().lower()
    return re.sub(r"[^a-z0-9]+", "-", text).strip("-")


def parse_line(text):
    """'Título | English {id}' → (título, inglés, id explícito o None)."""
    explicit = None
    m = re.search(r"\{([a-z0-9-]+)\}\s*$", text)
    if m:
        explicit, text = m.group(1), text[:m.start()].rstrip()
    title, _, en = (p.strip() for p in text.partition("|"))
    return title, en or title, explicit


def load():
    """Devuelve (nodos por id, orden de recorrido). Cada nodo: t, en, padre, hijos, rama, prof."""
    nodes = {RAIZ["id"]: dict(t=RAIZ["t"], en=RAIZ["en"], padre=None, hijos=[], rama="", prof=0)}
    order = [RAIZ["id"]]
    errors = []
    files = sorted(TEMARIO.glob("*.md"))
    if not files:
        raise SystemExit("No hay archivos en temario/.")

    def add(title, en, explicit, parent, where):
        base = explicit or slug(title)
        key = base if base not in nodes else f"{base}-{slug(nodes[parent]['t'])}"
        if key in nodes:
            errors.append(f"{where}: «{title}» repetido bajo «{nodes[parent]['t']}». Usa {{id}} para distinguirlo.")
            return None
        nodes[key] = dict(t=title, en=en, padre=parent, hijos=[], rama="", prof=nodes[parent]["prof"] + 1)
        nodes[parent]["hijos"].append(key)
        order.append(key)
        return key

    for f in files:
        lines = f.read_text(encoding="utf8").splitlines()
        head = next((l for l in lines if l.startswith("# ")), None)
        if not head:
            errors.append(f"{f.name}: falta la línea «# Rama | Branch»")
            continue
        branch = add(*parse_line(head[2:]), RAIZ["id"], f.name)
        if not branch:
            continue
        stack = [(-1, branch)]
        for n, line in enumerate(lines, 1):
            if not line.strip() or line.startswith("#") or line.lstrip().startswith(">"):
                continue
            m = ITEM.match(line)
            if not m:
                errors.append(f"{f.name}:{n}: línea que no es «- tema»")
                continue
            indent = len(m.group(1))
            if indent % 2:
                errors.append(f"{f.name}:{n}: sangría impar (usa dos espacios por nivel)")
                continue
            while stack and stack[-1][0] >= indent:
                stack.pop()
            if indent // 2 > len(stack) - 1:
                errors.append(f"{f.name}:{n}: sangría que salta un nivel")
                continue
            key = add(*parse_line(m.group(2)), stack[-1][1], f"{f.name}:{n}")
            if key:
                stack.append((indent, key))
    if errors:
        raise SystemExit("Revisa el temario:\n  " + "\n  ".join(errors))
    for key in order:
        p = nodes[key]["padre"]
        nodes[key]["rama"] = key if p == RAIZ["id"] else (nodes[p]["rama"] if p else "")
    return nodes, order


def notes():
    """Tus notas de Obsidian: notas/<id>.md. El estado sale de `estado:` en su cabecera."""
    out = {}
    for f in sorted(p for p in NOTAS.glob("*.md") if p.stem != "README"):
        text = f.read_text(encoding="utf8")
        m = re.search(r"^estado:\s*(\S+)", text, re.M)
        out[f.stem] = dict(estado=(m.group(1) if m else "anotado"), texto=text)
    return out


def tree(args):
    nodes, _ = load()
    start = RAIZ["id"]
    if args.tema:
        wanted = slug(args.tema)
        start = next((k for k in nodes if k == wanted or slug(nodes[k]["t"]) == wanted), None)
        if not start:
            raise SystemExit(f"No encuentro «{args.tema}». Prueba con el id o el título exacto.")
    counts = dict(dirs=0, hojas=0)

    def walk(key, prefix, depth):
        kids = nodes[key]["hijos"]
        if args.nivel is not None and depth >= args.nivel:
            return
        for i, k in enumerate(kids):
            last = i == len(kids) - 1
            mark = "/" if nodes[k]["hijos"] else ""
            print(f"{prefix}{'└── ' if last else '├── '}{nodes[k]['t']}{mark}")
            counts["dirs" if nodes[k]["hijos"] else "hojas"] += 1
            walk(k, prefix + ("    " if last else "│   "), depth + 1)

    print(nodes[start]["t"] + "/")
    walk(start, "", 0)
    print(f"\n{counts['dirs']} temas con subtemas, {counts['hojas']} temas finales")


def data(local=False):
    nodes, order = load()
    payload = dict(generado=datetime.now().isoformat(timespec="minutes"), raiz=RAIZ["id"], orden=order,
                   temas={k: dict(t=n["t"], en=n["en"], p=n["padre"], h=n["hijos"], r=n["rama"], d=n["prof"])
                          for k, n in nodes.items()},
                   notas={}, vault=None)
    if local:
        payload["vault"] = str(ROOT)
        payload["notas"] = {k: v for k, v in notes().items() if k in nodes}
    return payload


def build(local=False, out=None):
    if not shutil.which("node"):
        raise SystemExit("Instala Node.js 22+ para construir la web.")
    if not all((WEB/"node_modules"/d/"package.json").exists() for d in ("esbuild", "d3-force")):
        subprocess.run(["npm", "ci", "--ignore-scripts", "--no-fund", "--no-audit"], cwd=WEB, check=True)
    target = out or WEB/"dist"/("local.html" if local else "index.html")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
        (Path(tmp)/"data.json").write_text(json.dumps(data(local), ensure_ascii=False, separators=(",", ":")),
                                         encoding="utf8")
        subprocess.run(["node", "compilar.mjs", tmp, str(target)], cwd=WEB, check=True)
    return target


def stamp():
    files = [*TEMARIO.glob("*.md"), *NOTAS.glob("*.md"), *WEB.glob("*.mjs"), *WEB.glob("*.css"), WEB/"index.html"]
    return tuple(sorted((str(p), p.stat().st_mtime_ns) for p in files if p.exists()))


def serve(port):
    state = dict(stamp=None)
    lock = threading.Lock()

    class Handler(BaseHTTPRequestHandler):
        def do_GET(self):
            if self.headers.get("Host") not in (f"127.0.0.1:{port}", f"localhost:{port}"):
                return self.send_error(403)
            if urlsplit(self.path).path not in ("/", "/index.html"):
                return self.send_error(404)
            try:
                with lock:
                    if stamp() != state["stamp"]:
                        build(local=True)
                        state["stamp"] = stamp()
                    body = (WEB/"dist/local.html").read_bytes()
            except (SystemExit, subprocess.CalledProcessError, OSError) as exc:
                print(exc, flush=True)
                return self.send_error(503, "Revisa la terminal")
            self.send_response(200)
            self.send_header("Content-Type", "text/html; charset=utf-8")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def log_message(self, *a):
            pass

    try:
        server = ThreadingHTTPServer(("127.0.0.1", port), Handler)
    except OSError:
        raise SystemExit(f"El puerto {port} está ocupado. Ciérralo con: fuser -k {port}/tcp")
    with server:
        print(f"Atlas · http://127.0.0.1:{port}/ · tus notas van en notas/ (Obsidian) · Ctrl+C para salir", flush=True)
        try:
            server.serve_forever()
        except KeyboardInterrupt:
            pass


def validate():
    nodes, _ = load()
    branches = nodes[RAIZ["id"]]["hijos"]
    leaves = sum(1 for n in nodes.values() if not n["hijos"])
    deep = max(n["prof"] for n in nodes.values())
    orphan = [k for k in notes() if k not in nodes and not k.startswith("_")]
    print(f"Temario correcto · {len(nodes)} temas · {len(branches)} ramas · {leaves} temas finales · "
          f"profundidad máxima {deep}")
    if orphan:
        print("Notas cuyo tema ya no existe (no se borran): " + ", ".join(orphan))
    return nodes


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd")
    t = sub.add_parser("tree", help="muestra el árbol del temario")
    t.add_argument("tema", nargs="?")
    t.add_argument("--nivel", "-L", type=int)
    w = sub.add_parser("web", help="abre la biblioteca en el navegador local")
    w.add_argument("--puerto", type=int, default=4321)
    sub.add_parser("construir", help="genera web/dist/index.html")
    sub.add_parser("validar", help="comprueba el temario")
    args = ap.parse_args()
    if args.cmd == "tree":
        tree(args)
    elif args.cmd == "web":
        serve(args.puerto)
    elif args.cmd == "construir":
        print(f"Web lista · {build().relative_to(ROOT)}")
    elif args.cmd == "validar":
        validate()
    else:
        ap.print_help()


if __name__ == "__main__":
    sys.exit(main())
