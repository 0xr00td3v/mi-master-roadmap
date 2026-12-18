---
id: cs-sdf-fundamentals
tipo: unidad
titulo: Conceptos y prácticas fundamentales de programación
orden: 1
procedencia: fuente
codigo: SDF-Fundamentals
correspondencias:
- CS2023 SDF-Fundamentals
relacionados:
- cs-al-foundational
- cs-fpl-oop
- cs-sec-coding
- cs-sec-foundations
estado: sin-empezar
titulo_original: Fundamental Programming Concepts and Practices
---

# Conceptos y prácticas fundamentales de programación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SDF (Software Development Fundamentals), unidad SDF-Fundamentals "Fundamental Programming Concepts and Practices" · **Título original:** Fundamental Programming Concepts and Practices

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Develop programs that use the fundamental programming constructs: assignment and expressions, basic I/O, conditional and iterative statements. ^o01
2. Develop programs using functions with parameter passing. ^o02
3. Develop programs that effectively use the different structured data types provided in the language like arrays/lists, dictionaries, and sets. ^o03
4. Develop programs that use file I/O to provide data persistence across multiple executions. ^o04
5. Develop programs that use language-provided libraries and frameworks (where applicable). ^o05
6. Develop programs that use APIs to access or update data (e.g., from the web). ^o06
7. Develop programs that create simple classes and instantiate objects of those classes (if supported by the language). ^o07
8. Explain the concept of recursion and identify when and how to use it effectively. ^o08
9. Develop recursive functions. ^o09
10. Develop programs that can handle runtime errors. ^o10
11. Read a given program and explain what it does. ^o11
12. Write comments for a program or a module specifying what it does. ^o12

## Temas

- Basic concepts such as variables, primitive data types, expressions, and their evaluation · *CS Core* ^t01
- How imperative programs work: state and state transitions on execution of statements, flow of control · *CS Core* ^t02
- Basic constructs such as assignment statements, conditional and iterative statements, basic I/O · *CS Core* ^t03
- Key modularity constructs such as functions (and methods and classes, if supported in the language) and related concepts like parameter passing, scope, abstraction, data encapsulation · *CS Core* ^t04
- Input and output using files and APIs · *CS Core* ^t05
- Structured data types available in the chosen programming language like sequences (e.g., arrays, lists), associative containers (e.g., dictionaries, maps), others (e.g., sets, tuples) and when and · *CS Core* ^t06
- Libraries and frameworks provided by the language (when/where applicable) · *CS Core* ^t07
- Recursion · *CS Core* ^t08
- Dealing with runtime errors in programs (e.g., exception handling). · *CS Core* ^t09
- Basic concepts of programming errors, testing, and debugging · *CS Core* ^t10
- Documenting/commenting code at the program and module level. · *CS Core* ^t11
- Develop a security mindset. · *CS Core* ^t12

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[FPL-OOP - Programación orientada a objetos]]
- [[SEC-Coding - Programación segura]]
- [[SEC-Foundations - Seguridad fundamental]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Think Python, 3rd edition (Allen B. Downey)*, cap. 1: [Programming as a way of thinking](https://allendowney.github.io/ThinkPython/chap01.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 2: [Variables and Statements](https://allendowney.github.io/ThinkPython/chap02.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 3: [Functions](https://allendowney.github.io/ThinkPython/chap03.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 4: [Functions and Interfaces](https://allendowney.github.io/ThinkPython/chap04.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 5: [Conditionals and Recursion](https://allendowney.github.io/ThinkPython/chap05.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 6: [Return Values](https://allendowney.github.io/ThinkPython/chap06.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 7: [Iteration and Search](https://allendowney.github.io/ThinkPython/chap07.html)

## Fuentes para investigar

- [[sorva-2013|Notional machines and introductory programming education]] · acceso: restringido
- [[thinkpython3|Think Python, 3rd edition - Think Python]] · acceso: abierto
- [[htdp|How to Design Programs]] · acceso: abierto
- [[kazemitabaar-2023|Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming]] · acceso: abierto
- [[prather-2024|The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SDF-Algorithms - Algoritmos en la programación básica]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué detalles tienes que expresar para que un ejecutor sin tu intuición reproduzca una tarea y decida cuándo acabar? [[htdp|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Dibuja el contenido de una casilla antes y después de incrementar. ¿Por qué la asignación temporal no es una igualdad algebraica?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sdf-fundamentals --niveles 1`.

**Para estudiar un tema concreto** · Nombra valores, operaciones y reglas de evaluación. Simula tres pasos en papel y cambia solo un dato de entrada. Explica la primera divergencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SDF-Fundamentals.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué devuelve un contador que inicia en cero e incrementa mientras sea menor que tres?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Se ejecutan tres incrementos y termina en 3. La condición se evalúa cuatro veces.

Practica en la terminal con `python3 estudio.py examen --tema cs-sdf-fundamentals --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Conceptos y prácticas fundamentales de programación](https://es.wikipedia.org/wiki/Special:Search?search=Conceptos%20y%20pr%C3%A1cticas%20fundamentales%20de%20programaci%C3%B3n) · Fundamental Programming Concepts and Practices · [[Def · Estado|Estado]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic concepts such as variables, primitive data types, expressions, and their evaluation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Estado
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Con x=2, ejecutar dos veces x=x+3 deja 8. La expresión no es una igualdad algebraica.
>
> **Prueba** · Reconstruye una traza con cero, una y cuatro iteraciones.
>
> **Lectura de contraste** · Think Python 3, cap. 2. **Práctica relacionada** · [[01 · Terminal y primer programa]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Develop a security mindset.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [programming education](https://arxiv.org/search/?query=programming+education&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
