---
id: cs-fpl-code
tipo: unidad
titulo: Generación de código
orden: 6
procedencia: fuente
codigo: FPL-Code
correspondencias:
- CS2023 FPL-Code
relacionados:
- cs-ar-assembly
- cs-ar-memory
- cs-fpl-analysis
- cs-os-memory
estado: sin-empezar
titulo_original: Code Generation
---

# Generación de código

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Code "Code Generation" · **Título original:** Code Generation

## Temas

- Instruction sets · *Non-core* ^t01
- Control flow · *Non-core* ^t02
- Memory management · *Non-core* ^t03
- Procedure calls and method dispatching · *Non-core* ^t04
- Separate compilation; linking · *Non-core* ^t05
- Instruction selection · *Non-core* ^t06
- Instruction scheduling (e.g., pipelining) · *Non-core* ^t07
- Register allocation · *Non-core* ^t08
- Code optimization as a form of program analysis · *Non-core* ^t09
- Program generation through generative AI · *Non-core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[AR-Memory - Jerarquía de memoria]]
- [[FPL-Analysis - Análisis de programas y analizadores]]
- [[OS-Memory - Gestión de memoria]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Crafting Interpreters*, cap. 21: [Global Variables](https://craftinginterpreters.com/global-variables.html)
- *Crafting Interpreters*, cap. 22: [Local Variables](https://craftinginterpreters.com/local-variables.html)
- *Crafting Interpreters*, cap. 23: [Jumping Back and Forth](https://craftinginterpreters.com/jumping-back-and-forth.html)
- *Crafting Interpreters*, cap. 24: [Calls and Functions](https://craftinginterpreters.com/calls-and-functions.html)
- *Crafting Interpreters*, cap. 25: [Closures](https://craftinginterpreters.com/closures.html)

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Analysis - Análisis de programas y analizadores]] · [[FPL-Systems - Modelo de ejecución y de memoria]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Prueba sin apuntes

Genera instrucciones de pila para (2+3)×4.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Apila 2 y 3, suma, apila 4 y multiplica. Al final queda 20.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-code --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Generación de código](https://es.wikipedia.org/wiki/Special:Search?search=Generaci%C3%B3n%20de%20c%C3%B3digo) · Code Generation · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Instruction sets» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> El árbol fija la precedencia antes de evaluar.
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Program generation through generative AI». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
