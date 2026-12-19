"""Migración 002 · fichas de investigación.

Cada ficha pasa a tener las secciones en las que trabajas desde Obsidian:

    # Título
    > [!abstract] Resumen de las fuentes      (IA, cada frase con su cita, o pendiente)
    ## Fuentes                                (lista numerada; las citas [1] remiten aquí)
    ## Mis notas
    ## Lo que encontré                        (fecha · tipo · recurso · qué aporta)
    ## Diagramas
    ## En papel
    > [!note]- Texto anterior                 (el texto previo, plegado, sin perder nada)

El campo `lecturas` se convierte en la lista de Fuentes y desaparece del frontmatter.
Se añade la propiedad `leido: false`. Idempotente: no toca fichas que ya tengan ## Fuentes.
"""
import sys
from pathlib import Path

ROOT = Path(__file__).resolve().parents[2]
sys.path.insert(0, str(ROOT))
from sistema import ficha  # noqa: E402

PENDING = ("> [!abstract] Resumen de las fuentes\n"
           "> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, "
           "o pide un resumen en el que cada frase cite su fuente.")
FOUND = "| Fecha | Tipo | Recurso | Qué aporta |\n| --- | --- | --- | --- |"


def source_line(n, raw):
    url, _, note = raw.partition(" ")
    if url.startswith("https://"):
        host = url.split("/")[2].removeprefix("www.")
        label = (note.strip() or host)
        return f"{n}. [{label}]({url}) · {host}"
    return f"{n}. {raw}"


def migrate(text, key):
    fields, body = ficha.parse(text, key)
    if "\n## Fuentes\n" in body:
        return None
    title = fields["titulo"]
    old = body.partition("\n")[2].strip()
    sources = [source_line(i, r) for i, r in enumerate(fields.pop("lecturas", []), 1)]
    fields["leido"] = bool(fields.get("leido", False))
    parts = [f"# {title}", PENDING, "## Fuentes",
             "\n".join(sources) if sources else "Añade aquí cada fuente que uses, numerada.",
             "## Mis notas", "## Lo que encontré", FOUND, "## Diagramas", "## En papel"]
    if old:
        quoted = "\n".join(("> " + line) if line else ">" for line in old.splitlines())
        parts.append("> [!note]- Texto anterior (escrito con IA, sin verificar)\n" + quoted)
    return ficha.dump(fields, "\n\n".join(parts) + "\n")


def main():
    changed = 0
    for path in sorted((ROOT/"conceptos").glob("*.md")):
        new = migrate(path.read_text(encoding="utf8"), path.stem)
        if new:
            path.write_text(new, encoding="utf8")
            changed += 1
    print(f"fichas convertidas={changed}")


if __name__ == "__main__":
    main()
