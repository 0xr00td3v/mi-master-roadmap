---
id: cs-fpl-systems
tipo: unidad
titulo: Modelo de ejecución y de memoria
orden: 7
procedencia: fuente
codigo: FPL-Systems
correspondencias:
- CS2023 FPL-Systems
relacionados:
- cs-ar-memory
- cs-os-memory
- cs-sep-sustainability
estado: sin-empezar
titulo_original: Systems Execution and Memory Model
---

# Modelo de ejecución y de memoria

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Systems "Systems Execution and Memory Model" · **Título original:** Systems Execution and Memory Model

## Temas

- Data structures for translation, execution, translation, and code mobility such as stack, heap, aliasing (sharing using pointers), indexed sequence and string · *CS Core* ^t01
- Direct, indirect, and indexed access to memory location · *CS Core* ^t02
- Run-time representation of data abstractions such as variables, arrays, vectors, records, pointer-based data elements such as linked-lists and trees, and objects · *CS Core* ^t03
- Abstract low-level machine with simple instruction, stack, and heap to explain translation and execution · *CS Core* ^t04
- Run-time layout of memory: activation record (with various pointers), static data, call-stack, heap · *CS Core* ^t05
- Memory management · *CS Core* ^t06
- Green computing. · *CS Core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Memory - Jerarquía de memoria]]
- [[OS-Memory - Gestión de memoria]]
- [[SEP-Sustainability - Sostenibilidad]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Crafting Interpreters*, cap. 26: [Garbage Collection](https://craftinginterpreters.com/garbage-collection.html)

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Code - Generación de código]] · [[FPL-Formalism - Semántica formal]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo trasladar una descripción humana a otra máquina respetando el significado de sus operaciones? [[cooper-eac3|Lectura de contexto]]

**Idea de base** · ¿Cómo recuperar un dato escrito antes?

Dibuja tiempo de vida de un objeto y visibilidad de su nombre por separado. Busca un intervalo en que difieran.

**Si te atascas** · [[Atlas por capas#Memoria|Memoria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-systems --niveles 1`.

**Para estudiar un tema concreto** · Elige una expresión diminuta. Dibuja su representación antes y después de una fase. Explica qué significado debe conservarse y da una entrada que deba rechazarse. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Systems.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué cada llamada recursiva necesita su propio estado local en el modelo de pila?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El retorno debe recuperar parámetros y temporales de la llamada suspendida. Un único espacio podría sobrescribirlos.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-systems --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelo de ejecución y de memoria](https://es.wikipedia.org/wiki/Special:Search?search=Modelo%20de%20ejecuci%C3%B3n%20y%20de%20memoria) · Systems Execution and Memory Model · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Data structures for translation, execution, translation, and code mobility such as stack, heap, aliasing (sharing using pointers), indexed sequence and string» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> {'id': 'memoria', 'nombre': 'Memoria', 'alias': ['RAM', 'memoria del computador'], 'base': ['byte', 'estado'], 'ayuda': ['cpu'], 'debajo': ['bit'], 'problema': '¿Cómo recuperar un dato escrito antes?', 'mecanismo': 'En un modelo de memoria direccionable usas una dirección para seleccionar una unidad. La tecnología de almacenamiento puede variar.', 'prueba': '¿Es la dirección lo mismo que el contenido?', 'contraste': 'La dirección identifica una ubicación en un espacio. El contenido puede variar.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Memoria'}
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Green computing.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
