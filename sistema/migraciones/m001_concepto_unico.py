"""Migración 001 · un solo archivo por concepto.

- Convierte el frontmatter de conceptos/ (JSON por línea) al YAML de Obsidian.
- Incorpora las relaciones de aula/capas/ideas.tsv (ayuda → recomienda, debajo → mecanismos).
- Asigna el área a partir de la unidad (la unidad queda en temario).
- Reescribe [[Def · X]] → [[x|X]] en todo el repositorio y retira aula/conceptos/.
- Retira aula/capas/ideas.tsv: su contenido ya vive en las fichas.

Idempotente: si las fichas ya están en YAML, no hace nada. Uso:
    python3 -B sistema/migraciones/m001_concepto_unico.py [--dry-run]
"""
import csv
import json
import re
import sys
import unicodedata
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from sistema import ficha  # noqa: E402
from sistema.motor import roadmap  # noqa: E402

STATE = {"heredado": "sin-revisar", "borrador": "borrador", "revisado": "revisado"}
AUTHOR = {"archivo": "importado", "ia": "ia", "propio": "propio", "importado": "importado"}
SEARCH = re.compile(r"\[Buscar [^\]]*? en Wikipedia\]\(https://[a-z]+\.wikipedia\.org/wiki/Special:Search[^)]*\)(?: · )?")
DEF_LINK = re.compile(r"\[\[Def · ([^\]|#]+)(#[^\]|]*)?(?:\|([^\]]*))?\]\]")


def norm(text):
    text = unicodedata.normalize("NFD", " ".join(text.casefold().split()))
    return "".join(c for c in text if not unicodedata.combining(c))


def old_card(path):
    head, body = path.read_text(encoding="utf8").removeprefix("---\n").split("\n---\n", 1)
    return {l.split(": ", 1)[0]: json.loads(l.split(": ", 1)[1]) for l in head.splitlines()}, body


def main(dry=False):
    paths = sorted((ROOT/"conceptos").glob("*.md"))
    if paths and not paths[0].read_text(encoding="utf8").split("\n", 2)[1].startswith("id: \""):
        print("Las fichas ya están migradas. Nada que hacer.")
        return
    nodes, _ = roadmap.scan(ROOT)
    tsv = ROOT/"aula/capas/ideas.tsv"
    rows = {}
    if tsv.exists():
        with tsv.open(encoding="utf8", newline="") as f:
            rows = {r["id"]: r for r in csv.DictReader(f, delimiter="|", quoting=csv.QUOTE_NONE)}
    cards = {p.stem: old_card(p) for p in paths}
    names = {}
    for k, (c, _) in cards.items():
        for term in [c["titulo"], *c["alias"]]:
            names.setdefault(norm(term), k)

    def link(match):
        term, anchor, label = match.group(1), match.group(2) or "", match.group(3)
        key = names.get(norm(term))
        if not key:
            raise SystemExit("Definición sin ficha · " + term)
        return f"[[{key}{anchor}|{label or term}]]"

    report = dict(fichas=0, enlaces=0, archivos=0, busquedas=0)
    for k, (c, body) in cards.items():
        unit = nodes[c["unidad"]]
        area = unit["padre"] if nodes.get(unit["padre"], {}).get("tipo") == "area" else c["unidad"]
        row = rows.get(k, {})
        rel = c.get("relaciones", {})
        lecturas = [c["principal"]] if c["principal"].startswith("https://") and "Special:Search" not in c["principal"] else []
        fields = dict(
            id=k, titulo=c["titulo"], aliases=c["alias"], area=area, temario=[c["unidad"]],
            requiere=c["requiere"],
            recomienda=[x for x in row.get("ayuda", "").split() if x in cards and x != k],
            mecanismos=[x for x in row.get("debajo", "").split() if x in cards and x != k],
            se_aplica_en=rel.get("se_aplica_en", []), contrasta_con=rel.get("contrasta_con", []),
            parte_de=rel.get("parte_de", []), lecturas=lecturas,
            problema=c.get("problema", ""), mecanismo=c.get("mecanismo", ""),
            prueba=c["prueba"], contraste=c.get("contraste", ""), nucleo=bool(c.get("nucleo")),
            estado_redaccion=STATE[c["revision"]], autor_esqueleto=AUTHOR[c["origen"]])
        fields = {key: v for key, v in fields.items() if v not in ([], "") or key in ("requiere",)}
        body, n = DEF_LINK.subn(link, body)
        body, s = SEARCH.subn("", body)
        body = re.sub(r"\n{3,}", "\n\n", body).rstrip() + "\n"
        report["enlaces"] += n
        report["busquedas"] += s
        report["fichas"] += 1
        errors = ficha.validate(fields, body, k)
        if errors:
            raise SystemExit(f"{k}: " + "; ".join(errors))
        if not dry:
            (ROOT/"conceptos"/f"{k}.md").write_text(ficha.dump(fields, body), encoding="utf8")

    skip = {".git", "node_modules", "conceptos", "dist"}
    for path in ROOT.rglob("*.md"):
        rel = path.relative_to(ROOT)
        if rel.parts[0] in skip or (rel.parts[:2] == ("aula", "conceptos")):
            continue
        text = path.read_text(encoding="utf8")
        new, n = DEF_LINK.subn(link, text)
        if n:
            report["enlaces"] += n
            report["archivos"] += 1
            if not dry:
                path.write_text(new, encoding="utf8")
    defs = sorted((ROOT/"aula/conceptos").glob("Def · *.md"))
    manifest = ROOT/"web/publicacion.txt"
    lines = [l for l in manifest.read_text(encoding="utf8").splitlines() if not l.startswith("aula/conceptos/")]
    if not dry:
        for p in defs:
            p.unlink()
        if tsv.exists():
            tsv.unlink()
        manifest.write_text("\n".join(lines) + "\n", encoding="utf8")
    print(f"fichas={report['fichas']} enlaces_reescritos={report['enlaces']} "
          f"archivos_tocados={report['archivos']} busquedas_retiradas={report['busquedas']} "
          f"definiciones_retiradas={len(defs)} ideas_tsv={'retirado' if tsv.exists() or not dry else 'sin cambios'}")


if __name__ == "__main__":
    main(dry="--dry-run" in sys.argv)
