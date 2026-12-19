"""Red de ideas, relaciones pedagógicas y actividades por unidad. Sin conexión."""
import csv
import json
import re
import unicodedata
from pathlib import Path
from urllib.parse import quote

ROOT = Path(__file__).resolve().parents[1]
DATA = ROOT/"aula/capas"
LINKS = {"base": "Base para este ejemplo", "ayuda": "Ayuda opcional", "debajo": "Explora por debajo"}
COMMANDS = {"requisitos", "profundidad", "explicar", "detectar", "proyecto-desde-cero"}


def norm(value):
    text = unicodedata.normalize("NFD", " ".join(value.casefold().split()))
    return "".join(c for c in text if not unicodedata.combining(c))


def wiki(name):
    return "https://es.wikipedia.org/wiki/Special:Search?search=" + quote(name, safe="")


def rows(path, columns, optional=()):
    with path.open(encoding="utf8", newline="") as f:
        table = csv.DictReader(f, delimiter="|", quoting=csv.QUOTE_NONE)
        if table.fieldnames != columns.split():
            raise SystemExit(f"Cabecera incorrecta en {path}")
        for i, row in enumerate(table, 2):
            if None in row or any(v is None or (not v.strip() and k not in optional)
                                  for k, v in row.items()):
                raise SystemExit(f"Revisa {path.name}, línea {i}")
            yield {key: value.strip() for key, value in row.items()}


def graph(path=ROOT/"conceptos"):
    """Red de ideas construida desde las fichas de conceptos/ (la única fuente)."""
    try:
        from sistema import ficha
    except ImportError:  # ejecutado como script desde sistema/
        import ficha
    ideas, lookup = {}, {}
    for file in sorted(Path(path).glob("*.md")):
        fields, body = ficha.parse(file.read_text(encoding="utf8"), str(file))
        key = fields.get("id")
        if key in ideas or not re.fullmatch("[a-z][a-z0-9-]*", key or "") or key != file.stem:
            raise SystemExit(f"Id repetido o inválido en {file.name} · {key}")
        row = dict(id=key, nombre=fields.get("titulo", ""), alias=list(fields.get("aliases", [])),
                   base=list(fields.get("requiere", [])), ayuda=list(fields.get("recomienda", [])),
                   debajo=list(fields.get("mecanismos", [])),
                   **{f: fields.get(f) or "" for f in ("problema", "mecanismo", "prueba", "contraste")})
        if not row["nombre"]:
            raise SystemExit(f"Falta el título en {file.name}")
        row["wiki"] = wiki(row["nombre"])
        row["pendiente"] = fields.get("desarrollo") == "pendiente"
        ideas[key] = row
    # Un título solo puede nombrar una ficha. Las pendientes (solo título) ceden el nombre
    # a una ficha escrita con el mismo título o alias.
    for key, row in sorted(ideas.items(), key=lambda kv: kv[1]["pendiente"]):
        for term in [row["nombre"], *row["alias"]]:
            owner = lookup.setdefault(norm(term), key)
            if owner != key and not row["pendiente"]:
                raise SystemExit(f"Nombre ambiguo · {term}")
    for key, row in ideas.items():
        for link in LINKS:
            for dest in row[link]:
                if dest not in ideas or dest == key:
                    raise SystemExit(f"Relación inválida · {key} / {link} / {dest}")
    # Las ayudas pueden cruzarse. La base y el descenso tienen órdenes independientes.
    for edge in ("base", "debajo"):
        done = set()

        def visit(key, stack):
            if key in stack:
                raise SystemExit("Ciclo de " + edge + " · " + " → ".join(stack+[key]))
            if key not in done:
                for dest in ideas[key][edge]:
                    visit(dest, stack+[key])
                done.add(key)

        for key in ideas:
            visit(key, [])
    return ideas, lookup


def activities(nodes, ideas, path=DATA/"unidades.tsv"):
    roots = {}
    for r in rows(DATA/"raices.tsv", "area pregunta lectura metodo"):
        if r["area"] in roots or not (ROOT/"biblioteca"/(r["lectura"]+".md")).is_file():
            raise SystemExit("Revisa la lectura de " + r["area"])
        roots[r["area"]] = r
    if set(roots) != {k for k,n in nodes.items() if n["tipo"] == "area"}:
        raise SystemExit("Revisa la cobertura de áreas en raices.tsv")
    units, seen = {}, set()
    expected = {key for key, n in nodes.items() if n["tipo"] == "unidad"}
    for row in rows(path, "unidad idea actividad"):
        key = row["unidad"]
        if (key not in expected or key in units or key in ideas or row["idea"] not in ideas
                or row["actividad"] in seen):
            raise SystemExit("Revisa la actividad de " + key)
        seen.add(row["actividad"])
        n = nodes[key]
        area = roots[n["padre"]]
        row.update(raiz=area["pregunta"], lectura=area["lectura"], metodo=area["metodo"])
        row["temas"] = {t["id"]: t["titulo"] for t in n["temas"]}
        if not row["temas"] or len(row["temas"]) != len(n["temas"]):
            raise SystemExit("Revisa los temas de " + key)
        row.update(nombre=n["titulo"], codigo=n["codigo"], area=nodes[n["padre"]]["titulo"])
        units[key] = row
    if expected - units.keys():
        raise SystemExit("Faltan actividades para " + ", ".join(sorted(expected-units.keys())))
    return units


def ref(row):
    return "[[" + row["id"] + "|" + row["nombre"] + "]]"


def generate(ideas, units):
    lines = ["# Atlas por capas", "[[Antes de programar]] · [[Estudiar por capas]] · [[Glosario]]",
             "Elige una pregunta. Baja un paso, comprueba una predicción y vuelve con Atrás. "
             "Las bases se eligieron para este ejemplo. Las exploraciones muestran otra escala, "
             "una construcción o un mecanismo posible. Esta página se genera desde conceptos/: edita la ficha, no este archivo."]
    for row in sorted(ideas.values(), key=lambda x: norm(x["nombre"])):
        if row["pendiente"]:
            continue  # sin lección todavía: el inventario completo está en la web y en Roadmap.md
        name = row["nombre"]
        lines += ["## "+name] + (["**"+row["problema"]+"**"] if row["problema"] else []) + \
                 ([row["mecanismo"]] if row["mecanismo"] else []) + [f"Ficha · {ref(row)} · [Wikipedia]({row['wiki']})"]
        for field, label in LINKS.items():
            if row[field]:
                lines.append(label+" · "+" · ".join(ref(ideas[k]) for k in row[field]))
        parents = [ref(v) for v in ideas.values() if row["id"] in v["debajo"]]
        if parents:
            lines.append("Hacia arriba · "+" · ".join(parents))
        lines.append(row["prueba"])
        if row["contraste"]:
            lines.append("> [!tip]- Contraste después del intento\n> "+row["contraste"])
    (DATA/"Atlas por capas.md").write_text("\n\n".join(lines)+"\n", encoding="utf8")
    payload = json.dumps([ideas, units], ensure_ascii=False, separators=(",", ":")).replace("<", r"\u003c")
    template = (ROOT/"sistema/explorador.html").read_text(encoding="utf8")
    (ROOT/"campus/Capas.html").write_text(template.replace("/*DATOS*/", payload), encoding="utf8")


def register(commands):
    for name, help_text in [
            ("profundidad", "Bajar por mecanismos, representaciones y fundamentos"),
            ("requisitos", "Ver bases y ayudas opcionales"),
            ("explicar", "Defender un concepto sin ver la respuesta"),
            ("detectar", "Encontrar ideas conocidas en un fragmento"),
            ("proyecto-desde-cero", "Diseñar una práctica desde un concepto o unidad")]:
        sub = commands.add_parser(name, help=help_text)
        sub.add_argument("texto", nargs="+", help="Concepto, código de unidad o texto")
        if name in ("profundidad", "requisitos"):
            sub.add_argument("--niveles", type=int, default=3)
        if name == "explicar":
            sub.add_argument("--contraste", action="store_true")
        if name == "proyecto-desde-cero":
            sub.add_argument("--destino", type=Path, help="Crear una carpeta externa con README")


def detect(text, ideas, lookup, glossary):
    refs = {}
    for name, (aliases, _, key) in glossary.items():
        for term in [name, *aliases]:
            refs[norm(term)] = (f"[[{key}|{name}]]", name)
    refs.update({k: (ref(ideas[v]), ideas[v]["nombre"]) for k,v in lookup.items()})
    options = sorted((k for k in refs if k), key=len, reverse=True)
    pattern = r"(?<!\w)(?:" + "|".join(map(re.escape, options)) + r")(?!\w)"
    found = set()
    for match in re.finditer(pattern, norm(text)):
        term = match[0]
        target, name = refs[term]
        if target not in found:
            print(target, "·", wiki(name))
            found.add(target)
    if not found:
        print("Sin términos conocidos. Usa wiki o gap con la palabra que te detuvo.")


def resolve(text, ideas, lookup):
    from sistema.motor import roadmap
    token = norm(text)
    if token in lookup:
        return ideas[lookup[token]], None
    if token in ideas:
        return ideas[token], None
    nodes, _ = roadmap.scan(ROOT)
    units = activities(nodes, ideas)
    matches = [u for k,u in units.items() if token in (norm(k), norm(u["codigo"]), norm(u["nombre"]))]
    if not matches:
        for u in units.values():
            for block, name in u["temas"].items():
                code = u["codigo"]+"."+block
                if token in (norm(code), norm(name), u["unidad"]+"."+block):
                    matches.append(dict(u, codigo=code, nombre=name, actividad=u["metodo"],
                                        origen=u["nombre"], ancla=block))
    if len(matches) == 1:
        return ideas[matches[0]["idea"]], matches[0]
    if matches:
        raise SystemExit("Elige un código · " + ", ".join(u["codigo"] for u in matches))
    choices = [r["nombre"] for r in ideas.values() if token in norm(r["nombre"])]
    raise SystemExit("Sin capa exacta. " + ("Prueba " + ", ".join(choices[:6]) if choices else wiki(text)))


def project(row, unit, dest):
    topic = unit["nombre"] if unit else row["nombre"]
    goal = unit["actividad"] if unit else row["prueba"]
    question = unit["raiz"] if unit else row["problema"]
    plan = f"""# Reconstruir · {topic}

## Pregunta
{question}
{goal}

## Antes de consultar
- [ ] Explica el objeto, tus supuestos y el criterio que distinguiría dos soluciones.
- [ ] Predice un caso pequeño y dibújalo en papel. Anota el folio.
- [ ] Hazlo a mano. Declara qué paso delegarías en la herramienta habitual.

## Construcción
- [ ] Elige una representación mínima. Implementa, demuestra o simula ese paso.
- [ ] Compara con una segunda vía independiente. Incluye instrucciones reproducibles.
- [ ] Cambia una condición hasta encontrar el límite. Documenta qué quedó sin probar.

| Caso | Predicción | Observación o deducción | Diferencia |
|---|---|---|---|
| Mínimo | | | |
| Frontera | | | |
| Variante | | | |

## Defensa
Dibujo, decisión, fuente primaria y sección, limitación, próxima pregunta.

Pista de búsqueda · [Wikipedia]({row['wiki']})
"""
    if dest:
        dest = dest.expanduser().resolve()
        if dest.is_relative_to(ROOT) or dest.exists() or not dest.parent.is_dir():
            raise SystemExit("Indica una carpeta nueva con padre existente fuera de la bóveda.")
        dest.mkdir()
        (dest/"README.md").write_text(plan, encoding="utf8")
        print(dest/"README.md")
    print(plan)
    print("Consulta también campus/laboratorios/Construir sin atajos.md")


def run(args, glossary):
    ideas, lookup = graph()
    if (ROOT/"rutas/principal.yml").exists():
        from sistema.sitio import make_index
        ideas = make_index()["ideas"]
        lookup = {norm(term):k for k,row in ideas.items() for term in row["alias"]}
        lookup.update({norm(row["nombre"]):k for k,row in ideas.items()})
    text = " ".join(args.texto).strip()
    if not text:
        raise SystemExit("Indica un concepto.")
    if args.cmd == "detectar":
        return detect(text, ideas, lookup, glossary())
    row, unit = resolve(text, ideas, lookup)
    if args.cmd == "proyecto-desde-cero":
        return project(row, unit, args.destino)
    if not unit and norm(text) != norm(row["nombre"]):
        print("Entrada relacionada con", text, "·", row["nombre"])
    if unit:
        print(unit["codigo"], "·", unit["nombre"])
        if unit.get("ancla"):
            print("Unidad ·", unit["origen"], "· ^"+unit["ancla"])
        print(unit["raiz"], unit["actividad"], sep="\n")
        print("Lectura de contexto · biblioteca/"+unit["lectura"]+".md")
        print("Idea de partida de la unidad")
    print(row["nombre"], "·", row["problema"])
    if args.cmd == "explicar":
        print("Explica sin apuntes. Dibuja un ejemplo, justifica cada paso y describe un límite.")
        print(row["prueba"])
        if args.contraste:
            print("Contraste de la idea ·", row["contraste"], "\n"+row["mecanismo"])
        return
    if not 1 <= args.niveles <= len(ideas):
        raise SystemExit(f"Elige entre 1 y {len(ideas)} niveles.")
    edge = "base" if args.cmd == "requisitos" else "debajo"
    print(LINKS[edge], "·", row["wiki"])
    print(row["mecanismo"])
    expanded = {}

    def walk(node, depth):
        if depth >= args.niveles or expanded.get(node["id"], len(ideas)) <= depth:
            return
        expanded[node["id"]] = depth
        if edge == "base" and node["ayuda"]:
            print("  "*depth+"Ayuda opcional · "+", ".join(ideas[k]["nombre"] for k in node["ayuda"]))
        for key in node[edge]:
            child = ideas[key]
            print("  "*depth+"→", child["nombre"], "·", child["mecanismo"])
            walk(child, depth+1)

    walk(row, 0)
    print("Vuelve a la pregunta ·", row["prueba"])
