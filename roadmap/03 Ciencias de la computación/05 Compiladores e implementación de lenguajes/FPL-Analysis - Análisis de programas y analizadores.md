---
id: cs-fpl-analysis
tipo: unidad
titulo: Análisis de programas y analizadores
orden: 5
procedencia: fuente
codigo: FPL-Analysis
correspondencias:
- CS2023 FPL-Analysis
relacionados:
- cs-fpl-code
estado: sin-empezar
titulo_original: Program Analysis and Analyzers
---

# Análisis de programas y analizadores

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Analysis "Program Analysis and Analyzers" · **Título original:** Program Analysis and Analyzers

## Temas

- Relevant program representations, such as basic blocks, control-flow graphs, def-use chains, and static single assignment · *Non-core* ^t01
- Undecidability and consequences for program analysis · *Non-core* ^t02
- Flow-insensitive analysis, such as type-checking and scalable pointer and alias analysis · *Non-core* ^t03
- Flow-sensitive analysis, such as forward and backward dataflow analyses · *Non-core* ^t04
- Path-sensitive analysis, such as software model checking and software verification · *Non-core* ^t05
- Tools and frameworks for implementing analyzers · *Non-core* ^t06
- Role of static analysis in program optimization and data dependency analysis during exploitation of concurrency · *Non-core* ^t07
- Role of program analysis in (partial) verification and bug-finding · *Non-core* ^t08
- Parallelization · *Non-core* ^t09

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Code - Generación de código]]

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Semantics - Análisis semántico del compilador]] · [[FPL-Code - Generación de código]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Cómo justificar una conclusión para todos los casos?

Compara caminos posibles y ejecutados en una condición constante. ¿Qué simplificación conserva la seguridad de un análisis conservador?

**Si te atascas** · [[Atlas por capas#Demostración|Demostración]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-analysis --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Analysis.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una variable se inicializa solo en una rama de un condicional. ¿Es seguro leerla al salir?

> [!tip]- Contrasta tu respuesta después de intentarlo
> No en general. Para asignación definida se necesita la propiedad en todos los caminos alcanzables.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-analysis --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis de programas y analizadores](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20de%20programas%20y%20analizadores) · Program Analysis and Analyzers · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Relevant program representations, such as basic blocks, control-flow graphs, def-use chains, and static single assignment» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'prueba', 'nombre': 'Demostración', 'alias': ['prueba matemática', 'teorema'], 'base': ['imp', 'axioma'], 'ayuda': ['conjunto', 'contraejemplo'], 'debajo': ['imp', 'axioma'], 'problema': '¿Cómo justificar una conclusión para todos los casos?', 'mecanismo': 'Separa definiciones, axiomas y pasos permitidos. Una deducción preserva verdad bajo sus hipótesis.', 'prueba': '¿Bastan cien ejemplos para todo natural?', 'contraste': 'Faltan los demás casos o un argumento que los cubra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Demostraci%C3%B3n'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Parallelization». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
