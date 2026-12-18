---
id: cs-ar-io
tipo: unidad
titulo: Interfaces y comunicación
orden: 4
procedencia: fuente
codigo: AR-IO
correspondencias:
- CS2023 AR-IO
relacionados:
- cs-git-fundamentals
- cs-git-interaction
- cs-os-devices
- cs-os-principles
- cs-pdc-communication
- cs-pdc-programs
estado: sin-empezar
titulo_original: Interfacing and Communication
---

# Interfaces y comunicación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-IO "Interfacing and Communication" · **Título original:** Interfacing and Communication

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Analyze an interrupt control diagram to comment on how interrupts are used to implement I/O control and data transfers. ^o01
2. Enumerate various types of buses in a computer system. ^o02
3. List the advantages of magnetic disks and contrast them with those of solid-state disks. ^o03

## Temas

- I/O fundamentals · *CS Core* ^t01
- Interrupt structures: vectored and prioritized, interrupt acknowledgment · *CS Core* ^t02
- I/O devices (e.g., mouse, keyboard, display, camera, sensors, actuators) · *CS Core* ^t03
- External storage, physical organization, and drives · *CS Core* ^t04
- Buses fundamentals · *CS Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[GIT-Fundamentals - Conceptos fundamentales]]
- [[GIT-Interaction - Interacción]]
- [[OS-Devices - Gestión de dispositivos]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[PDC-Communication - Comunicación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]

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

[[Seminarios por área]] · [[AR-Memory - Jerarquía de memoria]] · [[AR-Organization - Organización funcional]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Qué limita la corriente en una trayectoria cerrada?

Descompón una transferencia en datos y señales de control. ¿Qué dato debe mantenerse estable mientras espera el receptor?

**Si te atascas** · [[Atlas por capas#Circuito eléctrico|Circuito eléctrico]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-io --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-IO.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué trabajo ahorra DMA al transferir un bloque de disco?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El controlador mueve el bloque sin una instrucción de CPU por palabra. El procesador aún configura y gestiona la finalización.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-io --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Interfaces y comunicación](https://es.wikipedia.org/wiki/Special:Search?search=Interfaces%20y%20comunicaci%C3%B3n) · Interfacing and Communication · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «I/O fundamentals» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'circuito', 'nombre': 'Circuito eléctrico', 'alias': ['ley de Ohm', 'voltaje'], 'base': ['carga', 'energia'], 'ayuda': ['algebra'], 'debajo': ['carga', 'energia'], 'problema': '¿Qué limita la corriente en una trayectoria cerrada?', 'mecanismo': 'En una resistencia ideal la caída de tensión es proporcional a la corriente. El voltio expresa energía por unidad de carga.', 'prueba': '¿Qué intensidad predice una resistencia de 2 Ω con 4 V?', 'contraste': '2 A en el modelo óhmico. No supone que todos los dispositivos sean lineales.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Circuito%20el%C3%A9ctrico'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Buses fundamentals». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
