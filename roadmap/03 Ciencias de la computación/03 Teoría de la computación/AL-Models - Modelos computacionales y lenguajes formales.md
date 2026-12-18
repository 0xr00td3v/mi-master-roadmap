---
id: cs-al-models
tipo: unidad
titulo: Modelos computacionales y lenguajes formales
orden: 2
procedencia: fuente
codigo: AL-Models
correspondencias:
- CS2023 AL-Models
relacionados:
- cs-ar-quantum
- cs-fpl-functional
- cs-fpl-syntax
- cs-fpl-translation
estado: sin-empezar
titulo_original: Computational Models and Formal Languages
---

# Modelos computacionales y lenguajes formales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Teoría de la computación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AL (Algorithmic Foundations), unidad AL-Models "Computational Models and Formal Languages" · **Título original:** Computational Models and Formal Languages

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. For each formal automaton in this unit: a. Explain its definition comparing its characteristics with this unit s other automata, b. Using an example, explain step-by-step how the automaton operates on input including whether it accepts the associated input, ^o01
2. Given a problem, develop an appropriate automaton that addresses the problem. ^o02
3. Develop a regular expression for a given regular language expressed in natural language. ^o03
4. Explain the difference between regular expressions (Type-3 acceptors) and the regular expressions (Type-2 acceptors) used in programming languages. ^o04
5. For each formal model in this unit: a. Explain its definition comparing its characteristics with the others in this unit, b. Explain example inputs that are and cannot be accepted by the language/grammar. ^o05
6. Explain a universal Turing Machine and its operation. ^o06
7. Present to an audience of co-workers and managers the impossibility of providing them a program that checks all other programs, including some seemingly simple ones, for infinite loops including an explanation of the Halting problem, why it has no algorithmic solution, and its ^o07
8. Explain examples of classic uncomputable problems. ^o08
9. Explain the Church-Turing Thesis and its significance for algorithmic computation. ^o09
10. Explain how (loop) invariants can be used to prove the correctness of an algorithm. Illustrative Learning Outcomes: ^o10
11. For each formal automaton in this unit explain (compare/contrast) its deterministic and nondeterministic capabilities. ^o11
12. Apply pumping lemmas, or alternative means, to prove the limitations of Finite State and Pushdown automata. ^o12

## Temas

- Formal automata · *CS Core* ^t01
- Formal languages, grammars and Chomsky Hierarchy · *CS Core* ^t02
- Relations among formal automata, languages, and grammars · *CS Core* ^t03
- Decidability, (un)computability, and halting · *CS Core* ^t04
- The Church-Turing thesis · *CS Core* ^t05
- Algorithmic correctness · *CS Core* ^t06
- Deterministic and nondeterministic automata · *KA Core* ^t07
- Pumping Lemma proofs · *KA Core* ^t08
- Decidability · *KA Core* ^t09
- Reducibility and reductions · *KA Core* ^t10
- Time complexity based on Turing Machine · *KA Core* ^t11
- Space complexity (e.g., Pspace, Savitch s Theorem) · *KA Core* ^t12
- Equivalent models of algorithmic computation · *KA Core* ^t13
- Quantum computation · *Non-core* ^t14

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Quantum - Arquitecturas cuánticas]]
- [[FPL-Functional - Programación funcional]]
- [[FPL-Syntax - Análisis sintáctico]]
- [[FPL-Translation - Traducción y ejecución de lenguajes]]

## Fuentes para investigar

- [[cook-1971|The complexity of theorem-proving procedures]] · acceso: restringido
- [[sipser3|Introduction to the theory of computation]] · acceso: restringido
- [[turing-1936|On Computable Numbers, with an Application to the Entscheidungsproblem]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AL-Complexity - Complejidad]]

**Entrada** · [[Lógica y demostración]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Existe una receta mecánica para cada problema que se pueda formular con precisión? [[turing-1936|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Dibuja estados para recordar si una palabra termina en 01. Encuentra dos prefijos que exijan estados diferentes mediante un sufijo común.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-al-models --niveles 1`.

**Para estudiar un tema concreto** · Define el modelo de cómputo y sus recursos. Distingue una instancia concreta de la afirmación sobre todas las entradas. Señala qué requeriría una demostración general. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AL-Models.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué memoria necesita un autómata para aceptar cadenas que terminan en 01?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Puede mantener el sufijo útil vacío, 0 o 01. Distingue así tres estados sin guardar la cadena completa.

Practica en la terminal con `python3 estudio.py examen --tema cs-al-models --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelos computacionales y lenguajes formales](https://es.wikipedia.org/wiki/Special:Search?search=Modelos%20computacionales%20y%20lenguajes%20formales) · Computational Models and Formal Languages · [[Def · Autómata finito|Autómata finito]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Formal automata» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Autómata finito
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Dos estados bastan para la paridad de unos. 101 termina en par.
>
> **Prueba** · Define la transición para cada bit y demuestra el invariante por inducción.
>
> **Lectura de contraste** · Sipser, Introduction to the Theory of Computation §1.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Quantum computation». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CC](https://arxiv.org/list/cs.CC/recent) · [computational complexity](https://arxiv.org/search/?query=computational+complexity&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
