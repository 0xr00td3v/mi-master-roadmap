"""Herramientas locales del aula. Python 3.10+."""
import argparse
from sistema import campus, arxiv, pausas, capas
import json
import re
import unicodedata
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import urlsplit

ROOT = Path(__file__).resolve().parent
AULA = ROOT / "aula"
STATE = AULA / "avance.json"
STEPS = (1, 3, 7, 14, 30)
MARK = "<!-- Generado por estudio.py -->"


def normal(text):
    return "".join(c for c in unicodedata.normalize("NFD", text.lower())
                   if not unicodedata.combining(c))


def save(path, value):
    tmp = path.with_suffix(path.suffix + ".tmp")
    tmp.write_text(value, encoding="utf8")
    tmp.replace(path)


def sources(original=True):
    for p in sorted((AULA / "fuentes").glob("*.md")):
        section = p.stem
        for line in p.read_text(encoding="utf8").splitlines():
            if line.startswith("## "):
                section = line[3:]
            elif line.startswith("- ["):
                match = re.fullmatch(r"- \[([^\]]+)\]\((https?://\S+)\)", line)
                if not match:
                    raise SystemExit(f"Revisa el enlace en {p}: {line}")
                yield section, *match.groups()
    if not original:
        return
    for item in json.loads((ROOT / "biblioteca/biblioteca.json").read_text(encoding="utf8")):
        yield "Biblioteca original", item["title"], item.get("URL", "")


def add_source(title, url, topic):
    if not url.startswith(("https://", "http://")) or not urlsplit(url).hostname:
        raise SystemExit("Se necesita una URL http o https")
    if re.search(r"[\s<>]", url) or re.search(r"[\[\]\r\n#|]", title + topic):
        raise SystemExit("Revisa título, tema o URL")
    if url.rstrip("/") in {u.rstrip("/") for _, _, u in sources()}:
        raise SystemExit("La URL ya figura en el catálogo")
    with (AULA / "fuentes/Mis fuentes.md").open("a", encoding="utf8") as f:
        f.write(f"\n## {topic}\n- [{title}]({url})\n\n")


def catalog():
    out = ["# Catálogo", "[[Hoy]] · [[Itinerario]] · [[Mis fuentes]] · [[Selección]] · [[Índice por área]]",
           "Busca con Ctrl+F. Las lecturas de Selección son candidatas. Consulta las fichas originales para acceso y procedencia."]
    last = None
    for topic, title, url in sources(False):
        if last != topic:
            out.append(f"\n## {topic}")
            last = topic
        out.append(f"- [{title}]({url})")
    out.append("\n## Biblioteca original")
    for item in sorted(json.loads((ROOT / "biblioteca/biblioteca.json").read_text(encoding="utf8")),
                       key=lambda x: normal(x["title"])):
        out.append(f"- [[{item['id']}|{item['title'].replace('|', '·')}]]")
    return "\n".join(out)


def record(state, key, evidence, today, passed):
    old = state.get(key, {})
    stage = min(old.get("etapa", -1) + 1, len(STEPS) - 1) if passed else -1
    delay = STEPS[stage] if passed else 1
    history = old.get("historial", [])
    history.append([today.isoformat(), passed, evidence])
    state[key] = dict(etapa=stage, repaso=str(today + timedelta(days=delay)), historial=history)


def task_id(value):
    value = value.strip().upper()
    if re.fullmatch(r"F[1-9][0-9]*", value):
        return value
    if value.isdecimal():
        return str(int(value))
    raise argparse.ArgumentTypeError("Usa un número de reto o un código como F1.")


def tasks():
    units = {}
    for folder, prefix in (("bases", "F"), ("retos", "")):
        entries = {}
        for p in (AULA/folder).glob("*.md"):
            match = re.fullmatch(prefix + r"0*([1-9][0-9]*) .+", p.stem)
            if not match:
                raise SystemExit(f"Revisa el identificador en {p.name}")
            number = int(match[1])
            if number in entries:
                raise SystemExit(f"Número repetido {prefix}{number}")
            entries[number] = p.stem
        if not entries:
            raise SystemExit(f"Faltan las fichas de aula/{folder}")
        for number in sorted(entries):
            units[prefix + str(number)] = entries[number]
    return units


def dashboard(units, state, today):
    pending = [k for k in units if k not in state]
    due = sorted((v["repaso"], k) for k, v in state.items() if v["repaso"] <= str(today))
    next_key = due[0][1] if due else next(iter(pending), None)
    on_paper = next_key and next_key.startswith("F")
    out = ["# Hoy", f"Actualizado el {today} · Ejecuta `python3 estudio.py hoy` al abrir el día.",
           "## Una tarea", f"Abre [[{units[next_key]}]]." if next_key else "Día libre para tu proyecto.",
           "1. Dibuja el caso en papel.\n2. Explicita los supuestos.\n3. Intenta la defensa sin mirar el contraste."
           if on_paper else "1. Predice en papel.\n2. Ejecuta el experimento.\n3. Cierra las notas y resuelve la variante."]
    if next_key:
        out.append(f'Guarda tu prueba con `python3 estudio.py listo {next_key} "mi evidencia"` o usa `reintentar` si necesitas volver.')
    out += ["[[Antes de programar]] · [[Estudiar por capas]] · [[Campus]] · [[Evaluación y calendario]] · [[Glosario]] · [[Bitácora de laboratorio]] · [[Manual de estudio]] · [[Itinerario]] · [[Catálogo]]",
            f"## Repasos pendientes ({len(due)})"]
    out.extend(f"- {d} · [[{units[k]}]]" for d, k in due)
    out.append(f"## Próximos siete días · {sum(v['etapa'] >= 0 for v in state.values())}/{len(units)} retos con última prueba superada")
    for d, k in sorted((v["repaso"], k) for k, v in state.items()):
        if str(today) < d <= str(today + timedelta(days=7)):
            out.append(f"- {d} · [[{units[k]}]]")
    out.append("## Siguientes retos nuevos")
    out.extend(f"- [[{units[k]}]]" for k in pending[:3])
    return "\n\n".join(out)


def conceptos():
    """Fichas de conceptos/: título → (alias, primera frase del texto, id)."""
    from sistema import ficha
    entries = {}
    for path in sorted((ROOT / "conceptos").glob("*.md")):
        fields, body = ficha.parse(path.read_text(encoding="utf8"), str(path))
        errors = ficha.validate(fields, body, path.stem)
        if errors:
            raise SystemExit(f"Revisa {path} · " + "; ".join(errors))
        if fields.get("desarrollo") == "pendiente":
            continue  # solo título: el glosario recoge lo que ya tiene explicación
        text = ficha.summary(body) or fields.get("mecanismo") or fields.get("problema") or ""
        plain = re.split(r"(?<=[.!?])\s", text.strip(), maxsplit=1)[0]
        plain = re.sub(r"\*\*([^*]+)\*\*", r"\1", plain)
        entries[fields["titulo"]] = (fields.get("aliases", []), plain, path.stem)
    return entries


def glosario():
    out = ["# Glosario", "[[Inicio]] · [[Itinerario]] · [[Manual de estudio]]",
           "Busca en español o inglés con Ctrl+F. Abre el término para ver su ejemplo y practicar."]
    ideas, lookup = capas.graph()
    letter = ""
    for name, (aliases, intro, key) in sorted(conceptos().items(), key=lambda item: normal(item[0])):
        if normal(name)[0].upper() != letter:
            letter = normal(name)[0].upper()
            out.append("## " + letter)
        synonyms = f" ({', '.join(aliases)})" if aliases else ""
        out.append(f"- **[[{key}|{name}]]**{synonyms} — {intro}")
    return "\n".join(out)


def definir(query):
    key = normal(query.strip())
    matches = []
    for name, (aliases, intro, file) in conceptos().items():
        terms = [normal(t) for t in [name, *aliases]]
        if key and any(key in t for t in terms):
            matches.append((key not in terms, name, intro, file))
    campus.wikipedia(query)
    ideas, lookup = capas.graph()
    if key in lookup:
        idea = ideas[lookup[key]]
        print("Explora ·", capas.ref(idea), "·", idea["mecanismo"])
        print(f'python3 estudio.py profundidad "{idea["nombre"]}"')
        if not any(not partial for partial, *_ in matches):
            return
    if not matches:
        print("Sin ficha local. Consulta Wikipedia o usa wiki --leer.")
        return
    for partial, name, intro, file in sorted(matches):
        if partial and not min(matches)[0]:
            break
        print(f"{name} — {intro}\n  conceptos/{file}.md")


def wiki():
    from sistema.motor import roadmap
    _, root = roadmap.scan(ROOT)
    out = ["# Índice por área", "[[Glosario]] · [[Inicio]] · [[Catálogo]] · [[Itinerario]]",
           "Busca una palabra con Ctrl+F. Abre el área para ver dependencias o salta directamente a una unidad."]
    for branch in root["hijos"]:
        out.append(f"\n## {branch['titulo']}")
        for area in branch["hijos"]:
            out.append(f"\n### [[{area['path'].stem}]]")
            out.extend(f"- [[{unit['path'].stem}]]" for unit in area["hijos"])
    return "\n".join(out)


def check_urls():
    from concurrent.futures import ThreadPoolExecutor
    from urllib.request import Request, urlopen

    def check(url):
        try:
            with urlopen(Request(url, method="HEAD"), timeout=8) as response:
                return response.status, url
        except (OSError, ValueError) as exc:
            return str(exc), url

    urls = sorted({u for _, _, u in sources() if u.startswith(("http://", "https://"))})
    with ThreadPoolExecutor(max_workers=4) as pool:
        for status, url in pool.map(check, urls):
            print(status, url, flush=True)


def main():
    parser = argparse.ArgumentParser(description=__doc__)
    commands = parser.add_subparsers(dest="cmd", required=True)
    for cmd in ("enlaces", "validar", "progreso", "repasar", "indices"):
        commands.add_parser(cmd)
    panel = commands.add_parser("hoy").add_mutually_exclusive_group()
    panel.add_argument("--privado", action="store_true", help="Usar Mi día.md en aula/privado")
    panel.add_argument("--compartido", action="store_true", help="Volver a escribir en Hoy.md")
    web = commands.add_parser("web", help="Campus local y publicación estática")
    web.add_argument("accion", choices=["servir", "construir", "indexar", "validar"], nargs="?", default="servir")
    web.add_argument("--puerto", type=int, default=4321)
    from sistema import recursos, atlas
    recursos.register(commands)
    proposal = commands.add_parser("proponer")
    for field in ("titulo","unidad","fuente"):
        proposal.add_argument(field)
    arxiv.register(commands)
    pausas.register(commands)
    capas.register(commands)
    for cmd in ("listo", "reintentar"):
        sub = commands.add_parser(cmd)
        sub.add_argument("numero")
        sub.add_argument("evidencia")
    quiz = commands.add_parser("examen", help="Recuperación activa por unidad o área")
    quiz.add_argument("--tema", default="")
    quiz.add_argument("--cantidad", type=int, default=3)
    quiz.add_argument("--papel", action="store_true", help="Solo enunciados, sin guardar")
    quiz.add_argument("--resumen", action="store_true")
    campus.register(commands)
    commands.add_parser("definir").add_argument("texto", nargs="+")
    commands.add_parser("buscar").add_argument("texto")
    sub = commands.add_parser("fuente")
    for name in ("titulo", "url", "tema"):
        sub.add_argument(name)
    a = parser.parse_args()
    if (AULA == ROOT/"aula" and (ROOT/"rutas/principal.yml").exists()
            and a.cmd in ("proponer","hoy","listo","reintentar","repasar","progreso","programa","obsidian",
                          "importar-eventos","exportar-eventos","importar-apuntes","respaldo","wikipedia","wikidata","openalex",
                          "indexar","consultar","semana","estadisticas","sesion")):
        from sistema import sitio
        try:
            return atlas.execute(a,sitio.make_index())
        except (OSError,ValueError,KeyError,TypeError,IndexError) as exc:
            parser.error(f"Revisa la entrada o la conexión · {exc}")
    if a.cmd == "web":
        from sistema import sitio
        return sitio.run(a)
    if a.cmd in capas.COMMANDS:
        return capas.run(a, conceptos)
    if a.cmd in pausas.COMANDOS:
        return pausas.run(a, AULA, save)
    if a.cmd == "arxiv":
        arxiv.run(a, AULA, add_source)
        if not getattr(a, "catalogo", False):
            return
        save(AULA/"Catálogo.md", MARK + "\n" + catalog() + "\n")
        return
    if a.cmd == "examen":
        from sistema.examen import practice
        return practice(a, save)
    if a.cmd=="definir" and (ROOT/"conceptos").exists():
        term=normal(" ".join(a.texto))
        for path in sorted((ROOT/"conceptos").glob("*.md")):
            c,body=atlas.concept(path)
            if term in [normal(v) for v in (c["id"],c["titulo"],*c["alias"])]:
                print(c["titulo"],"—",c["mecanismo"] or body.split("\n")[0], "·", c["revision"])
                break
    if a.cmd == "definir":
        return definir(" ".join(a.texto))
    if a.cmd == "wiki":
        return campus.wikipedia(" ".join(a.termino), a.idioma, a.leer)
    if a.cmd == "pdf":
        return campus.search_pdf(a.directorio, a.texto, normal)
    if a.cmd == "proyecto":
        return campus.project(a.destino, ROOT)
    if a.cmd == "zotero":
        campus.import_zotero(a.archivo, sources, add_source)
    if a.cmd == "enlaces":
        return check_urls()
    today = date.today()
    units = tasks()
    state = json.loads(STATE.read_text(encoding="utf8")) if STATE.exists() else {}
    if state.keys() - units.keys():
        raise SystemExit("Faltan retos con avances guardados")
    if a.cmd in ("semana", "estadisticas", "sesion"):
        return campus.planner(a, AULA, state, units, today, save)
    if a.cmd == "buscar":
        for topic, title, url in sources():
            if normal(a.texto) in normal(f"{topic} {title} {url}"):
                print(topic, title, url)
        for p in sorted(ROOT.rglob("*.md")):
            if ".obsidian" not in p.parts and normal(a.texto) in normal(p.stem):
                print(p.relative_to(ROOT))
        return
    if a.cmd == "fuente":
        add_source(a.titulo, a.url, a.tema)
    if a.cmd in ("listo", "reintentar"):
        key = task_id(str(a.numero))
        if key not in units or not a.evidencia.strip():
            parser.error("Indica un reto existente y una evidencia")
        record(state, key, a.evidencia, today, a.cmd == "listo")
        save(STATE, json.dumps(state, ensure_ascii=False, indent=2) + "\n")
    if a.cmd == "progreso":
        for k, v in state.items():
            print(units[k], v["historial"][-1], "repaso", v["repaso"])
    mode = AULA/"privado/panel-local"
    if a.cmd == "hoy" and a.privado:
        mode.parent.mkdir(exist_ok=True)
        mode.touch()
    if a.cmd == "hoy" and a.compartido:
        mode.unlink(missing_ok=True)
    page = dashboard(units, state, today)
    if mode.exists():
        pauses = pausas.load(AULA)
        if pauses["hilo"] or pausas.opened(pauses):
            page += "\n\n## Retomar la investigación\n\n" + pausas.context(pauses)
            page += f'\n\n{len(pausas.opened(pauses))} dudas abiertas · `python3 estudio.py deudas`'
    for name, body in (("Glosario", glosario()), ("Índice por área", wiki()), ("Catálogo", catalog()), ("Hoy", page)):
        path = AULA / (name + ".md")
        if name == "Hoy" and mode.exists():
            path = mode.parent/"Mi día.md"
            if a.cmd != "validar":
                print("Panel privado · aula/privado/Mi día.md")
        content = MARK + "\n" + body + "\n"
        if a.cmd == "validar":
            if name != "Hoy" and path.read_text(encoding="utf8") != content:
                raise SystemExit("Regenera los índices con: python3 estudio.py indices")
        elif a.cmd == "indices":
            if name != "Hoy":
                save(path, content)
        else:
            save(path, content)
    if a.cmd == "indices":
        print("Índices regenerados · Glosario, Índice por área, Catálogo")
    elif a.cmd == "validar":
        bases = sum(k.startswith("F") for k in units)
        print(bases, "fundamentos,", len(units)-bases, "retos,", len(list(sources())), "entradas")
    else:
        print(page)


if __name__ == "__main__":
    main()
