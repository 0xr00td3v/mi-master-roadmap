---
id: cs-os-devices
tipo: unidad
titulo: Gestión de dispositivos
orden: 8
procedencia: fuente
codigo: OS-Devices
correspondencias:
- CS2023 OS-Devices
relacionados:
- cs-ar-io
- cs-sep-history
estado: sin-empezar
titulo_original: Device management
---

# Gestión de dispositivos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Devices "Device management" · **Título original:** Device management

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain architecture level device control implementation and link relevant operating system mechanisms and policy (e.g., buffering strategies, direct memory access). ^o01
2. Explain OS device management layers and the architecture (e.g., device controller, device driver, device abstraction). ^o02
3. Explain the relationship between the physical hardware and the virtual devices maintained by the operating system. ^o03
4. Explain I/O data buffering and describe strategies for implementing it. ^o04
5. Describe the advantages and disadvantages of direct memory access and discuss the circumstances in which its use is warranted. ^o05
6. Describe the complexity and best practices for the creation of device drivers. ^o06

## Temas

- Buffering strategies · *KA Core* ^t01
- Direct Memory Access (DMA) and polled I/O, Memory-mapped I/O Example concept: DMA communication protocols (e.g., ring buffers etc.) · *KA Core* ^t02
- Historical and contextual - Persistent storage device management (e.g., magnetic, Solid State Device (SSD)) · *KA Core* ^t03
- Device interface abstractions, hardware abstraction layer · *Non-core* ^t04
- Device driver purpose, abstraction, implementation, and testing challenges · *Non-core* ^t05
- High-level fault tolerance in device communication · *Non-core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-IO - Interfaces y comunicación]]
- [[SEP-History - Historia de la computación (CS2023)]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 36: [I/O Devices](https://pages.cs.wisc.edu/~remzi/OSTEP/file-devices.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 37: [Hard Disk Drives](https://pages.cs.wisc.edu/~remzi/OSTEP/file-disks.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 38: [Redundant Disk Arrays (RAID)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-raid.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Memory - Gestión de memoria]] · [[OS-Files - Sistemas de archivos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo solicita un programa un servicio protegido?

Compara espera activa e interrupciones para un dispositivo lento. ¿Qué trabajo hace la CPU entre dos eventos?

**Si te atascas** · [[Atlas por capas#Llamada al sistema|Llamada al sistema]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-devices --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Devices.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuándo puede convenir una interrupción frente a consultar repetidamente un dispositivo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Con sucesos infrecuentes ahorra consultas vacías. A tasas altas debe medirse el coste de manejar cada interrupción.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-devices --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión de dispositivos](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20de%20dispositivos) · Device management · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Buffering strategies» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «High-level fault tolerance in device communication». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
