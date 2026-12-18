---
id: cs-ar-assembly
tipo: unidad
titulo: Organización de la máquina a nivel de ensamblador
orden: 2
procedencia: fuente
codigo: AR-Assembly
correspondencias:
- CS2023 AR-Assembly
relacionados:
- cs-fpl-translation
- cs-os-principles
- cs-os-process
- cs-os-scheduling
- cs-pdc-programs
estado: sin-empezar
titulo_original: Assembly Level Machine Organization
---

# Organización de la máquina a nivel de ensamblador

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Assembly "Assembly Level Machine Organization" · **Título original:** Assembly Level Machine Organization

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss how the classical von Neumann functional units are implemented in embedded systems, particularly on-chip and off-chip memory. ^o01
2. Describe how instructions are executed in a classical von Neumann machine, with extensions for threads, multiprocessor synchronization, and SIMD execution. ^o02
3. Assess an example diagram with instruction-level parallelism and hazards to describe how they are managed in typical processor pipelines. ^o03
4. Discuss how instructions are represented at the machine level and in the context of a symbolic assembler. ^o04
5. Map an example of high-level language patterns into assembly/machine language notations. ^o05
6. Contrast different instruction formats considering aspects such as addresses per instruction and variable-length vs fixed-length formats. ^o06
7. Analyze a subroutine diagram to comment on how subroutine calls are handled at the assembly level. ^o07
8. Describe basic concepts of interrupts and I/O operations. ^o08
9. Write a simple assembly language program for string/array processing and manipulation. ^o09

## Temas

- von Neumann machine architecture · *CS Core* ^t01
- Control unit: instruction fetch, decode, and execution · *CS Core* ^t02
- Introduction to SIMD vs MIMD and the Flynn taxonomy · *CS Core* ^t03
- Shared memory multiprocessors/multicore organization · *CS Core* ^t04
- Instruction set architecture (ISA) (e.g., x86, ARM and RISC-V) · *KA Core* ^t05
- Subroutine call and return mechanisms · *KA Core* ^t06
- I/O and interrupts · *KA Core* ^t07
- Heap, static, stack, and code segments · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Translation - Traducción y ejecución de lenguajes]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[OS-Process - Modelo de procesos]]
- [[OS-Scheduling - Planificación]]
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

[[Seminarios por área]] · [[AR-Representation - Representación de datos a nivel de máquina]] · [[AR-Memory - Jerarquía de memoria]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Dónde guardar un operando inmediato del cálculo?

Reconstruye una suma señalando registros de entrada, resultado y siguiente instrucción. Separa datos de control.

**Si te atascas** · [[Atlas por capas#Registro|Registro]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-assembly --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Assembly.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué guardar un registro antes de llamar a otra función?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Si la convención permite al llamado sobrescribirlo, el llamador debe preservar cualquier valor que necesite después.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-assembly --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Organización de la máquina a nivel de ensamblador](https://es.wikipedia.org/wiki/Special:Search?search=Organizaci%C3%B3n%20de%20la%20m%C3%A1quina%20a%20nivel%20de%20ensamblador) · Assembly Level Machine Organization · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «von Neumann machine architecture» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'registro', 'nombre': 'Registro', 'alias': ['registro de procesador'], 'base': ['estado', 'bit'], 'ayuda': [], 'debajo': ['puerta'], 'problema': '¿Dónde guardar un operando inmediato del cálculo?', 'mecanismo': 'Un registro de datos mantiene bits que una instrucción puede consultar o cambiar. El diseño físico puede usar biestables.', 'prueba': '¿Un registro de ocho bits distingue 300 estados a la vez?', 'contraste': 'Puede codificar 256 patrones, insuficientes para identificar 300 valores distintos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Registro'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Heap, static, stack, and code segments». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
