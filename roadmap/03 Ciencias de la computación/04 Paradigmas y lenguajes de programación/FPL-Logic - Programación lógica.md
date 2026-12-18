---
id: cs-fpl-logic
tipo: unidad
titulo: Programación lógica
orden: 3
procedencia: fuente
codigo: FPL-Logic
correspondencias:
- CS2023 FPL-Logic
relacionados:
- cs-ai-lrr
- cs-fpl-functional
- cs-msf-discrete
estado: sin-empezar
titulo_original: Logic Programming
---

# Programación lógica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Logic "Logic Programming" · **Título original:** Logic Programming

## Temas

- Universal vs existential quantifiers. · *KA Core* ^t01
- First order predicate logic vs higher order logic. · *KA Core* ^t02
- Expressing complex relations using logical connectives and simpler relations. · *KA Core* ^t03
- Definitions of Horn clause, facts, goals and subgoals. · *KA Core* ^t04
- Unification and unification algorithm; unification vs assertion vs expression evaluation. · *KA Core* ^t05
- Mixing relations with functions. · *KA Core* ^t06
- Cuts, backtracking, and non-determinism. · *KA Core* ^t07
- Closed-world vs open-world assumptions. · *KA Core* ^t08
- Memory overhead of variable copying in handling iterative programs. · *Non-core* ^t09
- Programming constructs to store partial computation and pruning search trees. · *Non-core* ^t10
- Mixing functional programming and logic programming using concepts such as equational logic, narrowing, residuation, and semantic unification. · *Non-core* ^t11
- Higher-order, constraint, and inductive logic programming. · *Non-core* ^t12
- Integration with other programming paradigms such as object-oriented programming. · *Non-core* ^t13
- Advance programming constructs such as difference-lists, creating user defined data structures, set of, etc. · *Non-core* ^t14

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-LRR - Representación y razonamiento lógicos]]
- [[FPL-Functional - Programación funcional]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Functional - Programación funcional]] · [[FPL-Scripting - Programación de scripts de shell]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Cuándo falla una garantía condicional?

Dibuja hechos y variables compartidas en una regla. Elimina una coincidencia y construye una conclusión espuria.

**Si te atascas** · [[Atlas por capas#Implicación|Implicación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-logic --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Logic.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

De padre(A,B) y padre(B,C), ¿qué regla permite deducir abuelo(A,C)?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Busca un mismo intermediario Y en padre(X,Y) y padre(Y,Z). Sin esa variable compartida habría falsos positivos.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-logic --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación lógica](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20l%C3%B3gica) · Logic Programming · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Universal vs existential quantifiers.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'imp', 'nombre': 'Implicación', 'alias': ['condicional lógico'], 'base': ['logica'], 'ayuda': [], 'debajo': ['logica'], 'problema': '¿Cuándo falla una garantía condicional?', 'mecanismo': 'P implica Q descarta el caso P verdadera y Q falsa.', 'prueba': '¿Q verdadera obliga a P?', 'contraste': 'No. Un número puede ser par sin ser múltiplo de cuatro.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Implicaci%C3%B3n'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Advance programming constructs such as difference-lists, creating user defined data structures, set of, etc.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
