---
id: cs-pdc-programs
tipo: unidad
titulo: Programas paralelos y distribuidos
orden: 1
procedencia: fuente
codigo: PDC-Programs
correspondencias:
- CS2023 PDC-Programs
relacionados:
- cs-ar-heterogeneity
- cs-ar-io
- cs-ar-organization
- cs-nc-applications
- cs-os-scheduling
- cs-pdc-algorithms
- cs-pdc-communication
- cs-pdc-coordination
- cs-pdc-evaluation
- cs-sf-reliability
- cs-spd-common
estado: sin-empezar
titulo_original: Programs
---

# Programas paralelos y distribuidos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Computación paralela y distribuida]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área PDC (Parallel and Distributed Computing), unidad PDC-Programs "Programs" · **Título original:** Programs

## Temas

- Parallelism · *CS Core* ^t01
- Distribution · *CS Core* ^t02
- Starting activities · *CS Core* ^t03
- Execution Properties · *CS Core* ^t04
- One or more of the following mappings and mechanisms across layered systems · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Heterogeneity - Arquitecturas heterogéneas]]
- [[AR-IO - Interfaces y comunicación]]
- [[AR-Organization - Organización funcional]]
- [[NC-Applications - Aplicaciones en red]]
- [[OS-Scheduling - Planificación]]
- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]
- [[PDC-Communication - Comunicación]]
- [[PDC-Coordination - Coordinación]]
- [[PDC-Evaluation - Evaluación]]
- [[SF-Reliability - Fiabilidad del sistema]]
- [[SPD-Common - Aspectos comunes de las plataformas]]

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

[[Seminarios por área]] · [[PDC-Communication - Comunicación]]

**Entrada** · [[Sistemas operativos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué significa afirmar que un evento sucedió antes que otro cuando los observadores carecen de un reloj compartido fiable? [[lamport-1978|Lectura de contexto]]

**Idea de base** · ¿Cómo coordinar operaciones que se solapan?

Dibuja qué tareas comparten memoria y cuáles intercambian mensajes. ¿Qué cambia si una deja de responder?

**Si te atascas** · [[Atlas por capas#Concurrencia|Concurrencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-pdc-programs --niveles 1`.

**Para estudiar un tema concreto** · Escribe qué eventos deben preceder a otros. Construye dos órdenes compatibles y compara el resultado. Declara qué garantía exige coordinación adicional. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "PDC-Programs.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué dependencia impide calcular en paralelo todos los elementos de a[i]=a[i−1]+1 de forma directa?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cada iteración lee el resultado de la previa. Reformular mediante el valor inicial puede eliminar la dependencia.

Practica en la terminal con `python3 estudio.py examen --tema cs-pdc-programs --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programas paralelos y distribuidos](https://es.wikipedia.org/wiki/Special:Search?search=Programas%20paralelos%20y%20distribuidos) · Programs · [[Def · Exclusión mutua|Exclusión mutua]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Parallelism» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Exclusión mutua
> {'id': 'paralelo', 'nombre': 'Concurrencia', 'alias': ['hilo', 'mutex', 'exclusión mutua', 'paralelismo'], 'base': ['estado'], 'ayuda': ['so'], 'debajo': ['so', 'estado'], 'problema': '¿Cómo coordinar operaciones que se solapan?', 'mecanismo': 'Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.', 'prueba': '¿Dos incrementos de una misma variable siempre suman dos?', 'contraste': 'Dos lecturas del mismo valor seguidas de escrituras pueden perder una actualización en un modelo de pasos separados.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Concurrencia'}
>
> Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.
>
> **Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.
>
> **Lectura de contraste** · OSTEP, cap. 28. **Práctica relacionada** · [[10 · Concurrencia y tareas]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «One or more of the following mappings and mechanisms across layered systems». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DC](https://arxiv.org/list/cs.DC/recent) · [consensus protocols](https://arxiv.org/search/?query=consensus+protocols&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
