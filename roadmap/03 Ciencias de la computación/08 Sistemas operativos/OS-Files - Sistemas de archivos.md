---
id: cs-os-files
tipo: unidad
titulo: Sistemas de archivos
orden: 9
procedencia: fuente
codigo: OS-Files
correspondencias:
- CS2023 OS-Files
relacionados: []
estado: sin-empezar
titulo_original: File Systems API and Implementation
---

# Sistemas de archivos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Files "File Systems API and Implementation" · **Título original:** File Systems API and Implementation

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain the choices to be made in designing file systems. ^o01
2. Evaluate different approaches to file organization, recognizing the strengths and weaknesses of each. ^o02
3. Apply software constructs appropriately given knowledge of the file system implementation. ^o03

## Temas

- Concept of a file including data, metadata, operations, and access-mode · *KA Core* ^t01
- File system mounting · *KA Core* ^t02
- File access control · *KA Core* ^t03
- File sharing · *KA Core* ^t04
- Basic file allocation methods, including linked allocation table · *KA Core* ^t05
- File system structures comprising file allocation including various directory structures and methods for uniquely identifying files (e.g., name, identified or metadata storage location) · *KA Core* ^t06
- Allocation/deallocation/storage techniques (algorithms and data structure) impact on performance and flexibility (i.e., internal and external fragmentation and compaction) · *KA Core* ^t07
- Free space management such as using bit tables vs linking · *KA Core* ^t08
- Implementation of directories to segment and track file location · *KA Core* ^t09

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 39: [Files and Directories](https://pages.cs.wisc.edu/~remzi/OSTEP/file-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 40: [File System Implementation](https://pages.cs.wisc.edu/~remzi/OSTEP/file-implementation.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 41: [Fast File System (FFS)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ffs.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 42: [FSCK and Journaling](https://pages.cs.wisc.edu/~remzi/OSTEP/file-journaling.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 43: [Log-structured File System (LFS)](https://pages.cs.wisc.edu/~remzi/OSTEP/file-lfs.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 44: [Flash-based SSDs](https://pages.cs.wisc.edu/~remzi/OSTEP/file-ssd.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 45: [Data Integrity and Protection](https://pages.cs.wisc.edu/~remzi/OSTEP/file-integrity.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Devices - Gestión de dispositivos]] · [[OS-Virtualization - Virtualización]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo conservar una secuencia de datos identificable?

Dibuja el nombre, el objeto abierto y los bloques. ¿Qué cambia si se renombra un archivo abierto en Unix?

**Si te atascas** · [[Atlas por capas#Archivo|Archivo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-files --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Files.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En Unix se borra el último nombre de un archivo abierto. ¿Qué ocurre con el descriptor existente?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Puede seguir usándose. El espacio se libera cuando desaparecen las últimas referencias pertinentes.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-files --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sistemas de archivos](https://es.wikipedia.org/wiki/Special:Search?search=Sistemas%20de%20archivos) · File Systems API and Implementation · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Concept of a file including data, metadata, operations, and access-mode» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'archivo', 'nombre': 'Archivo', 'alias': ['sistema de archivos', 'disco'], 'base': ['byte'], 'ayuda': ['fd'], 'debajo': ['sys', 'almacenamiento'], 'problema': '¿Cómo conservar una secuencia de datos identificable?', 'mecanismo': 'Un sistema de archivos asocia nombres con objetos y organiza bloques. Una lectura puede satisfacerse en memoria.', 'prueba': '¿Cada lectura del programa es una lectura del disco?', 'contraste': 'La caché del sistema puede contener ya los bytes pedidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Archivo'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Implementation of directories to segment and track file location». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
