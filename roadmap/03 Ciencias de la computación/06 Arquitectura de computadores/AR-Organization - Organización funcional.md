---
id: cs-ar-organization
tipo: unidad
titulo: Organización funcional
orden: 5
procedencia: fuente
codigo: AR-Organization
correspondencias:
- CS2023 AR-Organization
relacionados:
- cs-pdc-programs
- cs-sf-overview
estado: sin-empezar
titulo_original: Functional Organization
---

# Organización funcional

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Organization "Functional Organization" · **Título original:** Functional Organization

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compare alternative implementation of datapaths in modern computer architectures. ^o01
2. Produce a set of control signals for adding two integers using hardwired and microprogrammed implementations. ^o02
3. Discuss instruction-level parallelism using pipelining and significant hazards that may occur. ^o03
4. Design a complete processor, including datapath and control. ^o04
5. Compute the average cycles per instruction for a given processor and memory system implementation. ^o05

## Temas

- Implementation of simple datapaths, including instruction pipelining, hazard detection, and resolution (e.g., stalls, forwarding) · *KA Core* ^t01
- Control unit · *KA Core* ^t02
- Instruction pipelining · *KA Core* ^t03
- Introduction to instruction-level parallelism (ILP) · *KA Core* ^t04

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SF-Overview - Panorama de los sistemas informáticos]]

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

[[Seminarios por área]] · [[AR-IO - Interfaces y comunicación]] · [[AR-Heterogeneity - Arquitecturas heterogéneas]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo hace una máquina varios cálculos sin recablearse?

Sigue una instrucción desde lectura hasta escritura. Localiza qué depende de la instrucción anterior.

**Si te atascas** · [[Atlas por capas#Procesador|Procesador]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-organization --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Organization.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una instrucción necesita el resultado de la anterior. ¿Qué problema surge en una tubería?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Una dependencia de lectura tras escritura puede exigir reenvío del resultado o esperar ciclos hasta que esté listo.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-organization --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Organización funcional](https://es.wikipedia.org/wiki/Special:Search?search=Organizaci%C3%B3n%20funcional) · Functional Organization · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Implementation of simple datapaths, including instruction pipelining, hazard detection, and resolution (e.g., stalls, forwarding)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'cpu', 'nombre': 'Procesador', 'alias': ['CPU', 'arquitectura de computadores', 'ensamblador'], 'base': ['estado', 'bit'], 'ayuda': ['algoritmo'], 'debajo': ['registro', 'puerta'], 'problema': '¿Cómo hace una máquina varios cálculos sin recablearse?', 'mecanismo': 'En un modelo sencillo obtiene una instrucción, la interpreta y modifica registros o memoria según su arquitectura.', 'prueba': '¿Una suma del lenguaje equivale siempre a una instrucción?', 'contraste': 'El compilador puede plegarla, eliminarla o traducirla en varias operaciones.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Procesador'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Introduction to instruction-level parallelism (ILP)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
