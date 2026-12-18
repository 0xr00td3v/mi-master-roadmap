---
id: cs-ar-memory
tipo: unidad
titulo: Jerarquía de memoria
orden: 3
procedencia: fuente
codigo: AR-Memory
correspondencias:
- CS2023 AR-Memory
relacionados:
- cs-os-faults
- cs-os-memory
- cs-os-scheduling
- cs-sf-performance
- cs-sf-reliability
estado: sin-empezar
titulo_original: Memory Hierarchy
---

# Jerarquía de memoria

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Memory "Memory Hierarchy" · **Título original:** Memory Hierarchy

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Using a memory system diagram, identify the main types of memory technology (e.g., SRAM, DRAM) and their relative cost and performance. ^o01
2. Measure the effect of memory latency on running time. ^o02
3. Enumerate the functions of a system with virtual memory management. ^o03
4. Compute average memory access time under various cache and memory configurations and mixes of instruction and data references. ^o04

## Temas

- Memory hierarchy: the importance of temporal and spatial locality · *CS Core* ^t01
- Main memory organization and operations · *CS Core* ^t02
- Persistent memory (e.g., SSD, standard disks) · *CS Core* ^t03
- Latency, cycle time, bandwidth, and interleaving · *CS Core* ^t04
- Cache memories · *CS Core* ^t05
- Multiprocessor cache coherence · *CS Core* ^t06
- Virtual memory (hardware support) · *CS Core* ^t07
- Fault handling and reliability · *CS Core* ^t08
- Reliability · *CS Core* ^t09
- Processing In-Memory (PIM) · *KA Core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[OS-Faults - Tolerancia a fallos]]
- [[OS-Memory - Gestión de memoria]]
- [[OS-Scheduling - Planificación]]
- [[SF-Performance - Rendimiento del sistema]]
- [[SF-Reliability - Fiabilidad del sistema]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[patterson-hennessy-riscv|Computer Organization and Design RISC-V Edition: The Hardware Software Interface]] · acceso: restringido
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AR-Assembly - Organización de la máquina a nivel de ensamblador]] · [[AR-IO - Interfaces y comunicación]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo reducir esperas por accesos repetidos?

Dibuja una secuencia de ocho accesos con líneas de cuatro bytes. Varía alineación y cuenta bloques antes de predecir fallos.

**Si te atascas** · [[Atlas por capas#Caché|Caché]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-memory --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Memory.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una caché tiene 4 líneas directas. ¿Qué ocurre al alternar bloques 0 y 4 desde vacío?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Ambos índices son cero al tomar módulo 4. Cada referencia expulsa al otro bloque, por lo que todas fallan.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-memory --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Jerarquía de memoria](https://es.wikipedia.org/wiki/Special:Search?search=Jerarqu%C3%ADa%20de%20memoria) · Memory Hierarchy · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Memory hierarchy: the importance of temporal and spatial locality» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'cache', 'nombre': 'Caché', 'alias': ['cache memory', 'localidad espacial'], 'base': ['memoria'], 'ayuda': ['prob'], 'debajo': ['memoria'], 'problema': '¿Cómo reducir esperas por accesos repetidos?', 'mecanismo': 'Retén copias por bloques y comprueba si el solicitado está presente. Identifica en qué nivel haces la medida.', 'prueba': '¿Repetir una lectura garantiza un acierto?', 'contraste': 'El bloque puede haber sido expulsado o invalidado.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Cach%C3%A9'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Processing In-Memory (PIM)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
