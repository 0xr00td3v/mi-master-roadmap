---
id: cs-sdf-algorithms
tipo: unidad
titulo: Algoritmos en la programación básica
orden: 2
procedencia: fuente
codigo: SDF-Algorithms
correspondencias:
- CS2023 SDF-Algorithms
relacionados:
- cs-al-complexity
- cs-al-foundational
estado: sin-empezar
titulo_original: Algorithms
---

# Algoritmos en la programación básica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SDF (Software Development Fundamentals), unidad SDF-Algorithms "Algorithms" · **Título original:** Algorithms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain the role of algorithms for writing programs. ^o01
2. Demonstrate how a problem may be solved by different algorithms, each with different properties. ^o02
3. Explain some common algorithms (e.g., sorting, searching, tree traversal, graph traversal). ^o03
4. Explain the impact on space/time performance of some algorithms. ^o04

## Temas

- Concept of algorithm and notion of algorithm efficiency · *CS Core* ^t01
- Some common algorithms (e.g., sorting, searching, tree traversal, graph traversal) · *CS Core* ^t02
- Impact of algorithms on time-space efficiency of programs · *CS Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Complexity - Complejidad]]
- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Think Python, 3rd edition (Allen B. Downey)*, cap. 7: [Iteration and Search](https://allendowney.github.io/ThinkPython/chap07.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 8: [Strings and Regular Expressions](https://allendowney.github.io/ThinkPython/chap08.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 9: [Lists](https://allendowney.github.io/ThinkPython/chap09.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 10: [Dictionaries](https://allendowney.github.io/ThinkPython/chap10.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 11: [Tuples](https://allendowney.github.io/ThinkPython/chap11.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 12: [Text Analysis and Generation](https://allendowney.github.io/ThinkPython/chap12.html)

## Fuentes para investigar

- [[thinkpython3|Think Python, 3rd edition - Think Python]] · acceso: abierto
- [[htdp|How to Design Programs]] · acceso: abierto
- [[kazemitabaar-2023|Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming]] · acceso: abierto
- [[prather-2024|The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]] · [[SDF-Practices - Prácticas de desarrollo de software]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué detalles tienes que expresar para que un ejecutor sin tu intuición reproduzca una tarea y decida cuándo acabar? [[htdp|Lectura de contexto]]

**Idea de base** · ¿Qué sigue siendo cierto tras cada paso?

Busca el mínimo con tarjetas. Indica qué sabes tras cada lectura y por qué iniciar con cero puede invalidarlo.

**Si te atascas** · [[Atlas por capas#Invariante|Invariante]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sdf-algorithms --niveles 1`.

**Para estudiar un tema concreto** · Nombra valores, operaciones y reglas de evaluación. Simula tres pasos en papel y cambia solo un dato de entrada. Explica la primera divergencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SDF-Algorithms.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué inicializar el máximo de una lista con cero falla en [−5,−2]?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Ningún elemento supera cero. Inicia con el primero y especifica el caso vacío.

Practica en la terminal con `python3 estudio.py examen --tema cs-sdf-algorithms --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Algoritmos en la programación básica](https://es.wikipedia.org/wiki/Special:Search?search=Algoritmos%20en%20la%20programaci%C3%B3n%20b%C3%A1sica) · Algorithms · [[Def · Estado|Estado]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Concept of algorithm and notion of algorithm efficiency» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Estado
> {'id': 'invariante', 'nombre': 'Invariante', 'alias': ['invariante de bucle'], 'base': ['prueba', 'algoritmo'], 'ayuda': [], 'debajo': ['prueba'], 'problema': '¿Qué sigue siendo cierto tras cada paso?', 'mecanismo': 'Establece la propiedad inicial y comprueba su conservación. Añade una razón separada para terminar.', 'prueba': '¿Mantener x positivo demuestra que el bucle terminará?', 'contraste': 'No. Repetir x=1 lo conserva indefinidamente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Invariante'}
>
> Con x=2, ejecutar dos veces x=x+3 deja 8. La expresión no es una igualdad algebraica.
>
> **Prueba** · Reconstruye una traza con cero, una y cuatro iteraciones.
>
> **Lectura de contraste** · Think Python 3, cap. 2. **Práctica relacionada** · [[01 · Terminal y primer programa]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Impact of algorithms on time-space efficiency of programs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [programming education](https://arxiv.org/search/?query=programming+education&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
