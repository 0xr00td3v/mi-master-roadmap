---
id: cs-os-process
tipo: unidad
titulo: Modelo de procesos
orden: 6
procedencia: fuente
codigo: OS-Process
correspondencias:
- CS2023 OS-Process
relacionados:
- cs-ar-assembly
- cs-fpl-translation
- cs-pdc-communication
estado: sin-empezar
titulo_original: Process Model
---

# Modelo de procesos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Process "Process Model" · **Título original:** Process Model

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand how processes and threads use concurrency features to virtualize control. ^o01
2. Understand reasons for using interrupts, dispatching, and context switching to support concurrency and virtualization in an operating system. ^o02
3. Understand the different states that a task may pass through, and the data structures needed to support the management of many tasks. ^o03
4. Understand the different ways of allocating memory to tasks, citing the relative merits of each. ^o04
5. Apply the appropriate interprocess communication mechanism for a specific purpose in a programmed software artifact. ^o05

## Temas

- Processes and threads relative to virtualization protected memory, process state, memory isolation, etc. · *KA Core* ^t01
- Memory footprint/segmentation (e.g., stack, heap, etc.) · *KA Core* ^t02
- Creating and loading executables, shared libraries, and dynamic linking · *KA Core* ^t03
- Dispatching and context switching · *KA Core* ^t04
- Interprocess communication (e.g., shared memory, message passing, signals, environment variables) · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[FPL-Translation - Traducción y ejecución de lenguajes]]
- [[PDC-Communication - Comunicación]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 4: [Processes](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 5: [Process API](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 6: [Direct Execution](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-mechanisms.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Scheduling - Planificación]] · [[OS-Memory - Gestión de memoria]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo compartir recursos entre programas?

Distingue programa en disco, proceso y contexto de ejecución. Dibuja qué puede compartir un par de procesos.

**Si te atascas** · [[Atlas por capas#Sistema operativo|Sistema operativo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-process --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Process.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un proceso ejecuta fork dos veces y todos continúan. ¿Cuántos procesos llegan al final si todo funciona?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Se duplica la población en cada llamada. Terminan cuatro, contando al original.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-process --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelo de procesos](https://es.wikipedia.org/wiki/Special:Search?search=Modelo%20de%20procesos) · Process Model · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Processes and threads relative to virtualization protected memory, process state, memory isolation, etc.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'so', 'nombre': 'Sistema operativo', 'alias': ['linux', 'kernel', 'núcleo', 'sistemas operativos'], 'base': ['estado'], 'ayuda': ['cpu', 'memoria'], 'debajo': ['cpu', 'memoria'], 'problema': '¿Cómo compartir recursos entre programas?', 'mecanismo': 'El núcleo arbitra operaciones protegidas y aplica políticas de planificación y acceso a recursos.', 'prueba': '¿Cien procesos requieren cien núcleos físicos?', 'contraste': 'Pueden alternarse en el tiempo sobre menos núcleos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Sistema%20operativo'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Interprocess communication (e.g., shared memory, message passing, signals, environment variables)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
