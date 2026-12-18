---
id: cs-sf-performance
tipo: unidad
titulo: Rendimiento del sistema
orden: 4
procedencia: fuente
codigo: SF-Performance
correspondencias:
- CS2023 SF-Performance
relacionados:
- cs-ar-memory
- cs-ar-organization
- cs-dm-internals
- cs-os-memory
- cs-os-virtualization
estado: sin-empezar
titulo_original: System Performance
---

# Rendimiento del sistema

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Performance "System Performance" · **Título original:** System Performance

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the breakdown of the latency of computer systems in terms of memory, disk, and network. ^o01
2. Explain the importance of locality in determining system performance. ^o02
3. Calculate average memory access time and describe the tradeoffs in memory hierarchy performance in terms of capacity, miss/hit rate, and access time. ^o03
4. Explain why it is important to isolate and protect the execution of individual programs and environments that share common underlying resources. ^o04
5. Describe how the concept of indirection can create the illusion of a dedicated machine and its resources even when physically shared among multiple programs and environments. ^o05
6. Evaluate the performance of two application instances running on separate virtual machines and determine the effect of performance isolation. ^o06

## Temas

- Latencies in computer systems · *CS Core* ^t01
- Caches and the effects of spatial and temporal locality on performance in processors and systems · *CS Core* ^t02
- Caches and cache coherency in databases, operating systems, distributed systems, and computer architecture · *CS Core* ^t03
- Introduction to the processor memory hierarchy · *CS Core* ^t04
- The formula for average memory access time · *KA Core* ^t05
- Rationale of virtualization and isolation: protection and predictable performance · *KA Core* ^t06
- Levels of indirection, illustrated by virtual memory for managing physical memory resources · *KA Core* ^t07
- Methods for implementing virtual memory and virtual machines · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Memory - Jerarquía de memoria]]
- [[AR-Organization - Organización funcional]]
- [[DM-Internals - Funcionamiento interno del SGBD]]
- [[OS-Memory - Gestión de memoria]]
- [[OS-Virtualization - Virtualización]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Resource - Gestión de recursos]] · [[SF-Evaluation - Evaluación del rendimiento]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Separa servicio y espera en una cola. ¿Por qué una operación más rápida podría coincidir con mayor latencia total?

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-performance --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Performance.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos etapas en serie tardan 2 y 5 ms. ¿Qué tasa alcanza una tubería ideal tras llenarse?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La etapa lenta limita a un resultado cada 5 ms, unos 200 por segundo. La latencia inicial sigue siendo 7 ms.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-performance --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Rendimiento del sistema](https://es.wikipedia.org/wiki/Special:Search?search=Rendimiento%20del%20sistema) · System Performance · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Latencies in computer systems» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Methods for implementing virtual memory and virtual machines». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
