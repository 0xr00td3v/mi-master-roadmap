#!/usr/bin/env python3
"""Atlas · biblioteca de investigación de Ciencias de la Computación.

El temario vive en temario/<grupo>/<NN-área>.md. Cada área lleva una cabecera con sus
datos (base, prueba de dominio, materiales) y una lista anidada: subtemas, sus cinco
niveles («1 · …» a «5 · …») y el desglose de conceptos. Entre barras va el nombre en
inglés, que sirve para buscar fuentes:

    # Arquitectura y microarquitectura | Computer architecture
    - CPU | Central processing unit
      - 1 · Contador y registros | Program counter and registers
      - Ruta de datos | Datapath
        - Unidad aritmético-lógica | Arithmetic logic unit

Tus notas viven en notas/<id>.md (Obsidian). La web solo presenta.

    python3 atlas.py tree [tema] [-L N] [--hasta 1-5]   el árbol, como `tree` en Unix
    python3 atlas.py web [--puerto N]                    la biblioteca en http://127.0.0.1:4321/
    python3 atlas.py construir                           web/dist/index.html, un archivo suelto
    python3 atlas.py validar                             comprueba el temario
    python3 atlas.py obsidian                            una nota enlazada por tema en explorar/
"""
import argparse
import signal
import html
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
EXPLORAR = ROOT/"explorar"
FUENTES_TEMAS = ROOT/"datos"/"fuentes-temas.json"
WEB = ROOT/"web"
RAIZ = dict(id="ciencias-de-la-computacion", t="Ciencias de la computación", en="Computer science")
ITEM = re.compile(r"^( *)- (.+?)\s*$")
NIVEL = re.compile(r"^([1-5]) · (.+)$")
NIVELES = {1: "Básico", 2: "Intermedio", 3: "Avanzado", 4: "Especialización", 5: "Investigación"}
CAMPOS = {"area", "base", "nota", "prueba", "materiales"}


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


def fuentes():
    """temario/_fuentes.md: lista numerada «N. [Título](url) — tipo · idioma». ⭐ marca las destacadas."""
    out = {}
    f = TEMARIO/"_fuentes.md"
    if not f.exists():
        return out
    for line in f.read_text(encoding="utf8").splitlines():
        m = re.match(r"^(\d+)\.\s+(⭐\s*)?\[(.+?)\]\((\S+?)\)(?:\s+—\s+(.+))?$", line.strip())
        if m:
            tipo, _, idioma = (m.group(5) or "").partition(" · ")
            out[m.group(1)] = dict(t=m.group(3), u=m.group(4), k=tipo.strip(), l=idioma.strip(), s=bool(m.group(2)))
    meta = TEMARIO.parent/"relaciones/bibliografia.json"
    if meta.exists():
        for i, ficha in json.loads(meta.read_text(encoding="utf8")).items():
            if i not in out or set(ficha) - {"autores","anio","doi","titulo","pdf","institucion","curso","edicion","parte"}:
                raise ValueError(f"Ficha bibliográfica desconocida {i}")
            if "doi" in ficha:
                doi = ficha["doi"]
                if not re.fullmatch(r"10\.48550/arxiv\.[0-9]{4}\.[0-9]{4,5}", doi):
                    raise ValueError(f"DOI de prepublicación inválido {i}")
                num = doi.split(".")[-2:]
                origen = "https://arxiv.org/abs/" + ".".join(num)
                if (out[i]["u"] != origen or ficha.get("pdf") != origen.replace("/abs/", "/pdf/")
                        or not ficha.get("autores") or not isinstance(ficha.get("anio"), int)):
                    raise ValueError(f"Registro de arXiv incoherente {i}")
            out[i].update(ficha)
    return out


def sentidos(nodes):
    p = TEMARIO.parent/"relaciones/sentidos.json"
    if not p.exists():
        return {}
    datos = json.loads(p.read_text(encoding="utf8"))
    grupos = {}
    for k, v in nodes.items():
        if v["k"] == "concepto":
            grupos.setdefault(v["t"], []).append(k)
    if {t for t, ids in grupos.items() if len(ids)>1} != set(datos):
        raise ValueError("Revisa los títulos nuevos o retirados en relaciones/sentidos.json")
    for t, (tipo, ids) in datos.items():
        if tipo not in {"concepto compartido", "usos relacionados", "sentidos distintos"} or sorted(ids) != sorted(grupos[t]):
            raise ValueError(f"Revisa los contextos de {t}")
    return datos


def load():
    """Devuelve (nodos por id, orden de recorrido).

    Cada nodo: t, en, padre, hijos, prof, k (raiz, grupo, area, subtema, nivel, concepto),
    n (nivel de estudio 1-5, solo en k=nivel), a (número de área) y, en las áreas, meta.
    """
    nodes = {RAIZ["id"]: dict(t=RAIZ["t"], en=RAIZ["en"], padre=None, hijos=[], prof=0, k="raiz", a="")}
    order = [RAIZ["id"]]
    errors = []
    groups = sorted(d for d in TEMARIO.iterdir() if d.is_dir()) if TEMARIO.exists() else []
    if not groups:
        raise SystemExit("No hay grupos en temario/.")

    def add(title, en, explicit, parent, kind, where, **extra):
        for sib in nodes[parent]["hijos"]:
            if nodes[sib]["t"] == title:
                errors.append(f"{where}: «{title}» repetido bajo «{nodes[parent]['t']}».")
                return None
        base = explicit or slug(title) or "tema"
        key, anc = base, parent
        while key in nodes and anc:
            key = f"{key}-{slug(nodes[anc]['t'])}"
            anc = nodes[anc]["padre"]
        i = 2
        while key in nodes:
            key = f"{base}-{i}"
            i += 1
        nodes[key] = dict(t=title, en=en, padre=parent, hijos=[], prof=nodes[parent]["prof"] + 1, k=kind,
                          a=extra.pop("a", nodes[parent]["a"]), **extra)
        nodes[parent]["hijos"].append(key)
        order.append(key)
        return key

    areas = {}
    for g in groups:
        head = (g/"_grupo.md").read_text(encoding="utf8").strip() if (g/"_grupo.md").exists() else ""
        if not head.startswith("# "):
            errors.append(f"{g.name}/_grupo.md: falta la línea «# Grupo | Group»")
            continue
        gk = add(*parse_line(head.splitlines()[0][2:]), RAIZ["id"], "grupo", g.name)
        for f in sorted(g.glob("[0-9]*.md")):
            where = f"{g.name}/{f.name}"
            text = f.read_text(encoding="utf8")
            meta = {}
            if text.startswith("---\n"):
                front, _, text = text[4:].partition("\n---\n")
                for line in front.splitlines():
                    k, _, v = (p.strip() for p in line.partition(":"))
                    if k not in CAMPOS:
                        errors.append(f"{where}: campo desconocido «{k}»")
                    meta[k] = [x.strip() for x in v.split(",") if x.strip()] if k in ("base", "materiales") else v
            lines = text.splitlines()
            head = next((l for l in lines if l.startswith("# ")), None)
            num = meta.get("area") or f.name[:2]
            if not head:
                errors.append(f"{where}: falta la línea «# Área | Area»")
                continue
            ak = add(*parse_line(head[2:]), gk, "area", where, a=num, meta=meta)
            if not ak:
                continue
            areas[num] = ak
            stack = [(-1, ak)]
            for n, line in enumerate(lines, 1):
                if not line.strip() or line.startswith("#") or line.lstrip().startswith(">"):
                    continue
                m = ITEM.match(line)
                if not m:
                    errors.append(f"{where}:{n}: línea que no es «- tema»")
                    continue
                indent = len(m.group(1))
                if indent % 2:
                    errors.append(f"{where}:{n}: sangría impar (usa dos espacios por nivel)")
                    continue
                while stack and stack[-1][0] >= indent:
                    stack.pop()
                if indent // 2 > len(stack) - 1:
                    errors.append(f"{where}:{n}: sangría que salta un nivel")
                    continue
                title, en, explicit = parse_line(m.group(2))
                lv = NIVEL.match(title)
                extra = {}
                if lv:
                    if indent != 2:
                        errors.append(f"{where}:{n}: los niveles «1 · …» van justo debajo de un subtema")
                        continue
                    title, extra["n"] = lv.group(2), int(lv.group(1))
                    if en.startswith(lv.group(0)[:4]):
                        en = title
                kind = "subtema" if indent == 0 else ("nivel" if lv else "concepto")
                key = add(title, en, explicit, stack[-1][1], kind, f"{where}:{n}", **extra)
                if key:
                    stack.append((indent, key))
    src = fuentes()
    for num, ak in areas.items():
        meta = nodes[ak]["meta"]
        for b in meta.get("base", []):
            if b not in areas:
                errors.append(f"Área {num}: la base «{b}» no existe")
        for s in meta.get("materiales", []):
            if s not in src:
                errors.append(f"Área {num}: el material {s} no está en _fuentes.md")
    if errors:
        raise SystemExit("Revisa el temario:\n  " + "\n  ".join(errors))
    return nodes, order


def fuentes_temas():
    """Fuentes resueltas por tema (herramientas/resolver_fuentes.py): {id: {w: {es, en}, q: QID, p: [[título, año, url, revisión]]}}."""
    if not FUENTES_TEMAS.exists():
        return {}
    try:
        return json.loads(FUENTES_TEMAS.read_text(encoding="utf8"))
    except json.JSONDecodeError:
        return {}


def notes(ids=None):
    """Tus notas de Obsidian: notas/<id>.md. El estado sale de `estado:` en su cabecera."""
    out = {}
    for f in sorted(p for p in NOTAS.glob("*.md") if p.stem != "README"):
        if (ids is not None and f.stem not in ids) or f.is_symlink() or not f.is_file():
            continue
        try:
            text = f.read_text(encoding="utf-8-sig")
        except FileNotFoundError:
            continue  # Obsidian puede sustituir el archivo durante el guardado.
        cabecera = re.match(r"^---[ \t]*\n(.*?)^---[ \t]*(?:\n|$)", text, re.M | re.S)
        m = re.search(r"^estado:[ \t]*(\S+)", cabecera[1], re.M) if cabecera else None
        out[f.stem] = dict(estado=(m.group(1) if m else "anotado"), texto=text)
    return out


def label(n):
    if n["k"] == "area":
        return f"{n['a']} · {n['t']}"
    if n["k"] == "nivel":
        return f"{n['n']} · {n['t']}"
    return n["t"]


def tree(args):
    nodes, _ = load()
    start = RAIZ["id"]
    if args.tema:
        wanted = slug(args.tema)
        start = next((k for k in nodes if k == wanted or slug(nodes[k]["t"]) == wanted
                      or (nodes[k]["k"] == "area" and nodes[k]["a"] == args.tema.zfill(2))), None)
        if not start:
            raise SystemExit(f"No encuentro «{args.tema}». Prueba con el id, el título exacto o el número de área.")
    counts = dict(dirs=0, hojas=0)

    def visible(k):
        n = nodes[k]
        return not (args.hasta and n["k"] == "nivel" and n["n"] > args.hasta)

    def walk(key, prefix, depth):
        if args.nivel is not None and depth >= args.nivel:
            return
        kids = [k for k in nodes[key]["hijos"] if visible(k)]
        for i, k in enumerate(kids):
            last = i == len(kids) - 1
            mark = "/" if nodes[k]["hijos"] else ""
            print(f"{prefix}{'└── ' if last else '├── '}{label(nodes[k])}{mark}")
            counts["dirs" if nodes[k]["hijos"] else "hojas"] += 1
            walk(k, prefix + ("    " if last else "│   "), depth + 1)

    print(label(nodes[start]) + "/")
    walk(start, "", 0)
    print(f"\n{counts['dirs']} temas con subtemas, {counts['hojas']} temas finales")


def markdown(text):
    """Markdown mínimo para las páginas de itinerario: títulos, párrafos, listas, tablas y enlaces."""
    def inline(s):
        s = html.escape(s, quote=False)
        s = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", s)
        s = re.sub(r"`(.+?)`", r"<code>\1</code>", s)
        s = re.sub(r"\[(.+?)\]\((https?://[^)\s]+)\)",
                   lambda m: f'<a href="{html.escape(m.group(2))}" target="_blank" rel="noopener">{m.group(1)}</a>', s)
        return re.sub(r"\[(.+?)\]\(#[^)]*\)", r"\1", s)
    out, para, rows, items = [], [], [], []

    def flush():
        if para:
            out.append("<p>" + inline(" ".join(para)) + "</p>"); para.clear()
        if rows:
            head, body = rows[0], [r for r in rows[1:] if not set("".join(r)) <= set("-: ")]
            out.append('<div class="tabla"><table><thead><tr>' + "".join(f"<th>{inline(c)}</th>" for c in head)
                       + "</tr></thead><tbody>" + "".join("<tr>" + "".join(f"<td>{inline(c)}</td>" for c in r)
                                                         + "</tr>" for r in body) + "</tbody></table></div>")
            rows.clear()
        if items:
            out.append("<ul>" + "".join(f"<li>{inline(i)}</li>" for i in items) + "</ul>"); items.clear()
    for line in text.splitlines():
        s = line.strip()
        if not s:
            flush(); continue
        if s.startswith("#"):
            flush()
            level = min(len(s) - len(s.lstrip("#")) + 1, 4)
            out.append(f"<h{level}>{inline(s.lstrip('#').strip())}</h{level}>")
        elif s.startswith("|"):
            rows.append([c.strip() for c in s.strip("|").split("|")])
        elif s.startswith("- "):
            items.append(s[2:])
        else:
            para.append(s)
    flush()
    return "\n".join(out)


def referencias(nodes):
    path = TEMARIO.parent / "relaciones" / "referencias.json"
    refs = json.loads(path.read_text(encoding="utf8")) if path.exists() else {}
    src = fuentes()
    for k, nums in refs.items():
        if k not in nodes or not nums or len(set(nums)) != len(nums) or any(str(i) not in src for i in nums):
            raise ValueError(f"Referencia sin destino en {k}")
    return refs


def coincidencias(nodes):
    """Menciones literales. Los números de página corresponden al PDF físico."""
    path = TEMARIO.parent / "relaciones" / "paginas.json"
    if not path.exists():
        return {}
    data = json.loads(path.read_text(encoding="utf8"))
    src = fuentes()
    for f, (total, huella) in data["documentos"].items():
        if f not in src or (src[f]["k"] != "PDF" and not src[f].get("pdf")) or total < 1 or not re.fullmatch("[0-9a-f]{64}", huella):
            raise ValueError(f"PDF inconsistente {f}")
    for k, filas in data["temas"].items():
        if k not in nodes or not filas or len(filas) != len({f for f, _ in filas}):
            raise ValueError(f"Coincidencia sin destino o repetida en {k}")
        for f, pp in filas:
            if (f not in data["documentos"] or not pp or pp != sorted(set(pp))
                    or any(type(i) is not int or not 1 <= i <= data["documentos"][f][0] for i in pp)):
                raise ValueError(f"Página inválida en {k} para PDF {f}")
    return data["temas"]


def red_semantica(nodes, refs=None, grupos=None):
    import semantica
    return semantica.construir(nodes, fuentes(), referencias(nodes) if refs is None else refs,
                               sentidos(nodes) if grupos is None else grupos,
                               TEMARIO.parent / "relaciones/grafo.json")


def data(local=False):
    nodes, order = load()
    nombres = _nombres(nodes)
    directas = referencias(nodes)
    menciones = coincidencias(nodes)
    grupos_titulos = sentidos(nodes)
    por_tema = fuentes_temas()
    temas = {}
    for k, n in nodes.items():
        t = dict(t=n["t"], en=n["en"], p=n["padre"], h=n["hijos"], d=n["prof"], k=n["k"], a=n["a"])
        if "n" in n:
            t["n"] = n["n"]
        if "meta" in n:
            t["m"] = {campo: valor for campo, valor in n["meta"].items() if campo != "prueba"}
        if nombres[k] != n["t"]:
            t["o"] = nombres[k]
        if k in por_tema:
            t["f"] = por_tema[k]
        if k in directas:
            t["lecturas"] = directas[k]
        if k in menciones:
            t["pdf"] = menciones[k]
        if n["k"] == "concepto" and n["t"] in grupos_titulos:
            t["contexto"] = nodes[n["padre"]]["t"]
        temas[k] = t
    pages = {}
    for f in sorted(TEMARIO.glob("_*.md")):
        if f.stem not in ("_fuentes",):
            text = f.read_text(encoding="utf8")
            title = next((l[2:].strip() for l in text.splitlines() if l.startswith("# ")), f.stem[1:])
            pages[f.stem[1:]] = dict(t=title, html=markdown("\n".join(l for l in text.splitlines()
                                                                         if not l.startswith("# "))))
    payload = dict(generado=datetime.now().isoformat(timespec="minutes"), raiz=RAIZ["id"], orden=order,
                   red=red_semantica(nodes, directas, grupos_titulos),
                   temas=temas, fuentes=fuentes(), paginas=pages, niveles=NIVELES, notas={}, vault=None)
    if local:
        payload["vault"] = str(ROOT)
        payload["notas"] = notes(nodes)
    return payload


def build(local=False, out=None):
    if not shutil.which("node"):
        raise SystemExit("Instala Node.js 22+ para construir la web.")
    if not all((WEB/"node_modules"/d/"package.json").exists() for d in ("esbuild", "d3-force", "markdown-it")):
        subprocess.run(["npm", "ci", "--ignore-scripts", "--no-fund", "--no-audit"], cwd=WEB, check=True)
    target = out or WEB/"dist"/("local.html" if local else "index.html")
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
        datos = data(local)
        (Path(tmp)/"data.json").write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")),
                                         encoding="utf8")
        subprocess.run(["node", "compilar.mjs", tmp, str(target)], cwd=WEB, check=True)
    return target


def stamp():
    files = [FUENTES_TEMAS, *(ROOT/"relaciones").glob("*.json"), *TEMARIO.rglob("*.md"), *WEB.glob("*.mjs"), *WEB.glob("*.css"), WEB/"index.html", WEB/"logo.png", WEB/"favicon.png"]
    return tuple(sorted((str(p), p.stat().st_mtime_ns) for p in files if p.exists()))


def buscar_corpus(consulta, db):
    from herramientas.investigar import buscar
    if not isinstance(consulta, str) or not 2 <= len(consulta.strip()) <= 256:
        raise ValueError("Consulta inválida")
    vistas, resultados = set(), []
    for _, titulo, pagina, _, _ in buscar(consulta, db=db, limite=80, exacta=True):
        if (titulo, pagina) not in vistas:
            vistas.add((titulo, pagina))
            resultados.append(dict(documento=titulo, pagina=pagina))
    return resultados


class PaginaLocal:
    """Compila solo si cambia el catálogo o la web. Las notas se leen en cada petición."""
    def __init__(self, corpus=False):
        self.corpus = corpus
        self.firma = None

    def render(self):
        firma = stamp()
        if firma != self.firma:
            with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
                pagina = build(out=Path(tmp)/"base.html").read_bytes()
            if self.corpus:
                pagina = pagina.replace(b"<body>", b'<body data-corpus="local">', 1)
                pagina = pagina.replace(b"base-uri ", b"connect-src 'self'; base-uri ", 1)
            self.ids = set(load()[0])
            self.inicio, self.fin = pagina.split(b'<script id="datos" type="application/json">', 1)
            self.firma = firma
        privado = json.dumps(dict(vault=str(ROOT), notas=notes(self.ids)), ensure_ascii=False)
        seguro = privado.replace("<", r"\u003c").encode("utf8")
        return b"".join((self.inicio, b'<script id="datos-locales" type="application/json">', seguro,
                         b'</script><script id="datos" type="application/json">', self.fin))


def serve(port, corpus=False):
    db = ROOT / "generado/investigacion.sqlite"
    if corpus and not db.is_file():
        raise SystemExit("Crea primero el índice con herramientas/investigar.py indexar")
    pagina = PaginaLocal(corpus)
    lock = threading.Lock()

    class Handler(BaseHTTPRequestHandler):
        def do_POST(self):
            import sqlite3
            if not corpus or self.path != "/corpus":
                return self.send_error(404)
            host = self.headers.get("Host")
            if (host not in (f"127.0.0.1:{port}", f"localhost:{port}")
                    or self.headers.get("Origin") != f"http://{host}"
                    or self.headers.get_content_type() != "application/json"):
                return self.send_error(403)
            try:
                n = int(self.headers.get("Content-Length", 0))
                if not 0 < n <= 2048:
                    return self.send_error(413)
                consulta = json.loads(self.rfile.read(n))
                body = json.dumps(buscar_corpus(consulta, db)).encode()
            except (ValueError, RecursionError, sqlite3.Error):
                return self.send_error(400)
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.send_header("Cache-Control", "no-store")
            self.end_headers()
            self.wfile.write(body)

        def do_GET(self):
            if self.headers.get("Host") not in (f"127.0.0.1:{port}", f"localhost:{port}"):
                return self.send_error(403)
            if urlsplit(self.path).path not in ("/", "/index.html"):
                return self.send_error(404)
            try:
                with lock:
                    body = pagina.render()
            except (SystemExit, subprocess.CalledProcessError, OSError, ValueError) as exc:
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
    red_semantica(nodes)
    coincidencias(nodes)
    if len({v["u"] for v in fuentes().values()}) != len(fuentes()):
        raise ValueError("URL repetida en el catálogo")
    kinds = {}
    for n in nodes.values():
        kinds[n["k"]] = kinds.get(n["k"], 0) + 1
    deep = max(n["prof"] for n in nodes.values())
    orphan = [k for k in notes() if k not in nodes and not k.startswith("_")]
    print(f"Temario correcto · {len(nodes)} temas · {kinds.get('grupo', 0)} grupos · {kinds.get('area', 0)} áreas · "
          f"{kinds.get('subtema', 0)} subtemas · {kinds.get('nivel', 0)} entradas por nivel · "
          f"{kinds.get('concepto', 0)} conceptos · {len(fuentes())} fuentes · profundidad máxima {deep}")
    if orphan:
        print("Notas cuyo tema ya no existe (no se borran): " + ", ".join(orphan))
    return nodes


# ---------- Vista para Obsidian: una nota por tema, enlazada con su padre y sus hijos ----------

PALETA = ["#3366cc", "#14866d", "#ac6600", "#9c27b0", "#dd3333", "#00838f",
          "#6d4c41", "#5c6bc0", "#7cb342", "#c2185b", "#455a64", "#ef6c00"]
PROHIBIDOS = re.compile(r'[\\/:*?"<>|#^\[\]]')
PLANTILLA = "---\ntema: {id}\nestado: investigando\n---\n# {t}\n\nTema: [[{o}]]\n\n"


def _nombres(nodes):
    """Un nombre de archivo legible y único por tema: el título, y si se repite, «Título (Padre)»."""
    def base(n):
        t = PROHIBIDOS.sub("-", n["t"]).strip(" .")
        if n["k"] == "area":
            return f"{n['a']} {t}"
        if n["k"] == "grupo":
            return f"{n['orden']:02d} {t}"
        return t
    grupos = nodes[RAIZ["id"]]["hijos"]
    for i, g in enumerate(grupos, 1):
        nodes[g]["orden"] = i
    limpio = {k: base(n) or k for k, n in nodes.items()}
    cuenta = {}
    for v in limpio.values():
        cuenta[v.lower()] = cuenta.get(v.lower(), 0) + 1
    nombres, usados = {}, set()
    for k, n in nodes.items():
        nombre = limpio[k]
        if cuenta[nombre.lower()] > 1 and n["padre"]:
            nombre = f"{nombre} ({limpio[n['padre']]})"
        if nombre.lower() in usados:
            nombre = f"{nombre} · {k}"
        usados.add(nombre.lower())
        nombres[k] = nombre
    return nombres


def obsidian(puerto=4321):
    """Genera explorar/: una nota por tema con [[enlaces]] al padre y a los hijos, para el grafo de Obsidian."""
    from urllib.parse import quote
    nodes, order = load()
    src = fuentes()
    mias = notes()
    directas = referencias(nodes)
    menciones = coincidencias(nodes)
    por_tema = fuentes_temas()
    nombre = _nombres(nodes)
    marca = EXPLORAR/".generado-por-atlas"
    if EXPLORAR.exists():
        if not marca.exists():
            raise SystemExit(f"{EXPLORAR} existe y no lo generó atlas.py; no lo toco.")
        shutil.rmtree(EXPLORAR)
    vault = quote(ROOT.name)
    grupo_de, carpeta = {}, {}
    for k in order:
        n = nodes[k]
        if n["k"] == "grupo":
            grupo_de[k] = len([x for x in grupo_de if nodes[x]["k"] == "grupo"]) + 1
        elif n["padre"]:
            grupo_de[k] = grupo_de.get(n["padre"], 0)
        # carpetas hasta el subtema; lo que hay debajo vive en la carpeta de su subtema
        if n["k"] in ("raiz",):
            carpeta[k] = EXPLORAR
        elif n["k"] in ("grupo", "area", "subtema"):
            carpeta[k] = carpeta[n["padre"]]/nombre[k]
        else:
            carpeta[k] = carpeta[n["padre"]]
    enlace = lambda k: f"[[{nombre[k]}]]"

    def tag(t):
        return slug(t)[:60]
    for k in order:
        n = nodes[k]
        d = carpeta[k]
        d.mkdir(parents=True, exist_ok=True)
        ruta, x = [], n["padre"]
        while x:
            ruta.insert(0, x)
            x = nodes[x]["padre"]
        tags = []
        if grupo_de.get(k):
            g = next(r for r in ruta + [k] if nodes[r]["k"] == "grupo")
            tags.append(f"grupo/{tag(nodes[g]['t'])}")
        if n.get("a"):
            tags.append(f"area/{n['a']}")
        if n["k"] == "nivel":
            tags.append(f"nivel/{n['n']}-{tag(NIVELES[n['n']])}")
        tags.append(f"tipo/{n['k']}")
        front = ["---", f"tema: {k}", f"tipo: {n['k']}"]
        if n["en"] and n["en"] != n["t"]:
            front.append(f"aliases: [{json.dumps(n['en'], ensure_ascii=False)}]")
        if "n" in n:
            front.append(f"nivel: {n['n']} {NIVELES[n['n']]}")
        if k in mias:
            front.append(f"estado: {mias[k]['estado']}")
        front.append("tags: [" + ", ".join(tags) + "]")
        front.append("---")
        titulo = n["t"] if n["k"] != "area" else f"{n['a']} · {n['t']}"
        texto = lambda x: x.replace("[", "\\[").replace("]", "\\]")  # que «[[…]]» de un título no sea un enlace
        cuerpo = [f"# {texto(titulo)}", ""]
        if n["en"] and n["en"] != n["t"]:
            cuerpo += [f"*{texto(n['en'])}*", ""]
        if k in mias:
            cuerpo += [f"**Mi nota** · [[notas/{k}|Abrir mi nota]] · estado: {mias[k]['estado']}", ""]
        elif n["k"] != "raiz":
            contenido = quote(PLANTILLA.format(id=k, t=n["t"], o=nombre[k]))
            cuerpo += [f"**Mi nota** · [Crear mi nota](obsidian://new?vault={vault}&file=notas%2F{quote(k)}&content={contenido})", ""]
        cuerpo += [f"[Abrir en el Atlas local](http://127.0.0.1:{puerto}/#/{quote(k)})", ""]
        if ruta:
            cuerpo += ["Ruta: " + " › ".join(enlace(r) for r in ruta), ""]
        if n["k"] == "area":
            m = n.get("meta", {})
            areas = {nodes[x]["a"]: x for x in nodes if nodes[x]["k"] == "area"}
            base = " · ".join(enlace(areas[b]) for b in m.get("base", []) if b in areas) or "Entrada libre"
            cuerpo += [f"**Base recomendada** · {base}" + (f". {m['nota']}" if m.get("nota") else ""), ""]
            mats = [f"- [{src[s]['t']}]({src[s]['u']})" for s in m.get("materiales", []) if s in src]
            if mats:
                cuerpo += ["## Materiales", "", *mats, ""]
        if n["hijos"]:
            niveles = [c for c in n["hijos"] if nodes[c]["k"] == "nivel"]
            otros = [c for c in n["hijos"] if nodes[c]["k"] != "nivel"]
            if niveles:
                cuerpo += ["## Itinerario", ""] + [f"{nodes[c]['n']}. {enlace(c)}" for c in niveles] + [""]
            if otros:
                cuerpo += ["## Contenido", ""] + [f"- {enlace(c)}" for c in otros] + [""]
        q = quote(n["en"] or n["t"])
        if k in directas:
            cuerpo.extend(["### Referencias directas", ""])
            for i in directas[k]:
                f = src[str(i)]
                cita = f'- [{f["t"]}]({f["u"]})'
                detalles = [str(f[c]) for c in ("anio", "parte") if f.get(c)]
                if detalles:
                    cita += " · " + " · ".join(detalles)
                if f.get("doi"):
                    cita += f' · [DOI {f["doi"]}](https://doi.org/{f["doi"]})'
                cuerpo.append(cita)
            cuerpo.append("")
        if k in menciones:
            cuerpo.extend(["### Coincidencias de texto en PDF", "", "Verifica el contexto de la página antes de citar.", ""])
            for f, pp in menciones[k]:
                url = src[f].get("pdf",src[f]["u"]).split("#")[0]
                links = " · ".join(f"[{i}]({url}#page={i})" for i in pp)
                cuerpo.append(f'- {texto(src[f]["t"])} · pág. {links}')
            cuerpo.append("")
        ft = por_tema.get(k, {})
        exactas = []
        for lang, nom in (("es", "Wikipedia en español"), ("en", "Wikipedia en inglés")):
            if ft.get("w", {}).get(lang):
                titulo_w = ft["w"][lang]
                exactas.append(f"- [{nom}: {texto(titulo_w)}](https://{lang}.wikipedia.org/wiki/{quote(titulo_w.replace(' ', '_'))})")
        if ft.get("q"):
            exactas.append(f"- [Wikidata {ft['q']}](https://www.wikidata.org/wiki/{ft['q']})")
        for titulo_p, anio, url, rev in ft.get("p", []):
            exactas.append(f"- [{texto(titulo_p)}]({url})" + (f" ({anio})" if anio else "") + (" · revisión" if rev else ""))
        if exactas:
            cuerpo += ["## Fuentes de este tema", "", *exactas, ""]
        cuerpo += ["## Investigar", "",
                   f"[Wikipedia en español](https://es.wikipedia.org/w/index.php?search={quote(n['t'])}) · "
                   f"[Wikipedia en inglés](https://en.wikipedia.org/w/index.php?search={q}) · "
                   f"[arXiv](https://arxiv.org/search/?query={q}&searchtype=all) · "
                   f"[Semantic Scholar](https://www.semanticscholar.org/search?q={q})", ""]
        (d/f"{nombre[k]}.md").write_text("\n".join(front + cuerpo), encoding="utf8")
    marca.write_text("Carpeta generada por `python3 atlas.py obsidian`. Se borra y se rehace entera; no escribas aquí.\n")
    _colores_obsidian(nodes)
    print(f"Obsidian · {len(order)} notas en {EXPLORAR.relative_to(ROOT)}/ · ábrelas desde «{nombre[RAIZ['id']]}»")


def _colores_obsidian(nodes):
    """Un color por grupo en el grafo de Obsidian (si existe .obsidian/graph.json)."""
    f = ROOT/".obsidian"/"graph.json"
    if not f.exists():
        return
    cfg = json.loads(f.read_text(encoding="utf8"))
    grupos = [nodes[g]["t"] for g in nodes[RAIZ["id"]]["hijos"]]
    cfg["colorGroups"] = [{"query": f"tag:#grupo/{slug(t)[:60]}", "color": {"a": 1, "rgb": int(PALETA[i % len(PALETA)][1:], 16)}}
                          for i, t in enumerate(grupos)]
    f.write_text(json.dumps(cfg, ensure_ascii=False, indent=2) + "\n", encoding="utf8")


def main():
    if hasattr(signal, "SIGPIPE"):
        signal.signal(signal.SIGPIPE, signal.SIG_DFL)
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd")
    t = sub.add_parser("tree", help="muestra el árbol del temario")
    t.add_argument("tema", nargs="?")
    t.add_argument("--nivel", "-L", type=int, help="profundidad máxima que se muestra")
    t.add_argument("--hasta", type=int, choices=range(1, 6), help="oculta los niveles de estudio superiores")
    w = sub.add_parser("web", help="abre la biblioteca en el navegador local")
    w.add_argument("--corpus", action="store_true", help="buscar en el índice local de documentos")
    w.add_argument("--puerto", type=int, default=4321)
    sub.add_parser("construir", help="genera web/dist/index.html")
    sub.add_parser("validar", help="comprueba el temario")
    obs = sub.add_parser("obsidian", help="genera explorar/: una nota enlazada por tema para Obsidian")
    obs.add_argument("--puerto", type=int, default=4321)
    r = sub.add_parser("ruta", help="ordena los requisitos de uno o varios destinos")
    r.add_argument("temas", nargs="+")
    r.add_argument("--sugeridas", action="store_true")
    sub.add_parser("cobertura", help="audita relaciones por concepto en CSV")
    ex = sub.add_parser("exportar", help="exporta el índice público en JSON, Markdown, CSV y GraphML")
    ex.add_argument("tema", nargs="?", help="identificador de una rama opcional")
    args = ap.parse_args()
    if args.cmd == "exportar":
        import exportar
        try:
            print(exportar.generar(sys.modules[__name__], args.tema, ROOT / "generado/exportaciones"))
        except ValueError as exc:
            ap.error(str(exc))
        return
    if args.cmd in ("ruta", "cobertura"):
        import csv
        import semantica
        nodes, _ = load()
        red = red_semantica(nodes)
        if args.cmd == "cobertura":
            salida = csv.writer(sys.stdout)
            salida.writerow(["area", "id", "requisitos", "fuentes", "cruces"])
            salida.writerows(semantica.cobertura(nodes, red))
        else:
            for k in args.temas:
                if k not in nodes:
                    ap.error(f"Tema desconocido · {k}")
            for i, k in enumerate(semantica.ruta(red["aristas"], args.temas, args.sugeridas), 1):
                print(f"{i}. {nodes[k]['t']} [{k}]")
        return
    if args.cmd == "tree":
        tree(args)
    elif args.cmd == "web":
        serve(args.puerto, args.corpus)
    elif args.cmd == "construir":
        print(f"Web lista · {build().relative_to(ROOT)}")
    elif args.cmd == "validar":
        validate()
    elif args.cmd == "obsidian":
        obsidian(args.puerto)
    else:
        ap.print_help()


if __name__ == "__main__":
    sys.exit(main())
