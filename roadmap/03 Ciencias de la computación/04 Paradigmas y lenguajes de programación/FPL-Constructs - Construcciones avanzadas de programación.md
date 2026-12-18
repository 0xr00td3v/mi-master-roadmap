---
id: cs-fpl-constructs
tipo: unidad
titulo: Construcciones avanzadas de programación
orden: 8
procedencia: fuente
codigo: FPL-Constructs
correspondencias:
- CS2023 FPL-Constructs
relacionados: []
estado: sin-empezar
titulo_original: Advanced Programming Constructs
---

# Construcciones avanzadas de programación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Constructs "Advanced Programming Constructs" · **Título original:** Advanced Programming Constructs

## Temas

- Encapsulation mechanisms · *Non-core* ^t01
- Delayed evaluation and infinite streams · *Non-core* ^t02
- Compare and contrast delayed evaluation vs eager evaluation · *Non-core* ^t03
- Unification vs assertion vs expression evaluation · *Non-core* ^t04
- Control abstractions: exception handling, continuations, monads. · *Non-core* ^t05
- Object-oriented abstractions: multiple inheritance, mixins, traits, multimethods · *Non-core* ^t06
- Metaprogramming: macros, generative programming, model-based development · *Non-core* ^t07
- String manipulation via pattern-matching (regular expressions) · *Non-core* ^t08
- Dynamic code evaluation ("eval") · *Non-core* ^t09
- Language support for checking assertions, invariants, and pre/post-conditions · *Non-core* ^t10
- Domain specific languages, such as database languages, data science languages, embedded computing languages, synchronous languages, hardware interface languages · *Non-core* ^t11
- Massive parallel high performance computing models and languages · *Non-core* ^t12

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Types - Sistemas de tipos]] · [[FPL-Pragmatics - Pragmática de los lenguajes]]

**Entrada** · [[Fundamentos de programación]]

### Prueba sin apuntes

Una clausura captura un contador mutable. ¿Qué debe persistir tras terminar la función creadora?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El entorno de la variable capturada debe sobrevivir mientras la clausura lo use.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-constructs --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Construcciones avanzadas de programación](https://es.wikipedia.org/wiki/Special:Search?search=Construcciones%20avanzadas%20de%20programaci%C3%B3n) · Advanced Programming Constructs · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Encapsulation mechanisms» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Massive parallel high performance computing models and languages». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
