---
id: cs-ar-heterogeneity
tipo: unidad
titulo: Arquitecturas heterogéneas
orden: 6
procedencia: fuente
codigo: AR-Heterogeneity
correspondencias:
- CS2023 AR-Heterogeneity
relacionados:
- cs-git-shading
- cs-hci-accountability
- cs-nc-applications
- cs-os-process
- cs-pdc-communication
- cs-pdc-programs
- cs-spd-embedded
- cs-spd-game
estado: sin-empezar
titulo_original: Heterogeneous Architectures
---

# Arquitecturas heterogéneas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Heterogeneity "Heterogeneous Architectures" · **Título original:** Heterogeneous Architectures

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Analyze a system diagram with alternative parallel architectures, e.g., SIMD and MIMD, and identify the key differences. ^o01
2. Discuss what memory-management issues are found in multiprocessors that are not present in uniprocessors and how these issues might be resolved. ^o02
3. Indicate the differences between memory backplane, processor memory interconnect, and remote memory via networks, their implications for access latency, and their impact on program performance. ^o03
4. Discuss how you would determine when to use a domain-specific accelerator instead of a general-purpose CPU. ^o04
5. Enumerate key differences in architectural design principles between a vector and scalar-based processing unit. ^o05
6. List the advantages and disadvantages of a PIM architecture. ^o06

## Temas

- SIMD and MIMD architectures (e.g., General-Purpose GPUs, TPUs, and NPUs) · *KA Core* ^t01
- Heterogeneous memory systems · *KA Core* ^t02
- Domain-Specific Architectures (DSAs) · *KA Core* ^t03
- Packaging and integration solutions such as 3DIC and chiplets · *KA Core* ^t04
- Machine learning in architecture design · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[GIT-Shading - Sombreado y renderizado avanzado]]
- [[HCI-Accountability - Responsabilidad en el diseño]]
- [[NC-Applications - Aplicaciones en red]]
- [[OS-Process - Modelo de procesos]]
- [[PDC-Communication - Comunicación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SPD-Embedded - Plataformas embebidas]]
- [[SPD-Game - Plataformas de videojuegos]]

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

[[Seminarios por área]] · [[AR-Organization - Organización funcional]] · [[AR-Security - Arquitecturas de procesador seguras]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo coordinar operaciones que se solapan?

Incluye el traslado de datos en el coste de usar un acelerador. Construye un caso donde el cálculo sea más veloz y el total más lento.

**Si te atascas** · [[Atlas por capas#Concurrencia|Concurrencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-heterogeneity --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Heterogeneity.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

La CPU tarda 10 ms. La GPU calcula en 2 ms pero transferir cuesta 9 ms. ¿Conviene una sola operación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El tiempo total sin solapamiento es 11 ms. Reutilizar datos en varios cálculos podría cambiar el balance.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-heterogeneity --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Arquitecturas heterogéneas](https://es.wikipedia.org/wiki/Special:Search?search=Arquitecturas%20heterog%C3%A9neas) · Heterogeneous Architectures · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «SIMD and MIMD architectures (e.g., General-Purpose GPUs, TPUs, and NPUs)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'paralelo', 'nombre': 'Concurrencia', 'alias': ['hilo', 'mutex', 'exclusión mutua', 'paralelismo'], 'base': ['estado'], 'ayuda': ['so'], 'debajo': ['so', 'estado'], 'problema': '¿Cómo coordinar operaciones que se solapan?', 'mecanismo': 'Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.', 'prueba': '¿Dos incrementos de una misma variable siempre suman dos?', 'contraste': 'Dos lecturas del mismo valor seguidas de escrituras pueden perder una actualización en un modelo de pasos separados.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Concurrencia'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Machine learning in architecture design». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
