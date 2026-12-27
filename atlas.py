#!/usr/bin/env python3
"""Atlas · enciclopedia del conocimiento computacional.

El temario vive en temario/<grupo>/<NN-área>.md. Cada área lleva una cabecera con sus
datos (base, prueba de dominio, materiales) y una lista anidada: subtemas, sus cinco
niveles («1 · …» a «5 · …») y el desglose de conceptos. Entre barras va el nombre en
inglés, que sirve para buscar fuentes:

    # Arquitectura y microarquitectura | Computer architecture
    - CPU | Central processing unit
      - 1 · Contador y registros | Program counter and registers
      - Ruta de datos | Datapath
        - Unidad aritmético-lógica | Arithmetic logic unit

Tus notas viven en notas/ (Obsidian). La web solo presenta.

    python3 atlas.py tree [tema] [-L N] [--hasta 1-5]   el árbol, como `tree` en Unix
    python3 atlas.py web [--puerto N]                    la biblioteca en http://127.0.0.1:4321/
    python3 atlas.py construir                           web/dist/index.html, un archivo suelto
    python3 atlas.py validar                             comprueba el temario
    python3 atlas.py obsidian                            índice compacto en explorar/
"""
import argparse
import base64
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
# El identificador histórico de la portada se mantiene por compatibilidad con notas y enlaces.
RAIZ = dict(id="ciencias-de-la-computacion", t="Computación", en="Computing")
RAIZ_LEGADA = dict(id=RAIZ["id"], t="Ciencias de la computación", en="Computer science")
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


def cargar_catalogo():
    """Devuelve (nodos por id, orden de recorrido).

    Cada nodo: t, en, padre, hijos, prof, k (raiz, grupo, area, subtema, nivel, concepto),
    n (nivel de estudio 1-5, solo en k=nivel), a (número de área) y, en las áreas, meta.
    """
    nodes = {RAIZ["id"]: dict(t=RAIZ_LEGADA["t"], en=RAIZ_LEGADA["en"], padre=None, hijos=[], prof=0, k="raiz", a="")}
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
            if num in areas:
                errors.append(f"{where}: número de área repetido ({num})")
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


def clasificar(nodes, config, fuentes_catalogo):
    """Proyecta el catálogo sin recalcular los IDs de áreas, subtemas ni conceptos.

    La clasificación principal es un árbol; los cruces son referencias, nunca copias
    ni prerrequisitos. El orden de lectura de los Markdown sigue siendo estable.
    """
    raiz = RAIZ["id"]
    areas = {n["a"]: k for k, n in nodes.items() if n["k"] == "area"}
    anteriores = {k: {"t": n["t"], "h": n["hijos"][:]}
                  for k, n in nodes.items() if n["k"] == "grupo"}
    reservados = set(nodes)
    for k in anteriores:
        del nodes[k]
    nodes[raiz].update(t=RAIZ["t"], en=RAIZ["en"], hijos=[], anteriores=anteriores)
    usados = set()
    compartidas = {}

    def fuentes_validas(ids):
        if not ids or len(ids) != len(set(ids)) or any(i not in fuentes_catalogo for i in ids):
            raise ValueError("Fuentes de clasificación inválidas: " + str(ids))
        return ids

    if config.get("version") != 1:
        raise ValueError("Versión de clasificación no reconocida")
    nodes[raiz]["fuentes_clasificacion"] = fuentes_validas(config["fuentes"])

    def agregar(g, padre):
        k = g["id"]
        if not re.fullmatch(r"atlas-[a-z0-9-]+", k) or k in reservados or k in nodes:
            raise ValueError("ID de clasificación inválido o repetido: " + k)
        propias, cruces = g["areas"], g["cruces"]
        if (len(set(propias)) != len(propias) or len(set(cruces)) != len(cruces)
                or set(propias) & set(cruces) or set(propias) & usados
                or (set(propias) | set(cruces)) - areas.keys()):
            raise ValueError("Áreas inválidas, repetidas o con dos padres: " + k)
        usados.update(propias)
        nodes[k] = dict(t=g["t"], en=g["en"], padre=padre, hijos=[], prof=0, k="grupo", a="",
                        fuentes_clasificacion=fuentes_validas(g["fuentes"]),
                        cruces=[areas[a] for a in cruces])
        nodes[padre]["hijos"].append(k)
        for hijo in g["grupos"]:
            agregar(hijo, k)
        for num in propias:
            a = areas[num]
            nodes[k]["hijos"].append(a)
            nodes[a]["padre"] = k
        for num in cruces:
            compartidas.setdefault(areas[num], []).append(k)
        if not (propias or cruces or g["grupos"]):
            raise ValueError("Rama de clasificación vacía: " + k)

    for g in config["grupos"]:
        agregar(g, raiz)
    if usados != areas.keys():
        raise ValueError("Áreas sin clasificación principal: " + ", ".join(sorted(areas.keys() - usados)))
    for k, grupos in compartidas.items():
        nodes[k]["clasificaciones_relacionadas"] = grupos
    order = []
    def recorrer(k, prof):
        nodes[k]["prof"] = prof
        order.append(k)
        for h in nodes[k]["hijos"]:
            recorrer(h, prof + 1)
    recorrer(raiz, 0)
    if len(order) != len(nodes):
        raise ValueError("Clasificación no conexa")
    return {k: nodes[k] for k in order}, order


def load():
    nodes, order = cargar_catalogo()
    archivo = TEMARIO.parent / "relaciones/clasificacion.json"
    if archivo.is_file():
        return clasificar(nodes, json.loads(archivo.read_text(encoding="utf8")), fuentes())
    return nodes, order


def fuentes_temas():
    """Fuentes resueltas por tema (herramientas/resolver_fuentes.py): {id: {w: {es, en}, q: QID, p: [[título, año, url, revisión]]}}."""
    if not FUENTES_TEMAS.exists():
        return {}
    try:
        return json.loads(FUENTES_TEMAS.read_text(encoding="utf8"))
    except json.JSONDecodeError:
        return {}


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
        if wanted in ("computacion", "computing"):
            wanted = RAIZ["id"]
        anterior = nodes[start].get("anteriores", {}).get(wanted)
        if anterior:
            print(anterior["t"] + " (índice anterior · áreas en su nueva ubicación)")
            for k in anterior["h"]:
                print(f"  {label(nodes[k])} → {nodes[nodes[k]['padre']]['t']}")
            return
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
    if nodes[start].get("cruces"):
        print("\nÁreas compartidas (enlaces a su ubicación principal):")
        for k in nodes[start]["cruces"]:
            print(f"  {label(nodes[k])} → {nodes[nodes[k]['padre']]['t']}")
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


def data():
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
        for campo in ("fuentes_clasificacion", "cruces", "clasificaciones_relacionadas"):
            if campo in n:
                t[campo] = n[campo]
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
    from aprendizaje import curriculum
    rutas = curriculum(TEMARIO.parent / "rutas/global.json", nodes, fuentes())
    payload = dict(rutas=rutas, generado=datetime.now().isoformat(timespec="minutes"), raiz=RAIZ["id"], orden=order,
                   red=red_semantica(nodes, directas, grupos_titulos),
                   temas=temas, fuentes=fuentes(), paginas=pages, niveles=NIVELES, notas={}, vault=None,
                   anteriores=nodes[RAIZ["id"]].get("anteriores", {}))
    return payload


def build(out=None):
    if not shutil.which("node"):
        raise SystemExit("Instala Node.js 22.13+ para construir la web.")
    if not all((WEB/"node_modules"/d/"package.json").exists() for d in json.loads((WEB/"package.json").read_text())["dependencies"]):
        subprocess.run(["npm", "ci", "--ignore-scripts", "--no-fund", "--no-audit"], cwd=WEB, check=True)
    target = out or WEB/"dist"/"index.html"
    target.parent.mkdir(parents=True, exist_ok=True)
    with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
        datos = data()
        (Path(tmp)/"data.json").write_text(json.dumps(datos, ensure_ascii=False, separators=(",", ":")),
                                         encoding="utf8")
        subprocess.run(["node", "compilar.mjs", tmp, str(target)], cwd=WEB, check=True)
    return target


MATRICES = ROOT/"docs/matrices"
MARCOS = {"CS2023": [1, 222], "CE2016": [3], "SE2014": [293, 4],
          "IS2020": [227], "IT2017": [292], "DS2021": [228], "CSEC2017": [226, 7]}


def marcos():
    from hashlib import sha256
    resultados = []
    for clave, fuentes in MARCOS.items():
        contenido = (MATRICES/(clave.lower()+".md")).read_bytes()
        elementos = []
        for fila in contenido.decode().splitlines():
            if not fila.startswith("| ") or fila.startswith(("| Identificador ", "| ---")):
                continue
            ident, area, criterio = (x.strip() for x in fila.strip("|").split("|", 2))
            elementos.append(dict(id=ident, area=area, criterio=criterio))
        if len({x["id"] for x in elementos}) != len(elementos):
            raise ValueError("ID repetido en " + clave)
        resultados.append(dict(id=clave, fuentes=fuentes, elementos=elementos,
                               version=sha256(contenido).hexdigest()[:12]))
    return resultados


def stamp():
    files = [TEMARIO.parent/"rutas/global.json", WEB/"package-lock.json", FUENTES_TEMAS, *(MATRICES/(k.lower()+".md") for k in MARCOS), *(ROOT/"relaciones").glob("*.json"), *TEMARIO.rglob("*.md"), *WEB.glob("*.mjs"), *WEB.glob("*.css"), WEB/"index.html", WEB/"logo.png", WEB/"favicon.png"]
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


def vista_datos(tipo, body):
    import csv
    import io
    from itertools import islice
    if len(body) > 2000000:
        raise ValueError("Archivo demasiado grande para la vista previa")
    texto = body.decode("utf-8-sig")
    if tipo == "text/csv":
        try:
            filas = list(islice(csv.reader(io.StringIO(texto)), 51))
        except csv.Error as exc:
            raise ValueError("CSV inválido") from exc
    else:
        datos = json.loads(texto)
        if isinstance(datos, dict):
            filas = [["Propiedad", "Valor"], *list(datos.items())[:50]]
        elif isinstance(datos, list):
            filas = [["Índice", "Valor"], *list(enumerate(datos[:50]))]
        else:
            raise ValueError("Se esperaba tabla")
    return json.dumps([[str(x)[:500] for x in fila[:20]] for fila in filas]).encode()


def estilos_matematicos():
    dist = WEB / "node_modules/katex/dist"
    def fuente(m):
        data = base64.b64encode((dist / "fonts" / m[1]).read_bytes()).decode()
        return f'src:url(data:font/woff2;base64,{data}) format("woff2")'
    css = (dist / "katex.min.css").read_text(encoding="utf8")
    return re.sub(r"src:url\(fonts/([\w-]+\.woff2)\)[^}]*", fuente, css).encode()


class PaginaLocal:
    """La página base nunca recibe textos. Las rutas privadas leen por identidad."""
    def __init__(self, corpus=False):
        self.corpus = corpus
        self.firma = None
        self.catalogo = None
        self.pagina = None

    def render(self):
        firma = stamp()
        if firma != self.firma:
            from vault import Inventario, huella
            with tempfile.TemporaryDirectory(dir=WEB, prefix=".build-") as tmp:
                pagina = build(out=Path(tmp)/"base.html").read_bytes()
            atributos = b' data-corpus="local"' if self.corpus else b''
            pagina = pagina.replace(b"<body>", b'<body data-local="true"' + atributos + b'>', 1)
            pagina = pagina.replace(b"frame-src https:", b"frame-src 'self' https:", 1)
            pagina = pagina.replace(b"connect-src https:", b"connect-src 'self' https:", 1)
            pagina = pagina.replace(b"</style>", estilos_matematicos() + b"</style>", 1)
            pagina = pagina.replace(b"img-src data:", b"img-src data: 'self'", 1)
            if firma != stamp():
                raise OSError("Catálogo en actualización")
            nodes, _ = load()
            from aprendizaje import UNIDADES
            self.unidades = {k for k, n in nodes.items() if n["k"] in UNIDADES}
            self.nombres = _nombres(nodes)
            self.destinos = {v: k for k, v in self.nombres.items()}
            self.destinos.update({k: k for k in nodes})
            anteriores = nodes[RAIZ["id"]].get("anteriores", {})
            for i, (k, anterior) in enumerate(anteriores.items(), 1):
                self.destinos[k] = k
                self.destinos.setdefault(anterior["t"], k)
                self.destinos.setdefault(f"{i:02d} {anterior['t']}", k)
            self.inventario = Inventario(NOTAS, set(nodes) | set(anteriores), ROOT/"recursos")
            self.catalogo = huella(repr(firma).encode())
            self.pagina = pagina
            self.firma = firma
        return self.pagina

    def red_personal(self):
        from vault import propiedades
        inv = self.inventario
        if getattr(inv, "red_version", None) != inv.version:
            notas = [dict(n, cuerpo=propiedades(inv.documento(n["id"]))[1])
                     for n in inv.notas.values()]
            datos = dict(notas=notas, recursos=list(inv.adjuntos.values()), catalogo=list(self.destinos))
            proceso = subprocess.run(["node", "indexar.mjs"], cwd=WEB, timeout=25, check=True,
                                     input=json.dumps(datos).encode(), capture_output=True)
            if inv.archivos() != inv.firmas:
                raise OSError("Inventario en actualización")
            inv.red = json.loads(proceso.stdout)
            inv.red_version = inv.version
        return inv.red

    def articulo(self, ident):
        inv = self.inventario
        texto = inv.documento(ident)
        nota = inv.notas[ident]
        # El renderer solo recibe el cuerpo solicitado y datos para resolver enlaces.
        nombres = {m.split("/")[-1].removesuffix(".md")
                   for m in re.findall(r"\[\[([^|#\]\n]+)", texto)}
        destinos = {n: self.destinos[n] for n in nombres if n in self.destinos}
        tema = nota["temas"][0] if len(nota["temas"]) == 1 else None
        datos = dict(texto=texto, nota=nota, nombre=self.nombres.get(tema), destinos=destinos,
                     notas=list(inv.notas.values()), recursos=list(inv.adjuntos.values()))
        salida = subprocess.run(["node", "articulo.mjs"], cwd=WEB, check=True,
                                input=json.dumps(datos).encode(), capture_output=True, timeout=10)
        if inv.firmas != inv.archivos():
            raise OSError("Documento actualizado durante la lectura")
        return salida.stdout.decode()

    def consultar(self, ruta, consulta=None):
        self.render()
        if ruta == "/api/progreso":
            from aprendizaje import consultar
            return consultar(ROOT/"progreso/aprendizaje.sqlite3", self.unidades, consulta)
        inv = self.inventario
        inv.actualizar()
        revision = dict(version=inv.version, catalogo=self.catalogo)
        if ruta == "/api/buscar":
            if not isinstance(consulta, str) or not 2 <= len(consulta.strip()) <= 256:
                raise ValueError("Consulta inválida")
            return dict(**revision, ids=inv.buscar(consulta))
        if ruta == "/api/version":
            return revision
        if ruta == "/api/indice":
            return dict(**revision, vault=ROOT.name, notas=list(inv.notas.values()),
                        errores=inv.errores, red=self.red_personal(), marcos=marcos())
        if ruta.startswith("/api/notas/"):
            return dict(**revision, html=self.articulo(ruta.removeprefix("/api/notas/")))
        if ruta.startswith("/api/recursos/"):
            return inv.recurso(ruta.removeprefix("/api/recursos/"))
        raise KeyError(ruta)


def serve(port, corpus=False):
    db = ROOT / "generado/investigacion.sqlite"
    if corpus and not db.is_file():
        raise SystemExit("Crea primero el índice con herramientas/investigar.py indexar")
    pagina = PaginaLocal(corpus)
    lock = threading.Lock()
    limite_pdf = threading.BoundedSemaphore(2)

    class Handler(BaseHTTPRequestHandler):
        def handle(self):
            try:
                super().handle()
            except (BrokenPipeError, ConnectionResetError):
                # El navegador abandonó esta lectura.
                return

        def do_POST(self):
            import sqlite3
            lab = self.path == "/api/laboratorio"
            pdf = self.path == "/api/pdf"
            personal = lab or pdf or self.path in ("/api/buscar", "/api/progreso")
            if not personal and (not corpus or self.path != "/corpus"):
                return self.send_error(404)
            host = self.headers.get("Host")
            if (host not in (f"127.0.0.1:{port}", f"localhost:{port}")
                    or self.headers.get("Origin") != f"http://{host}"
                    or (personal and (self.headers.get("Sec-Fetch-Site") != "same-origin"
                                      or self.headers.get("X-Atlas") != "local"))
                    or self.headers.get_content_type() != "application/json"):
                return self.send_error(403)
            try:
                n = int(self.headers.get("Content-Length", 0))
                if not 0 < n <= (12 * 1024**2 if lab else 8192 if pdf else 4096 if self.path == "/api/progreso" else 2048):
                    return self.send_error(413)
                consulta = json.loads(self.rfile.read(n))
                if self.path == "/api/progreso" and not isinstance(consulta, dict):
                    return self.send_error(400)
                if pdf:
                    if not isinstance(consulta, dict) or set(consulta) != {"url"}:
                        return self.send_error(400)
                    if not limite_pdf.acquire(blocking=False):
                        return self.send_error(429)
                    try:
                        from pdf_publico import descargar_pdf
                        body = descargar_pdf(consulta["url"])
                    except (OSError, ValueError, TypeError, UnicodeError):
                        return self.send_error(502, "PDF publico no disponible")
                    finally:
                        limite_pdf.release()
                    self.send_response(200)
                    self.send_header("Content-Type", "application/pdf")
                    self.send_header("Content-Security-Policy", "default-src 'none'; sandbox")
                    self.send_header("Content-Length", str(len(body)))
                    self.end_headers()
                    self.wfile.write(body)
                    return
                if personal:
                    with lock:
                        if lab:
                            from laboratorio import operar
                            pagina.render()
                            body = json.dumps(operar(pagina.inventario, consulta)).encode()
                        else:
                            body = json.dumps(pagina.consultar(self.path, consulta)).encode()
                else:
                    body = json.dumps(buscar_corpus(consulta, db)).encode()
            except FileExistsError:
                return self.send_error(409)
            except (OSError, subprocess.SubprocessError, SystemExit):
                return self.send_error(503)
            except (ValueError, KeyError, TypeError, RecursionError, sqlite3.Error):
                return self.send_error(400)
            self.send_response(200)
            self.send_header("Content-Type", "application/json")
            self.end_headers()
            self.wfile.write(body)

        def end_headers(self):
            self.send_header("X-Content-Type-Options", "nosniff")
            self.send_header("Cross-Origin-Resource-Policy", "same-origin")
            self.send_header("X-Frame-Options", "SAMEORIGIN" if getattr(self,"lab",False) else "DENY")
            self.send_header("Cache-Control", "no-store")
            super().end_headers()

        def do_HEAD(self):
            if not self.path.startswith("/lab/"):
                return self.send_error(404)
            self.do_GET()

        def do_GET(self):
            host = self.headers.get("Host")
            if host not in (f"127.0.0.1:{port}", f"localhost:{port}"):
                return self.send_error(403)
            ruta = urlsplit(self.path).path
            if ruta.startswith("/lab/"):
                import mimetypes
                base = WEB / ".lab"
                archivo = (base / ruta[5:]).resolve()
                if not archivo.is_relative_to(base) or not archivo.is_file():
                    return self.send_error(404, "Ejecuta npm run laboratorio --prefix web")
                self.lab = True
                body = archivo.read_bytes()
                tipo = mimetypes.guess_type(archivo.name)[0] or "application/octet-stream"
                politica = ("default-src 'none'; script-src 'self' 'wasm-unsafe-eval'; "
                            "style-src 'self' 'unsafe-inline'; img-src data: blob: 'self'; "
                            "font-src data: 'self'; connect-src 'self'; worker-src 'self' blob:; "
                            "frame-src 'self'; frame-ancestors 'self'; base-uri 'none'; form-action 'none'")
                if ruta == "/lab/python.js":
                    py = f"http://{host}/lab/py/"
                    politica = (f"default-src 'none'; script-src {py} 'wasm-unsafe-eval' 'unsafe-eval'; "
                                f"connect-src {py}; worker-src 'none'")
                self.send_response(200)
                self.send_header("Content-Type", tipo+"; charset=utf-8" if tipo.startswith("text/") else tipo)
                self.send_header("Content-Security-Policy", politica)
                self.send_header("Content-Length", str(len(body)))
                self.end_headers()
                if self.command != "HEAD":
                    self.wfile.write(body)
                return
            recurso = ruta.startswith("/api/recursos/")
            if ruta.startswith("/api/"):
                if (self.headers.get("Sec-Fetch-Site") != "same-origin"
                        or self.headers.get("Origin", f"http://{host}") != f"http://{host}"
                        or (not recurso and self.headers.get("X-Atlas") != "local")):
                    return self.send_error(403)
            elif ruta not in ("/", "/index.html"):
                return self.send_error(404)
            try:
                with lock:
                    if recurso:
                        tipo, body = pagina.consultar(ruta)
                        if urlsplit(self.path).query == "vista=1" and tipo in ("text/csv", "application/json"):
                            body = vista_datos(tipo, body)
                            tipo = "application/json"
                    elif ruta.startswith("/api/"):
                        tipo = "application/json; charset=utf-8"
                        body = json.dumps(pagina.consultar(ruta), ensure_ascii=False).encode()
                    else:
                        tipo = "text/html; charset=utf-8"
                        body = pagina.render()
            except KeyError:
                return self.send_error(404)
            except (SystemExit, subprocess.SubprocessError, OSError, ValueError, RecursionError):
                return self.send_error(503, "No se pudo completar la lectura")
            self.send_response(200)
            self.send_header("Content-Type", tipo)
            if recurso:
                self.send_header("Content-Security-Policy", "default-src 'none'; sandbox")
                if not tipo.startswith("image/"):
                    self.send_header("Content-Disposition", "attachment")
            self.send_header("Content-Length", str(len(body)))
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
    from aprendizaje import curriculum
    curriculum(TEMARIO.parent/"rutas/global.json", nodes, fuentes())
    coincidencias(nodes)
    if len({v["u"] for v in fuentes().values()}) != len(fuentes()):
        raise ValueError("URL repetida en el catálogo")
    kinds = {}
    for n in nodes.values():
        kinds[n["k"]] = kinds.get(n["k"], 0) + 1
    deep = max(n["prof"] for n in nodes.values())

    print(f"Temario correcto · {len(nodes)} temas · {kinds.get('grupo', 0)} grupos · {kinds.get('area', 0)} áreas · "
          f"{kinds.get('subtema', 0)} subtemas · {kinds.get('nivel', 0)} entradas por nivel · "
          f"{kinds.get('concepto', 0)} conceptos · {len(fuentes())} fuentes · profundidad máxima {deep}")

    return nodes


PROHIBIDOS = re.compile(r'[\\/:*?"<>|#^\[\]]')
PLANTILLA = "---\ntema: {id}\nestado: investigando\n---\n# {t}\n\n"


def _nombres(nodes):
    """Un nombre de archivo legible y único por tema: el título, y si se repite, «Título (Padre)»."""
    def base(n):
        t = PROHIBIDOS.sub("-", n["t"]).strip(" .")
        if n["k"] == "area":
            return f"{n['a']} {t}"
        if n["k"] == "grupo":
            return f"{n['orden']:02d} {t}"
        return t
    grupos = [k for k, n in nodes.items() if n["k"] == "grupo"]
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
    """Actualiza solo el índice compacto cuando se conserva su huella."""
    from hashlib import sha256
    from urllib.parse import quote
    nodes, order = load()
    por_tema = fuentes_temas()
    destino = EXPLORAR / "Atlas.md"
    marca = EXPLORAR / ".atlas-compacto"
    if EXPLORAR.is_symlink() or destino.is_symlink() or marca.is_symlink():
        raise SystemExit("Ruta de índice no válida")
    if EXPLORAR.exists():
        if not marca.is_file() or not destino.is_file():
            raise SystemExit("Carpeta previa sin índice compacto verificado. Se conserva íntegra.")
        if marca.stat().st_nlink != 1 or destino.stat().st_nlink != 1:
            raise SystemExit("No se reemplazan archivos compartidos")
        if marca.read_text() != sha256(destino.read_bytes()).hexdigest():
            raise SystemExit("Se detectaron cambios en Atlas.md. Se conserva el archivo.")

    def texto(s):
        return s.replace("[", r"\[").replace("]", r"\]")

    base = f"http://127.0.0.1:{puerto}/#/"
    cuerpo = ["# Atlas", "", f"[Biblioteca local]({base})", "", "## Apuntes", ""]
    from vault import Inventario
    anteriores = nodes[RAIZ["id"]].get("anteriores", {})
    inventario = Inventario(NOTAS, set(nodes) | set(anteriores))
    inventario.actualizar()
    if inventario.errores:
        raise SystemExit("Revisa los diagnósticos de apuntes antes de generar el índice")
    mias = {k for f in inventario.notas.values() for k in f["temas"]}
    for f in inventario.notas.values():
        cuerpo.append(f'- [[notas/{f["ruta"][:-3]}]]')
    cuerpo.extend(["", "## Temario", ""])
    for k in order:
        n = nodes[k]
        if n["k"] == "grupo":
            cuerpo.extend(["", "#" * min(6, n["prof"]+2) + " " + texto(n["t"]), ""])
            if n.get("cruces"):
                cuerpo.append("Áreas compartidas: " + " · ".join(
                    f'[{texto(nodes[x]["t"])}]({base}{quote(x)})' for x in n["cruces"]))
        if n["k"] == "area" or k in mias:
            cuerpo.append(f'- [{texto(n["t"])}]({base}{quote(k)})')
        if k not in mias:
            continue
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
            cuerpo += ["#### Fuentes de este tema", "", *exactas, ""]
    if mias & anteriores.keys():
        cuerpo += ["", "## Asociaciones con índices anteriores", ""]
        for k in anteriores:
            if k in mias:
                cuerpo.append(f'- [{texto(anteriores[k]["t"])}]({base}{quote(k)})')
    contenido = ("\n".join(cuerpo) + "\n").encode()
    EXPLORAR.mkdir(exist_ok=True)
    with tempfile.TemporaryDirectory(dir=EXPLORAR) as tmp:
        archivo = Path(tmp) / "indice"
        archivo.write_bytes(contenido)
        archivo.replace(destino)
        sello = Path(tmp) / "sello"
        sello.write_text(sha256(contenido).hexdigest())
        sello.replace(marca)
    print("Índice actualizado en explorar/Atlas.md")


def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    sub = ap.add_subparsers(dest="cmd")
    t = sub.add_parser("tree", help="muestra el árbol del temario")
    t.add_argument("tema", nargs="?")
    t.add_argument("--nivel", "-L", type=int, help="profundidad máxima que se muestra")
    t.add_argument("--hasta", type=int, choices=range(1, 6), help="oculta los niveles de estudio superiores")
    w = sub.add_parser("web", help="abre la biblioteca en el navegador local")
    w.add_argument("--corpus", action="store_true", help="buscar en el índice local de documentos")
    w.add_argument("--puerto", type=int, default=4321)
    identificar = sub.add_parser("identificar", help="asigna atlas_id a un apunte con respaldo")
    identificar.add_argument("archivo", help="ruta relativa a notas/")
    identificar.add_argument("--aplicar", action="store_true")
    sub.add_parser("construir", help="genera web/dist/index.html")
    sub.add_parser("validar", help="comprueba el temario")
    obs = sub.add_parser("obsidian", help="genera explorar/: índice compacto para Obsidian")
    obs.add_argument("--puerto", type=int, default=4321)
    r = sub.add_parser("ruta", help="ordena los requisitos de uno o varios destinos")
    r.add_argument("temas", nargs="+")
    r.add_argument("--sugeridas", action="store_true")
    sub.add_parser("cobertura", help="audita relaciones por concepto en CSV")
    ex = sub.add_parser("exportar", help="exporta el índice público en JSON, Markdown, CSV y GraphML")
    ex.add_argument("tema", nargs="?", help="identificador de una rama opcional")
    args = ap.parse_args()
    # Una navegación puede cancelar una petición sin cerrar el servidor.
    if args.cmd != "web" and hasattr(signal, "SIGPIPE"):
        signal.signal(signal.SIGPIPE, signal.SIG_DFL)
    if args.cmd == "identificar":
        from vault import identificar
        try:
            print(identificar(NOTAS, args.archivo, args.aplicar))
        except (ValueError, OSError) as exc:
            ap.error(str(exc))
        return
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
