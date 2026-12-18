---
id: cs-os-concurrency
tipo: unidad
titulo: Concurrencia
orden: 3
procedencia: fuente
codigo: OS-Concurrency
correspondencias:
- CS2023 OS-Concurrency
relacionados:
- cs-pdc-coordination
- cs-pdc-evaluation
- cs-pdc-programs
- cs-sf-evaluation
- cs-sf-foundations
estado: sin-empezar
titulo_original: Concurrency
---

# Concurrencia

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Concurrency "Concurrency" · **Título original:** Concurrency

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand the advantages and disadvantages of concurrency as inseparable functions within the operating system framework. ^o01
2. Understand how architecture level implementation results in concurrency problems including race conditions. ^o02
3. Understand concurrency issues in multiprocessor systems. ^o03
4. Understand the range of mechanisms that can be employed at the operating system level to realize concurrent systems and describe the benefits of each. ^o04
5. Understand techniques for achieving synchronization in an operating system (e.g., describe how a semaphore can be implemented using OS primitives) including intra-concurrency control and use of hardware atomics. ^o05
6. Accurately analyze code to identify race conditions and appropriate solutions for addressing race conditions. ^o06

## Temas

- Thread abstraction relative to concurrency · *CS Core* ^t01
- Race conditions, critical regions (role of interrupts, if needed) · *CS Core* ^t02
- Deadlocks and starvation · *CS Core* ^t03
- Multiprocessor issues (spin-locks, reentrancy). · *CS Core* ^t04
- Multiprocess concurrency vs multithreading · *CS Core* ^t05
- Thread creation, states, structures · *KA Core* ^t06
- Thread APIs · *KA Core* ^t07
- Deadlocks and starvation (necessary conditions/mitigations) · *KA Core* ^t08
- Implementing thread safe code (semaphores, mutex locks, condition variables). · *KA Core* ^t09
- Race conditions in shared memory · *KA Core* ^t10
- Managing atomic access to OS objects (e.g., big kernel lock vs many small locks vs lockless data structures like lists) · *Non-core* ^t11

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Coordination - Coordinación]]
- [[PDC-Evaluation - Evaluación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SF-Evaluation - Evaluación del rendimiento]]
- [[SF-Foundations - Conceptos básicos de sistemas]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 26: [Concurrency and Threads](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 27: [Thread API](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-api.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 28: [Locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 29: [Locked Data Structures](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks-usage.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 30: [Condition Variables](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-cv.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 31: [Semaphores](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-sema.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 32: [Concurrency Bugs](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-bugs.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 33: [Event-based Concurrency](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-events.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Principles - Principios de los sistemas operativos]] · [[OS-Protection - Protección y seguridad]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo coordinar operaciones que se solapan?

Intercala dos actualizaciones de un contador en una tabla de pasos abstractos. Localiza la decisión que debe ser indivisible.

**Si te atascas** · [[Atlas por capas#Concurrencia|Concurrencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-concurrency --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Concurrency.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué puede pasar si dos hilos adquieren dos bloqueos en orden inverso?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cada uno puede esperar al otro. Un orden global uniforme elimina ese ciclo de espera.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-concurrency --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Concurrencia](https://es.wikipedia.org/wiki/Special:Search?search=Concurrencia) · Concurrency · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Thread abstraction relative to concurrency» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'paralelo', 'nombre': 'Concurrencia', 'alias': ['hilo', 'mutex', 'exclusión mutua', 'paralelismo'], 'base': ['estado'], 'ayuda': ['so'], 'debajo': ['so', 'estado'], 'problema': '¿Cómo coordinar operaciones que se solapan?', 'mecanismo': 'Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.', 'prueba': '¿Dos incrementos de una misma variable siempre suman dos?', 'contraste': 'Dos lecturas del mismo valor seguidas de escrituras pueden perder una actualización en un modelo de pasos separados.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Concurrencia'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Managing atomic access to OS objects (e.g., big kernel lock vs many small locks vs lockless data structures like lists)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
