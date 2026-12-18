---
id: cs-fpl-syntax
tipo: unidad
titulo: Análisis sintáctico
orden: 3
procedencia: fuente
codigo: FPL-Syntax
correspondencias:
- CS2023 FPL-Syntax
relacionados:
- cs-al-models
estado: sin-empezar
titulo_original: Syntax Analysis
---

# Análisis sintáctico

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Syntax "Syntax Analysis" · **Título original:** Syntax Analysis

## Temas

- Regular grammars vs context-free grammars · *Non-core* ^t01
- Scanning and parsing based on language specifications · *Non-core* ^t02
- Lexical analysis using regular expressions · *Non-core* ^t03
- Tokens and their use · *Non-core* ^t04
- Parsing strategies including top-down (e.g., recursive descent, or LL) and bottom-up (e.g., LR or GLR) techniques · *Non-core* ^t05
- Language theory · *Non-core* ^t06
- Parser error recovery mechanisms · *Non-core* ^t07
- Generating scanners and parsers from declarative specifications · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Crafting Interpreters*, cap. 4: [Scanning](https://craftinginterpreters.com/scanning.html)
- *Crafting Interpreters*, cap. 5: [Representing Code](https://craftinginterpreters.com/representing-code.html)
- *Crafting Interpreters*, cap. 6: [Parsing Expressions](https://craftinginterpreters.com/parsing-expressions.html)

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Abstraction - Abstracción y representación de programas]] · [[FPL-Semantics - Análisis semántico del compilador]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Qué estructura representa una jerarquía sin ciclos?

Deriva dos árboles para una expresión sin precedencia fijada. Añade una regla que descarte uno.

**Si te atascas** · [[Atlas por capas#Árbol|Árbol]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-syntax --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Syntax.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo debe agruparse 8−3−2 con asociatividad izquierda?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Primero 8−3 y luego menos 2, resultado 3. La agrupación derecha produciría 7.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-syntax --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis sintáctico](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20sint%C3%A1ctico) · Syntax Analysis · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Regular grammars vs context-free grammars» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Generating scanners and parsers from declarative specifications». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
