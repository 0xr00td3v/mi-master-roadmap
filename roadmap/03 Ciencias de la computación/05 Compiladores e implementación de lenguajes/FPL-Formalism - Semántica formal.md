---
id: cs-fpl-formalism
tipo: unidad
titulo: Semántica formal
orden: 8
procedencia: fuente
codigo: FPL-Formalism
correspondencias:
- CS2023 FPL-Formalism
relacionados:
- cs-al-models
- cs-fpl-functional
- cs-fpl-types
estado: sin-empezar
titulo_original: Formal Semantics
---

# Semántica formal

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Formalism "Formal Semantics" · **Título original:** Formal Semantics

## Temas

- Syntax vs semantics · *Non-core* ^t01
- Approaches to semantics: axiomatic, operational, denotational, type-based · *Non-core* ^t02
- Axiomatic semantics of abstract constructs such as assignment, selection, iteration using pre-condition, post-conditions, and loop invariant · *Non-core* ^t03
- Operational semantics analysis of abstract constructs and sequence of such as assignment, expression evaluation, selection, iteration using environment and store · *Non-core* ^t04
- Denotational semantics · *Non-core* ^t05
- Proofs by induction over language semantics · *Non-core* ^t06
- Formal definitions and proofs for type systems · *Non-core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[FPL-Functional - Programación funcional]]
- [[FPL-Types - Sistemas de tipos]]

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Systems - Modelo de ejecución y de memoria]] · [[FPL-Methodologies - Metodologías de desarrollo formal]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Escribe una regla de transición para una asignación y aplícala dos veces. ¿Dónde se especifica el orden de evaluación?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-formalism --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Formalism.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué regla de evaluación distingue cortocircuito de evaluación estricta en falso Y expresión?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El cortocircuito devuelve falso sin evaluar el segundo operando. Esto importa si tiene efectos o no termina.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-formalism --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Semántica formal](https://es.wikipedia.org/wiki/Special:Search?search=Sem%C3%A1ntica%20formal) · Formal Semantics · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Syntax vs semantics» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Formal definitions and proofs for type systems». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
