---
id: cs-pdc-coordination
tipo: unidad
titulo: Coordinación
orden: 3
procedencia: fuente
codigo: PDC-Coordination
correspondencias:
- CS2023 PDC-Coordination
relacionados: []
estado: sin-empezar
titulo_original: Coordination
---

# Coordinación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Computación paralela y distribuida]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área PDC (Parallel and Distributed Computing), unidad PDC-Coordination "Coordination" · **Título original:** Coordination

## Temas

- Dependencies · *CS Core* ^t01
- Control constructs and design patterns · *CS Core* ^t02
- Atomicity · *CS Core* ^t03
- One or more of the following properties and extensions · *KA Core* ^t04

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

[[Seminarios por área]] · [[PDC-Communication - Comunicación]] · [[PDC-Evaluation - Evaluación]]

**Entrada** · [[Sistemas operativos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué significa afirmar que un evento sucedió antes que otro cuando los observadores carecen de un reloj compartido fiable? [[lamport-1978|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Construye dos órdenes locales de eventos y únelos por un mensaje. ¿Qué eventos siguen sin un orden causal?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-pdc-coordination --niveles 1`.

**Para estudiar un tema concreto** · Escribe qué eventos deben preceder a otros. Construye dos órdenes compatibles y compara el resultado. Declara qué garantía exige coordinación adicional. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "PDC-Coordination.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una barrera necesita conocer a los participantes de una fase?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Solo se libera cuando llegan todos los esperados. Si uno abandona sin avisar, los demás podrían esperar indefinidamente.

Practica en la terminal con `python3 estudio.py examen --tema cs-pdc-coordination --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Coordinación](https://es.wikipedia.org/wiki/Special:Search?search=Coordinaci%C3%B3n) · Coordination · [[Def · Exclusión mutua|Exclusión mutua]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Dependencies» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Exclusión mutua
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.
>
> **Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.
>
> **Lectura de contraste** · OSTEP, cap. 28. **Práctica relacionada** · [[10 · Concurrencia y tareas]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «One or more of the following properties and extensions». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DC](https://arxiv.org/list/cs.DC/recent) · [consensus protocols](https://arxiv.org/search/?query=consensus+protocols&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
