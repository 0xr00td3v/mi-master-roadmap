"""Recompone los enlaces de taller sin alterar las notas personales."""
from pathlib import Path
import re
from urllib.parse import quote
from motor import roadmap
from examen import bank
import capas
from arxiv import topics as research_topics, search_link

ROOT = Path(__file__).resolve().parents[1]
BEGIN = "%% taller:inicio %%"
END = "%% taller:fin %%"


def wiki(term):
    return f"[{term}](https://es.wikipedia.org/wiki/Special:Search?search={quote(term,safe='')})"


def ref(n):
    return "[[" + n["path"].stem + "]]"


def update(unit, block):
    path = unit["path"]
    text = path.read_text(encoding="utf8")
    content = BEGIN + "\n" + block + "\n" + END
    if BEGIN in text:
        if text.count(BEGIN) != 1 or text.count(END) != 1:
            raise ValueError(path)
        a,b = text.split(BEGIN)
        text = a + content + b.split(END)[1]
    else:
        marker = "%% gen:fin %%"
        if marker not in text:
            raise ValueError(path)
        text = text.replace(marker, marker+"\n\n"+content, 1)
    if path.read_text(encoding="utf8") != text:
        path.write_text(text, encoding="utf8")


def main():
    nodes,_ = roadmap.scan(ROOT)
    questions = bank(nodes)
    ideas, lookup = capas.graph()
    units_by_id = capas.activities(nodes, ideas)
    cases = {}
    for row in (ROOT/"campus/casos.tsv").read_text(encoding="utf8").splitlines():
        key,*data = row.split("|")
        cases[key] = data
    research = research_topics()
    groups = [n for n in nodes.values() if n["tipo"] == "area" and n["hijos"]]
    index = ["# Seminarios por área", "[[Campus]] · [[Índice por área]]",
             "Elige una unidad. Debajo de sus fuentes encontrarás el taller. Cada área comparte un caso para comparar perspectivas. Los capítulos son orientaciones de lectura, pendientes de contraste con la edición que uses."]
    def vocab(term):
        key = lookup.get(capas.norm(term))
        return f"[[{key}|{term}]]" if key else term

    for area in groups:
        name, idea, example, question, reading, lab = cases[area["id"]]
        challenge = next((ROOT/"aula/retos").glob(f"{int(lab):02} *.md"))
        units = area["hijos"]
        category, phrase = research[area["id"]]
        research_link = (f"[[Observatorio arXiv]] · [{category}](https://arxiv.org/list/{category}/recent)"
                         f" · [{phrase}]({search_link(phrase)})")
        requires = " · ".join(ref(nodes[k]) for k in area["requiere"]) or "Explica los términos del enunciado con un ejemplo propio."
        index.append(f"\n## {area['titulo']}\n\n{ref(area)} · {wiki(name)} · [[{challenge.stem}]]\n\n{idea}\n")
        index.append(research_link+"\n")
        for i, unit in enumerate(units):
            index.append("- "+ref(unit))
            links = " · ".join(ref(n) for n in units[max(0,i-1):i+2] if n != unit) or ref(area)
            topics = unit["temas"]
            focus = topics[0]["titulo"] if topics else unit["titulo"]
            second = topics[-1]["titulo"] if len(topics)>1 else name
            focus,second = [re.sub(r"[\[\]]","",s) for s in (focus,second)]
            fm,_ = roadmap.frontmatter(unit["path"].read_text(encoding="utf8"))
            original = fm.get("titulo_original")
            title = unit["titulo"]
            translation = f" · {original}" if original and original != title else ""
            prompt, answer = questions[unit["id"]]
            probe = units_by_id[unit["id"]]
            idea = ideas[probe["idea"]]
            block = f"""## Taller de la unidad

[[Seminarios por área]] · {links}

**Entrada** · {requires}

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · {probe["raiz"]} [[{probe["lectura"]}|Lectura de contexto]]

**Idea de base** · {idea["problema"]}

{probe["actividad"]}

**Si te atascas** · {capas.ref(idea)} · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad {unit["id"]} --niveles 1`.

**Para estudiar un tema concreto** · {probe["metodo"]} Por ejemplo, abre el primer tema con `python3 estudio.py explicar "{unit["codigo"]}.{topics[0]["id"]}"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

{prompt}

> [!tip]- Contrasta tu respuesta después de intentarlo
> {answer}

Practica en la terminal con `python3 estudio.py examen --tema {unit["id"]} --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · {wiki(title)}{translation} · {vocab(name)}. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «{focus}» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · {name}
> {idea}
>
> {example}
>
> **Prueba** · {question}
>
> **Lectura de contraste** · {reading}. **Práctica relacionada** · [[{challenge.stem}]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «{second}». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · {research_link}"""
            update(unit,block)
    capas.generate(ideas, units_by_id)
    (ROOT/"campus/Seminarios por área.md").write_text("\n".join(index)+"\n", encoding="utf8")


if __name__ == "__main__":
    main()
