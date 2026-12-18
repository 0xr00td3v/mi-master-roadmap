---
id: cs-fpl-semantics
tipo: unidad
titulo: Análisis semántico del compilador
orden: 4
procedencia: fuente
codigo: FPL-Semantics
correspondencias:
- CS2023 FPL-Semantics
relacionados:
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Compiler Semantic Analysis
---

# Análisis semántico del compilador

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Semantics "Compiler Semantic Analysis" · **Título original:** Compiler Semantic Analysis

## Temas

- Abstract syntax trees; contrast with concrete syntax · *Non-core* ^t01
- Defining, traversing, and modifying high-level program representations · *Non-core* ^t02
- Scope and binding resolution · *Non-core* ^t03
- Static semantics · *Non-core* ^t04
- L-values/R-values · *Non-core* ^t05
- Call semantics · *Non-core* ^t06
- Types of parameter-passing with simple illustrations and comparison: call by value, call by reference, call by value-result, call by name, call by need and their variations · *Non-core* ^t07
- Declarative specifications such as attribute grammars and their applications in handling limited context-base grammar · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Crafting Interpreters*, cap. 7: [Evaluating Expressions](https://craftinginterpreters.com/evaluating-expressions.html)
- *Crafting Interpreters*, cap. 8: [Statements and State](https://craftinginterpreters.com/statements-and-state.html)
- *Crafting Interpreters*, cap. 9: [Control Flow](https://craftinginterpreters.com/control-flow.html)
- *Crafting Interpreters*, cap. 10: [Functions](https://craftinginterpreters.com/functions.html)
- *Crafting Interpreters*, cap. 11: [Resolving and Binding](https://craftinginterpreters.com/resolving-and-binding.html)

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Syntax - Análisis sintáctico]] · [[FPL-Analysis - Análisis de programas y analizadores]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Construye dos ámbitos con el mismo nombre. Dibuja la relación que une cada uso con su declaración.

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-semantics --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Semantics.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un nombre bien escrito en sintaxis nunca se declaró. ¿Cuándo lo detectaría un lenguaje de declaraciones obligatorias?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La resolución de nombres consulta el entorno del ámbito durante el análisis semántico.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-semantics --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis semántico del compilador](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20sem%C3%A1ntico%20del%20compilador) · Compiler Semantic Analysis · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Abstract syntax trees; contrast with concrete syntax» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Declarative specifications such as attribute grammars and their applications in handling limited context-base grammar». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
