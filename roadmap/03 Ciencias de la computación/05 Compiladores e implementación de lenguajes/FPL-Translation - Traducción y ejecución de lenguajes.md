---
id: cs-fpl-translation
tipo: unidad
titulo: Traducción y ejecución de lenguajes
orden: 1
procedencia: fuente
codigo: FPL-Translation
correspondencias:
- CS2023 FPL-Translation
relacionados:
- cs-sec-coding
- cs-sec-foundations
estado: sin-empezar
titulo_original: Language Translation and Execution
---

# Traducción y ejecución de lenguajes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Translation "Language Translation and Execution" · **Título original:** Language Translation and Execution

## Temas

- Execution models for JIT (Just-In-Time), compiler, interpreter · *CS Core* ^t01
- Use of intermediate code, e.g., bytecode · *CS Core* ^t02
- Limitations and benefits of JIT, compiler, and interpreter · *CS Core* ^t03
- Cross compilers/transpilers · *CS Core* ^t04
- BNF and extended BNF representation of context-free grammar · *CS Core* ^t05
- Parse tree using a simple sentence such as arithmetic expression or if-then-else statement · *CS Core* ^t06
- Execution as native code or within a virtual machine · *CS Core* ^t07
- Language translation pipeline: syntax analysis, parsing, optional type-checking, translation/code generation and optimization, linking, loading, execution · *CS Core* ^t08
- Run-time representation of core language constructs such as objects (method tables) and functions that can be passed as parameters to and returned from functions (closures) · *KA Core* ^t09
- Secure compiler development · *KA Core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Coding - Programación segura]]
- [[SEC-Foundations - Seguridad fundamental]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Crafting Interpreters*, cap. 2: [A Map of the Territory](https://craftinginterpreters.com/a-map-of-the-territory.html)
- *Crafting Interpreters*, cap. 14: [Chunks of Bytecode](https://craftinginterpreters.com/chunks-of-bytecode.html)
- *Crafting Interpreters*, cap. 15: [A Virtual Machine](https://craftinginterpreters.com/a-virtual-machine.html)
- *Crafting Interpreters*, cap. 16: [Scanning on Demand](https://craftinginterpreters.com/scanning-on-demand.html)
- *Crafting Interpreters*, cap. 17: [Compiling Expressions](https://craftinginterpreters.com/compiling-expressions.html)

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Abstraction - Abstracción y representación de programas]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Cómo pasar de expresiones a operaciones ejecutables?

Separa texto, representación intermedia y ejecución. Indica qué etapa puede detectar cada error de un ejemplo.

**Si te atascas** · [[Atlas por capas#Compilador|Compilador]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-translation --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Translation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué etapa separa los caracteres de suma(12) en unidades reconocibles?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El analizador léxico produce identificador, paréntesis, literal y cierre. El parser determina la estructura de llamada.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-translation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Traducción y ejecución de lenguajes](https://es.wikipedia.org/wiki/Special:Search?search=Traducci%C3%B3n%20y%20ejecuci%C3%B3n%20de%20lenguajes) · Language Translation and Execution · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Execution models for JIT (Just-In-Time), compiler, interpreter» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'compilador', 'nombre': 'Compilador', 'alias': ['compiladores', 'compilación'], 'base': ['algoritmo'], 'ayuda': ['arbol'], 'debajo': ['cpu', 'arbol'], 'problema': '¿Cómo pasar de expresiones a operaciones ejecutables?', 'mecanismo': 'Un compilador analiza la estructura, comprueba reglas y genera otra representación. Un destino posible es código de máquina.', 'prueba': '¿Qué debe agruparse antes en 2+3×4?', 'contraste': 'El producto. Un árbol que agrupe primero la suma produciría 20 en lugar de 14.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Compilador'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Secure compiler development». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
