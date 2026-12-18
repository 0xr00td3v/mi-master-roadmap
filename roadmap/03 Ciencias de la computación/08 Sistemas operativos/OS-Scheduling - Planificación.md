---
id: cs-os-scheduling
tipo: unidad
titulo: Planificación
orden: 5
procedencia: fuente
codigo: OS-Scheduling
correspondencias:
- CS2023 OS-Scheduling
relacionados:
- cs-ar-assembly
- cs-ar-memory
- cs-sf-resource
- cs-spd-embedded
- cs-spd-mobile
estado: sin-empezar
titulo_original: Scheduling
---

# Planificación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Scheduling "Scheduling" · **Título original:** Scheduling

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compare and contrast the common algorithms used for both preemptive and non-preemptive scheduling of tasks in operating systems, such as priority, performance comparison, and fair-share schemes. ^o01
2. Explain the relationships between scheduling algorithms and application domains. ^o02
3. Explain the distinctions among types of processor scheduler such as short-term, medium-term, long-term, and I/O. ^o03
4. Evaluate a problem or solution to determine appropriateness for asymmetric and/or symmetric multiprocessing. ^o04
5. Evaluate a problem or solution to determine appropriateness as a process vs threads. ^o05
6. List some contexts benefitting from preemption and deadline scheduling. ^o06
7. Explain the ways that the logic embodied in scheduling algorithms are applicable to other operating systems mechanisms, such as first come first serve or priority to disk I/O, network scheduling, project scheduling, and problems beyond computing. ^o07

## Temas

- Preemptive and non-preemptive scheduling · *KA Core* ^t01
- Schedulers and policies (e.g., first come, first serve, shortest job first, priority, round robin, multilevel) · *KA Core* ^t02
- Concepts of Symmetric Multi-Processor (SMP) scheduling and cache coherence · *KA Core* ^t03
- Timers (e.g., building many timers out of finite hardware timers) · *KA Core* ^t04
- Fairness and starvation · *KA Core* ^t05
- Subtopics of operating systems such as energy-aware scheduling and real-time scheduling · *Non-core* ^t06
- Cooperative scheduling, such as Linux futexes and userland scheduling. · *Non-core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[AR-Memory - Jerarquía de memoria]]
- [[SF-Resource - Gestión de recursos]]
- [[SPD-Embedded - Plataformas embebidas]]
- [[SPD-Mobile - Plataformas móviles]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 7: [CPU Scheduling](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 8: [Multi-level Feedback](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-mlfq.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 9: [Lottery Scheduling](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-lottery.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 10: [Multi-CPU Scheduling](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-sched-multi.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Protection - Protección y seguridad]] · [[OS-Process - Modelo de procesos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Simula tres trabajos largos y cortos con dos políticas. Calcula primera respuesta y finalización por separado.

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-scheduling --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Scheduling.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Llegan juntas tareas de 8 y 2 ms. ¿Qué espera media da ejecutar primero la corta frente a la larga?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sin interrupciones ni sobrecoste, la corta primero da (0+2)/2=1 ms y la larga primero da 4 ms.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-scheduling --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Planificación](https://es.wikipedia.org/wiki/Special:Search?search=Planificaci%C3%B3n) · Scheduling · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Preemptive and non-preemptive scheduling» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Cooperative scheduling, such as Linux futexes and userland scheduling.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
