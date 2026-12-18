---
id: cs-pdc-evaluation
tipo: unidad
titulo: Evaluación
orden: 4
procedencia: fuente
codigo: PDC-Evaluation
correspondencias:
- CS2023 PDC-Evaluation
relacionados:
- cs-fpl-parallel
- cs-sec-foundations
- cs-sep-sustainability
- cs-sf-evaluation
- cs-sf-performance
estado: sin-empezar
titulo_original: Evaluation
---

# Evaluación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Computación paralela y distribuida]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área PDC (Parallel and Distributed Computing), unidad PDC-Evaluation "Evaluation" · **Título original:** Evaluation

## Temas

- Safety and liveness requirements in terms of temporal logic constructs to express always and eventually · *CS Core* ^t01
- Identifying, testing for, and repairing violations, including common forms of errors such as failure to ensure necessary ordering (race errors), atomicity (including check-then-act errors), and termination (livelock) · *CS Core* ^t02
- Performance requirements metrics for throughput, responsiveness, latency, availability, energy consumption, scalability, resource usage, communication costs, waiting and rate control, fairness · *CS Core* ^t03
- Performance impact of design and implementation choices, including granularity, overhead, consensus costs, and energy consumption · *CS Core* ^t04
- Estimating scalability limitations, for example using Amdahl s Law or Universal Scalability Law · *CS Core* ^t05
- One or more of the following methods and tools · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Parallel - Programación paralela y distribuida]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Sustainability - Sostenibilidad]]
- [[SF-Evaluation - Evaluación del rendimiento]]
- [[SF-Performance - Rendimiento del sistema]]

## Fuentes para investigar

- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[dean-ghemawat-2008|MapReduce: simplified data processing on large clusters]] · acceso: restringido
- [[lamport-1978|Time, clocks, and the ordering of events in a distributed system]] · acceso: restringido
- [[lamport-1998|The part-time parliament]] · acceso: restringido
- [[raft-2014|Raft Consensus Algorithm]] · acceso: abierto
- [[van-steen-ds|DISTRIBUTED-SYSTEMS.NET - Maarten van Steen]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[PDC-Coordination - Coordinación]] · [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]

**Entrada** · [[Sistemas operativos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué significa afirmar que un evento sucedió antes que otro cuando los observadores carecen de un reloj compartido fiable? [[lamport-1978|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Calcula la mejora máxima si una cuarta parte del tiempo es inseparable. Distingue aumentar recursos de reducir trabajo.

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-pdc-evaluation --niveles 1`.

**Para estudiar un tema concreto** · Escribe qué eventos deben preceder a otros. Construye dos órdenes compatibles y compara el resultado. Declara qué garantía exige coordinación adicional. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "PDC-Evaluation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una tarea tarda 80 s en serie y 25 s con cuatro trabajadores. Calcula aceleración y eficiencia.

> [!tip]- Contrasta tu respuesta después de intentarlo
> La aceleración es 80/25=3,2 y la eficiencia 3,2/4=80 %.

Practica en la terminal con `python3 estudio.py examen --tema cs-pdc-evaluation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Evaluación](https://es.wikipedia.org/wiki/Special:Search?search=Evaluaci%C3%B3n) · Evaluation · [[Def · Exclusión mutua|Exclusión mutua]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Safety and liveness requirements in terms of temporal logic constructs to express always and eventually» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Exclusión mutua
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.
>
> **Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.
>
> **Lectura de contraste** · OSTEP, cap. 28. **Práctica relacionada** · [[10 · Concurrencia y tareas]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «One or more of the following methods and tools». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DC](https://arxiv.org/list/cs.DC/recent) · [consensus protocols](https://arxiv.org/search/?query=consensus+protocols&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
