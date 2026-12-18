---
id: cs-os-memory
tipo: unidad
titulo: Gestión de memoria
orden: 7
procedencia: fuente
codigo: OS-Memory
correspondencias:
- CS2023 OS-Memory
relacionados:
- cs-ar-memory
- cs-ar-organization
- cs-msf-discrete
- cs-sec-foundations
- cs-sf-performance
estado: sin-empezar
titulo_original: Memory Management
---

# Gestión de memoria

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Memory "Memory Management" · **Título original:** Memory Management

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain memory hierarchy and cost-performance tradeoffs. ^o01
2. Summarize the principles of virtual memory as applied to caching and paging. ^o02
3. Evaluate the tradeoffs in terms of memory size (main memory, cache memory, auxiliary memory) and processor speed. ^o03
4. Describe the reason for and use of cache memory (performance and proximity, how caches complicate isolation and virtual machine abstraction). ^o04
5. Code/Develop efficient programs that consider the effects of page replacement and frame allocation on the performance of a process and the system in which it executes. ^o05
6. Explain how hardware is utilized for efficient virtualization ^o06

## Temas

- Review of physical memory, address translation and memory management hardware · *KA Core* ^t01
- Impact of memory hierarchy including cache concept, cache lookup, and per-CPU caching on operating system mechanisms and policy · *KA Core* ^t02
- Logical and physical addressing, address space virtualization · *KA Core* ^t03
- Concepts of paging, page replacement, thrashing and allocation of pages and frames · *KA Core* ^t04
- Allocation/deallocation/storage techniques (algorithms and data structure) performance and flexibility Example concept: Arenas, slab allocators, free lists, size classes, heterogeneously sized pages (huge pages) · *KA Core* ^t05
- Memory caching and cache coherence and the effect of flushing the cache to avoid speculative execution vulnerabilities · *KA Core* ^t06
- Security mechanisms and concepts in memory management including sandboxing, protection, isolation, and relevant vectors of attack · *KA Core* ^t07
- Virtual memory: leveraging virtual memory hardware for OS services and efficiency · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Memory - Jerarquía de memoria]]
- [[AR-Organization - Organización funcional]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SF-Performance - Rendimiento del sistema]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 13: [Address Spaces](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 14: [Memory API](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 15: [Address Translation](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-mechanism.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 16: [Segmentation](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-segmentation.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 17: [Free Space Management](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-freespace.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 18: [Introduction to Paging](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 19: [Translation Lookaside Buffers](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-tlbs.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 20: [Advanced Page Tables](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-smalltables.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 21: [Swapping: Mechanisms](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 22: [Swapping: Policies](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-beyondphys-policy.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 23: [Complete VM Systems](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-complete.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Process - Modelo de procesos]] · [[OS-Devices - Gestión de dispositivos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo dar espacios de direcciones diferentes a los procesos?

Descompón una dirección en cociente y resto. Cambia el marco físico y prueba qué parte debe conservarse.

**Si te atascas** · [[Atlas por capas#Memoria virtual|Memoria virtual]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-memory --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Memory.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Con páginas de 4 KiB, ¿qué página y desplazamiento corresponden a 8195?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 8195=2×4096+3. Es la página 2 y el desplazamiento 3 contando desde cero.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-memory --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión de memoria](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20de%20memoria) · Memory Management · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Review of physical memory, address translation and memory management hardware» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'virtual', 'nombre': 'Memoria virtual', 'alias': ['dirección virtual', 'virtualización de memoria', 'paginación', 'MMU'], 'base': ['memoria'], 'ayuda': ['funcion'], 'debajo': ['memoria', 'cpu'], 'problema': '¿Cómo dar espacios de direcciones diferentes a los procesos?', 'mecanismo': 'En paginación, traduce página virtual a marco físico, conserva el desplazamiento y comprueba permisos.', 'prueba': 'Con páginas de 16 bytes, ¿qué representa 35?', 'contraste': 'Página 2 y desplazamiento 3. Aún falta la traducción para saber la dirección física.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Memoria%20virtual'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Virtual memory: leveraging virtual memory hardware for OS services and efficiency». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
