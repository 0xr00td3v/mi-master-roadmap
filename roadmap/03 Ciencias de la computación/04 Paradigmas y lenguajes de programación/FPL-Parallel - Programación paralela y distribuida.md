---
id: cs-fpl-parallel
tipo: unidad
titulo: Programación paralela y distribuida
orden: 5
procedencia: fuente
codigo: FPL-Parallel
correspondencias:
- CS2023 FPL-Parallel
relacionados:
- cs-os-concurrency
- cs-os-faults
- cs-os-process
- cs-pdc-communication
- cs-pdc-coordination
- cs-pdc-evaluation
- cs-pdc-programs
- cs-sf-foundations
estado: sin-empezar
titulo_original: Parallel and Distributed Computing
---

# Programación paralela y distribuida

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Parallel "Parallel and Distributed Computing" · **Título original:** Parallel and Distributed Computing

## Temas

- Safety and liveness · *CS Core* ^t01
- Programming models One or more of the following · *CS Core* ^t02
- Properties · *CS Core* ^t03
- Execution control · *CS Core* ^t04
- Communication and coordination · *CS Core* ^t05
- Futures · *KA Core* ^t06
- Language support for data parallelism such as forall, loop unrolling, map/reduce · *KA Core* ^t07
- Effect of memory-consistency models on language semantics and correct code generation · *KA Core* ^t08
- Representational State Transfer Application Programming Interfaces (REST APIs) · *KA Core* ^t09
- Technologies and approaches: cloud computing, high performance computing, quantum computing, ubiquitous computing · *KA Core* ^t10
- Overheads of message-passing · *KA Core* ^t11
- Granularity of program for efficient exploitation of concurrency · *KA Core* ^t12
- Concurrency and other programming paradigms (e.g., functional) · *KA Core* ^t13

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[OS-Concurrency - Concurrencia]]
- [[OS-Faults - Tolerancia a fallos]]
- [[OS-Process - Modelo de procesos]]
- [[PDC-Communication - Comunicación]]
- [[PDC-Coordination - Coordinación]]
- [[PDC-Evaluation - Evaluación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SF-Foundations - Conceptos básicos de sistemas]]

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Scripting - Programación de scripts de shell]] · [[FPL-Aspect - Programación orientada a aspectos]]

**Entrada** · [[Fundamentos de programación]]

### Prueba sin apuntes

Separa una suma de ocho valores en dos tareas. ¿Qué comunicación necesitas al final?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cada tarea emite su suma parcial y una reducción combina ambas. Evita actualizar un acumulador común por elemento.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-parallel --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación paralela y distribuida](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20paralela%20y%20distribuida) · Parallel and Distributed Computing · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Safety and liveness» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> Una expresión pura puede sustituirse por su valor sin cambiar el resultado observable.
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Concurrency and other programming paradigms (e.g., functional)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
