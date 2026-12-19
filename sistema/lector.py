"""Datos del lector web: el roadmap único, las fichas y (en local) tu progreso.

La web solo presenta. Todo lo que escribes va en Obsidian, en la ficha de cada concepto.
"""
import re
from datetime import date, datetime
from pathlib import Path

try:
    from sistema import atlas, ficha
    from sistema.motor import roadmap as temario
except ImportError:  # ejecutado desde sistema/
    import atlas
    import ficha
    from motor import roadmap as temario

ROOT = Path(__file__).resolve().parents[1]
RELATIONS = dict(requiere="req", recomienda="rec", mecanismos="mec", se_aplica_en="apl",
                 contrasta_con="con", parte_de="par")


def read_roadmap():
    """Niveles con su texto y ramas, en el orden de Roadmap.md."""
    fields, body = ficha.parse((ROOT/"Roadmap.md").read_text(encoding="utf8"), "Roadmap.md")
    intro, levels = [], []
    for line in body.splitlines():
        if line.startswith("# "):
            continue
        if line.startswith("## "):
            levels.append(dict(nivel=line[3:].strip(), texto=[], ramas=[]))
        elif line.startswith("### "):
            levels[-1]["ramas"].append(dict(rama=line[4:].strip(), salida="", metas=[]))
        elif levels and levels[-1]["ramas"]:
            rama = levels[-1]["ramas"][-1]
            if line.startswith("Salida:"):
                rama["salida"] = line.removeprefix("Salida:").strip()
            m = re.fullmatch(r"- \[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]\s*", line)
            if m:
                rama["metas"].append(m.group(1))
        elif levels:
            levels[-1]["texto"].append(line)
        else:
            intro.append(line)
    for level in levels:
        level["texto"] = "\n".join(level["texto"]).strip()
    return dict(intro="\n".join(intro).strip(), niveles=levels, activas=fields.get("activas") or [])


def fix_links(body, titles):
    """[[Atlas por capas#Título|x]] apunta ahora a la ficha del concepto."""
    def repl(m):
        key = titles.get(atlas_norm(m.group(1)))
        label = m.group(2) or m.group(1)
        return f"[[{key}|{label}]]" if key else label
    return re.sub(r"\[\[Atlas por capas#([^\]|]+)(?:\|([^\]]*))?\]\]", repl, body)


def atlas_norm(text):
    import unicodedata
    text = unicodedata.normalize("NFD", " ".join(text.casefold().split()))
    return "".join(c for c in text if not unicodedata.combining(c))


def read_events():
    """Eventos de ATLAS_HOME/progreso.db, solo lectura (la web no escribe)."""
    import json
    import sqlite3
    from contextlib import closing
    db = atlas.home()/"progreso.db"
    if not db.exists():
        return []
    with closing(sqlite3.connect(f"file:{db}?mode=ro", uri=True)) as conn:
        try:
            return [json.loads(r[0]) for r in conn.execute("SELECT dato FROM eventos ORDER BY rowid")]
        except sqlite3.OperationalError:
            return []


def make_data(local=False):
    nodes, _ = temario.scan(ROOT)
    cards, titles = {}, {}
    for path in sorted((ROOT/"conceptos").glob("*.md")):
        fields, body = ficha.parse(path.read_text(encoding="utf8"), str(path))
        errors = ficha.validate(fields, body, path.stem)
        if errors:
            raise SystemExit(f"Revisa {path.name} · " + "; ".join(errors))
        cards[path.stem] = (fields, body)
        for term in [fields["titulo"], *fields.get("aliases", [])]:
            titles.setdefault(atlas_norm(term), path.stem)
    road = read_roadmap()
    home_of = {}
    for level in road["niveles"]:
        for rama in level["ramas"]:
            for k in rama["metas"]:
                if k not in cards:
                    raise SystemExit(f"Roadmap.md cita una ficha que no existe · {k}")
                home_of.setdefault(k, rama["rama"])
    concepts = {}
    for k, (f, body) in cards.items():
        area = f["area"]
        rama = nodes.get(nodes.get(area, {}).get("padre"), {}).get("titulo", "")
        c = dict(t=f["titulo"], a=f.get("aliases", []), area=nodes.get(area, {}).get("titulo", area),
                 rama=rama, ruta=home_of.get(k, ""), leido=bool(f.get("leido")),
                 red=f["estado_redaccion"], aut=f["autor_esqueleto"],
                 prob=f.get("problema") or "", prueba=f.get("prueba") or "",
                 md=fix_links(body.partition("\n")[2], titles), path=f"conceptos/{k}.md")
        for field, short in RELATIONS.items():
            c[short] = [x for x in f.get(field, []) if x in cards and x != k]
        concepts[k] = c
    data = dict(generado=datetime.now().isoformat(timespec="minutes"), roadmap=road, conceptos=concepts,
                progreso={}, vault=None)
    if local:
        data["vault"] = str(ROOT)
        today = str(date.today())
        for k, r in atlas.states(read_events()).items():
            if k in concepts:
                data["progreso"][k] = dict(estado=r["estado"], repaso=r["repaso"], vencido=r["repaso"] <= today)
    return data
