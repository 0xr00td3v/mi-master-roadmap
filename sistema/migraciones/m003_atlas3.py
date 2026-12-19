"""Migración 003 · Atlas 3 (inventario de 89 módulos y 1.175 conceptos).

1. Roadmap.md pasa a tener los cuatro niveles y, dentro de cada uno, los módulos de Atlas 3
   en el orden de su secuencia. Cada módulo es una rama: su título coincide con las ramas
   anteriores («Pensar con precisión», «Programación en C»…), así que `activas`, las líneas
   `Práctica:` y los conceptos propios que no están en el inventario se conservan.
2. Cada concepto del inventario sin ficha recibe una ficha `desarrollo: pendiente`: título,
   módulo, bases propuestas y fuentes de orientación del módulo. No finge ser una lección.
3. Las fichas existentes conservan id, texto y progreso. Ganan `modulo`. Si no tenían bases,
   adoptan las de Atlas 3; si tenían otras, conservan `requiere` y anotan `bases_propuestas`
   para revisarlas a mano (la pregunta: ¿qué paso concreto no podría hacer sin esta base?).

Idempotente. Para deshacerla: `git revert` del commit, o borra las fichas con
`desarrollo: pendiente` y restaura Roadmap.md desde git.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from sistema import catalogo, ficha, lector  # noqa: E402

FOUND = "| Fecha | Tipo | Recurso | Qué aporta |\n| --- | --- | --- | --- |"
TAIL = f"\n## Mis notas\n\n## Lo que encontré\n\n{FOUND}\n\n## Diagramas\n\n## En papel\n"


def norm(text):
    return lector.atlas_norm(text).replace(":", "").replace("  ", " ")


def stub(c, module, sources):
    refs = [module["principal"]] + [s for s in module["fuentes"] if s != module["principal"]]
    lines = []
    for n, key in enumerate(refs[:5], 1):
        s = sources[key]
        lines.append(f"{n}. [{s['nombre']}]({s['url']}) · {s['tipo'].lower()}, {s['idioma']} · {s['orientacion']}")
    body = (f"# {c['titulo']}\n\n"
            f"> [!todo] Pendiente de lección\n"
            f"> Este concepto forma parte del módulo {module['id']} · {module['titulo']}, pero todavía no tiene "
            f"lección ni resumen. Investígalo con las fuentes de orientación, escribe aquí lo que encuentres y, "
            f"cuando tengas un resumen con citas, cambia `desarrollo` a `ficha`.\n\n"
            f"## Fuentes de orientación\n\n"
            f"Fuentes del módulo, sin comprobar para este concepto concreto:\n\n" + "\n".join(lines) + "\n" + TAIL)
    fields = dict(id=c["id"], titulo=c["titulo"], modulo=module["id"], requiere=list(c["bases_directas"]),
                  desarrollo="pendiente", leido=False, estado_redaccion="borrador", autor_esqueleto="importado")
    return ficha.dump(fields, body)


def roadmap(data, old, cards):
    by_title = {norm(r["rama"]): r for lv in old["niveles"] for r in lv["ramas"]}
    practice = {}
    for line in (ROOT/"Roadmap.md").read_text(encoding="utf8").splitlines():
        if line.startswith("### "):
            current = norm(line[4:])
        elif line.startswith("Práctica:"):
            practice[current] = line
    placed = {c["id"] for m in data["modulos"].values() for c in m["conceptos"]}
    out = ["---", "tipo: roadmap", "activas:"] + [f"  - {a}" for a in old["activas"]] + ["---", ""]
    out += ["# Roadmap", "",
            "Un solo recorrido, de cero absoluto al doctorado, en cuatro niveles. Cada nivel reúne módulos; "
            "cada módulo, conceptos. Cada concepto se abre en sus **bases**: lo que hace falta antes.", "",
            "¿Nunca programaste? No empieces por aquí: abre la web y elige **Empezar desde cero**. "
            "Son doce actividades con tazas, marcas y un primer programa.", "",
            "`hoy` propone un paso de cada módulo **activo** (propiedad `activas`). Los conceptos con "
            "`desarrollo: pendiente` todavía no tienen lección: son tareas de investigación.", ""]
    used_old = set()
    for nivel in (1, 2, 3, 4):
        name, exit_ = catalogo.NIVELES[nivel]
        out += [f"## Nivel {nivel} · {name}", "", exit_, ""]
        for key in data["secuencia"]:
            m = data["modulos"][key]
            if m["nivel"] != nivel:
                continue
            title = m["titulo"]
            match = next((r for t, r in by_title.items() if t == norm(title) or norm(title).startswith(t)
                          or t.startswith(norm(title))), None)
            out += [f"### {title}", "", f"Módulo: {key}"]
            if m["bases"]:
                out.append("Bases: " + ", ".join(m["bases"]))
            out.append("Salida: " + m["evidencia"])
            if match and norm(match["rama"]) in practice:
                out.append(practice[norm(match["rama"])])
            out.append("")
            metas = [c["id"] for c in m["conceptos"]]
            if match:
                used_old.add(match["rama"])
                metas += [k for k in match["metas"] if k not in placed and k in cards]
                placed.update(metas)
            out += [f"- [[{k}]]" for k in metas] + [""]
    missing = [r["rama"] for lv in old["niveles"] for r in lv["ramas"] if r["rama"] not in used_old]
    if missing:
        raise SystemExit("Ramas del roadmap anterior sin módulo: " + ", ".join(missing))
    return "\n".join(out).rstrip() + "\n"


def main():
    data = catalogo.load()
    concepts = catalogo.concepts()
    folder = ROOT/"conceptos"
    cards = {p.stem: p for p in folder.glob("*.md")}
    old = lector.read_roadmap()
    text = roadmap(data, old, cards)
    created = updated = removed = 0
    # Fusiones: el id de Atlas 3 cede ante la ficha anterior con el mismo título.
    for old in catalogo.merged_ids():
        path = folder/f"{old}.md"
        if path.exists() and ficha.parse(path.read_text(encoding="utf8"), old)[0].get("desarrollo") == "pendiente":
            path.unlink()
            cards.pop(old, None)
            removed += 1
    # Un alias antiguo que coincide con el título de un concepto propio de Atlas 3 ya no es sinónimo.
    own_titles = {lector.atlas_norm(c["titulo"]): k for k, c in concepts.items()}
    for key, path in cards.items():
        fields, body = ficha.parse(path.read_text(encoding="utf8"), key)
        if fields.get("desarrollo") == "pendiente" or not fields.get("aliases"):
            continue
        keep = [a for a in fields["aliases"] if own_titles.get(lector.atlas_norm(a), key) == key]
        if keep != fields["aliases"]:
            fields["aliases"] = keep
            path.write_text(ficha.dump(fields, body), encoding="utf8")
    for key, c in concepts.items():
        module = data["modulos"][c["modulo"]]
        if key not in cards:
            (folder/f"{key}.md").write_text(stub(c, module, data["fuentes"]), encoding="utf8")
            created += 1
            continue
        fields, body = ficha.parse(cards[key].read_text(encoding="utf8"), key)
        before = dict(fields)
        fields["modulo"] = c["modulo"]
        if fields.get("desarrollo") == "pendiente":
            fields["requiere"] = list(c["bases_directas"])  # datos importados: siguen al inventario
            if fields != before:
                cards[key].write_text(ficha.dump(fields, body), encoding="utf8")
                updated += 1
            continue
        proposed = [b for b in c["bases_directas"]]
        if proposed and not fields.get("requiere"):
            fields["requiere"] = proposed  # una ficha sin bases era una raíz sin revisar: se adoptan las de Atlas 3
        if set(proposed) != set(fields.get("requiere", [])):
            fields["bases_propuestas"] = proposed
        else:
            fields.pop("bases_propuestas", None)
        if fields != before:
            cards[key].write_text(ficha.dump(fields, body), encoding="utf8")
            updated += 1
    (ROOT/"Roadmap.md").write_text(text, encoding="utf8")
    # Toda ficha de conceptos/ debe estar aprobada en el manifiesto de publicación, y solo las que existen.
    manifest = ROOT/"web/publicacion.txt"
    lines = manifest.read_text(encoding="utf8").splitlines()
    keep = [l for l in lines if not l.startswith("conceptos/") or (ROOT/l).exists()]
    have = set(keep)
    new = sorted(f"conceptos/{p.name}" for p in folder.glob("*.md") if f"conceptos/{p.name}" not in have)
    if new or len(keep) != len(lines):
        block = sorted([l for l in keep if l.startswith("conceptos/")] + new)
        first = next(i for i, l in enumerate(keep) if l.startswith("conceptos/"))
        rest = [l for l in keep if not l.startswith("conceptos/")]
        manifest.write_text("\n".join(rest[:first] + block + rest[first:]) + "\n", encoding="utf8")
    print(f"Atlas 3 · {created} fichas pendientes nuevas · {removed} fusionadas · {updated} fichas actualizadas · Roadmap.md con "
          f"{len(data['modulos'])} módulos")


if __name__ == "__main__":
    main()
