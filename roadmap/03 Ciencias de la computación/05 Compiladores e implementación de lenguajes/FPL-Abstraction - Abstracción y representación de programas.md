---
id: cs-fpl-abstraction
tipo: unidad
titulo: Abstracción y representación de programas
orden: 2
procedencia: fuente
codigo: FPL-Abstraction
correspondencias:
- CS2023 FPL-Abstraction
relacionados:
- cs-al-models
- cs-ar-assembly
- cs-ar-representation
- cs-fpl-formalism
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Program Abstraction and Representation
---

# Abstracción y representación de programas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Abstraction "Program Abstraction and Representation" · **Título original:** Program Abstraction and Representation

## Temas

- BNF and regular expressions · *KA Core* ^t01
- Programs that take (other) programs as input such as interpreters, compilers, type-checkers, documentation generators · *KA Core* ^t02
- Components of a language · *KA Core* ^t03
- Program as a set of non-ambiguous meaningful sentences · *KA Core* ^t04
- Basic programming abstractions: constants, variables, declarations (including nested declarations), command, expression, assignment, selection, definite and indefinite iteration, iterators, function, procedure · *KA Core* ^t05
- Mutable vs immutable variables: advantages and disadvantages of reusing existing memory location vs advantages of copying and keeping old values; storing partial computation vs recomputation · *KA Core* ^t06
- Types of variables: static, local, nonlocal, global; need and issues with nonlocal and global variables. · *KA Core* ^t07
- Scope rules: static vs dynamic; visibility of variables; side-effects. · *KA Core* ^t08
- Side-effects induced by nonlocal variables, global variables and aliased variables. · *KA Core* ^t09
- L-values and R-values: mapping mutable variable-name to L-values; mapping immutable variable-names to R-values · *Non-core* ^t10
- Environment vs store and their properties · *Non-core* ^t11
- Data and control abstraction · *Non-core* ^t12
- Mechanisms for information exchange between program units such as procedures, functions, and modules: nonlocal variables, global variables, parameter-passing, import-export between modules · *Non-core* ^t13
- Data structures to represent code for execution, translation, or transmission. · *Non-core* ^t14
- Low level instruction representation such as virtual machine instructions, assembly language, and binary representation · *Non-core* ^t15
- Lambda calculus, variable binding, and variable renaming. · *Non-core* ^t16
- Types of semantics: operational, axiomatic, denotational, behavioral; define and use abstract syntax trees; contrast with concrete syntax. · *Non-core* ^t17

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[AR-Representation - Representación de datos a nivel de máquina]]
- [[FPL-Formalism - Semántica formal]]
- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Translation - Traducción y ejecución de lenguajes]] · [[FPL-Syntax - Análisis sintáctico]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Qué estructura representa una jerarquía sin ciclos?

Dibuja dos textos con distintos paréntesis redundantes y un mismo árbol. ¿Qué información tipográfica pierde la representación?

**Si te atascas** · [[Atlas por capas#Árbol|Árbol]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-abstraction --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Abstraction.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué puede omitirse un paréntesis en un AST y conservarse el significado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La estructura del árbol ya fija la agrupación. Para reconstruir el formato original sí puede hacer falta el texto.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-abstraction --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Abstracción y representación de programas](https://es.wikipedia.org/wiki/Special:Search?search=Abstracci%C3%B3n%20y%20representaci%C3%B3n%20de%20programas) · Program Abstraction and Representation · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «BNF and regular expressions» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'arbol', 'nombre': 'Árbol', 'alias': ['árboles', 'estructura de datos'], 'base': ['grafo'], 'ayuda': ['orden'], 'debajo': ['grafo'], 'problema': '¿Qué estructura representa una jerarquía sin ciclos?', 'mecanismo': 'En un árbol no dirigido conexo y sin ciclos existe un camino simple único entre dos vértices.', 'prueba': '¿Qué crea una arista nueva entre vértices distintos que no eran vecinos?', 'contraste': 'Un ciclo al sumarla al camino anterior.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81rbol'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Types of semantics: operational, axiomatic, denotational, behavioral; define and use abstract syntax trees; contrast with concrete syntax.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
