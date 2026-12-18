---
id: cs-pdc-algorithms
tipo: unidad
titulo: Algoritmos paralelos y distribuidos
orden: 5
procedencia: fuente
codigo: PDC-Algorithms
correspondencias:
- CS2023 PDC-Algorithms
relacionados:
- cs-al-strategies
- cs-fpl-parallel
estado: sin-empezar
titulo_original: Algorithms
---

# Algoritmos paralelos y distribuidos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Computación paralela y distribuida]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área PDC (Parallel and Distributed Computing), unidad PDC-Algorithms "Algorithms" · **Título original:** Algorithms

## Temas

- Expressing and implementing algorithms in given languages and frameworks, to initiate activities (for example threads), use shared memory constructs, and channel, socket, and/or remote procedure call · *CS Core* ^t01
- Survey of common application domains across multicore, reactive, data parallel, cluster, cloud, open distributed systems, and frameworks (with reference to the following table). · *CS Core* ^t02
- One of more of the following algorithmic domains. · *KA Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Strategies - Estrategias algorítmicas]]
- [[FPL-Parallel - Programación paralela y distribuida]]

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

[[Seminarios por área]] · [[PDC-Evaluation - Evaluación]]

**Entrada** · [[Sistemas operativos]]

### Prueba sin apuntes

¿Cuántas rondas requiere sumar 16 números por parejas en un árbol equilibrado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cuatro rondas paralelas, con 8, 4, 2 y 1 sumas. El trabajo total sigue siendo 15 sumas.

Practica en la terminal con `python3 estudio.py examen --tema cs-pdc-algorithms --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Algoritmos paralelos y distribuidos](https://es.wikipedia.org/wiki/Special:Search?search=Algoritmos%20paralelos%20y%20distribuidos) · Algorithms · [[Def · Exclusión mutua|Exclusión mutua]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Expressing and implementing algorithms in given languages and frameworks, to initiate activities (for example threads), use shared memory constructs, and channel, socket, and/or remote procedure call» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Exclusión mutua
> Una sección crítica puede impedir intercalaciones que rompen un invariante.
>
> Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.
>
> **Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.
>
> **Lectura de contraste** · OSTEP, cap. 28. **Práctica relacionada** · [[10 · Concurrencia y tareas]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «One of more of the following algorithmic domains.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DC](https://arxiv.org/list/cs.DC/recent) · [consensus protocols](https://arxiv.org/search/?query=consensus+protocols&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
