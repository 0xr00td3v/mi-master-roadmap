---
id: cs-os-principles
tipo: unidad
titulo: Principios de los sistemas operativos
orden: 2
procedencia: fuente
codigo: OS-Principles
correspondencias:
- CS2023 OS-Principles
relacionados:
- cs-ar-assembly
estado: sin-empezar
titulo_original: Principles of Operating System
---

# Principios de los sistemas operativos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Principles "Principles of Operating System" · **Título original:** Principles of Operating System

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand how the application of software design approaches to operating systems design/implementation (e.g., layered, modular, etc.) affects the robustness and maintainability of an operating system. ^o01
2. Categorize system calls by purpose. ^o02
3. Understand dynamics of invoking a system call (e.g., passing parameters, mode change). ^o03
4. Evaluate whether a function can be implemented in the application layer or can only be accomplished by system calls. ^o04
5. Apply OS techniques for isolation, protection, and throughput across OS functions (e.g., starvation similarities in process scheduling, disk request scheduling, semaphores, etc.) and beyond. ^o05
6. Understand how the separation into kernel and user mode affects safety and performance. ^o06
7. Understand the advantages and disadvantages of using interrupt processing in enabling multiprogramming. ^o07
8. Analyze potential vectors of attack via the operating systems and the security features designed to guard against them. ^o08

## Temas

- Operating system software design and approaches (e.g., monolithic, layered, modular, micro-kernel, unikernel) · *CS Core* ^t01
- Abstractions, processes, and resources · *CS Core* ^t02
- Concept of system calls and links to application program interfaces (e.g., Win32, Java, Posix). · *CS Core* ^t03
- The evolution of the link between hardware architecture and the operating system functions · *CS Core* ^t04
- Protection of resources means protecting some machine instructions/functions Example concepts: Applications cannot arbitrarily access memory locations or file storage device addresses. · *CS Core* ^t05
- Leveraging interrupts from hardware level: service routines and implementations. Example concepts: Timer interrupts for implementing time slices · *CS Core* ^t06
- Concept of user/system state and protection, transition to kernel mode using system calls · *CS Core* ^t07
- Mechanism for invoking system calls, the corresponding mode and context switch and return from interrupt · *CS Core* ^t08
- Performance costs of context switches and associated cache flushes when performing process switches in Spectre-mitigated environments. · *CS Core* ^t09

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Purpose - Papel y propósito de los sistemas operativos]] · [[OS-Concurrency - Concurrencia]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo solicita un programa un servicio protegido?

Separa política de elección y mecanismo de cambio de contexto. ¿Puedes sustituir una manteniendo el otro?

**Si te atascas** · [[Atlas por capas#Llamada al sistema|Llamada al sistema]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-principles --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Principles.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué separar mecanismo y política en un planificador?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El cambio de contexto es el mecanismo. Elegir qué tarea sigue es la política, que puede variar sin rehacer todo el cambio.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-principles --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Principios de los sistemas operativos](https://es.wikipedia.org/wiki/Special:Search?search=Principios%20de%20los%20sistemas%20operativos) · Principles of Operating System · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Operating system software design and approaches (e.g., monolithic, layered, modular, micro-kernel, unikernel)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'sys', 'nombre': 'Llamada al sistema', 'alias': ['syscall', 'syscalls'], 'base': ['so'], 'ayuda': ['puntero'], 'debajo': ['so'], 'problema': '¿Cómo solicita un programa un servicio protegido?', 'mecanismo': 'En Linux una interfaz definida permite pasar de código de usuario al núcleo para pedir una operación y recibir un resultado.', 'prueba': '¿Toda función de biblioteca entra en el núcleo?', 'contraste': 'Una suma local o un cálculo de longitud pueden completarse en modo usuario.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Llamada%20al%20sistema'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Performance costs of context switches and associated cache flushes when performing process switches in Spectre-mitigated environments.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
