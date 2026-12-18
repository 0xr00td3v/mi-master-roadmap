---
id: cs-sf-foundations
tipo: unidad
titulo: Conceptos básicos de sistemas
orden: 2
procedencia: fuente
codigo: SF-Foundations
correspondencias:
- CS2023 SF-Foundations
relacionados:
- cs-al-models
- cs-ar-logic
- cs-nc-fundamentals
- cs-os-concurrency
- cs-pdc-programs
estado: sin-empezar
titulo_original: Basic Concepts
---

# Conceptos básicos de sistemas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Foundations "Basic Concepts" · **Título original:** Basic Concepts

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the differences between digital and analog systems, and between discrete and continuous systems. Can give real-world examples of these systems. ^o01
2. Describe computations as a system characterized by a known set of configurations with transitions from one unique configuration (state) to another (state). ^o02
3. Describe the distinction between systems whose output is only a function of their input (stateless) and those with memory/history (stateful). ^o03
4. Develop state machine descriptions for simple problem statement solutions (e.g., traffic light sequencing, pattern recognizers). ^o04
5. Describe a computer as a state machine that interprets machine instructions. ^o05
6. Explain how a program or network protocol can also be expressed as a state machine and that alternative representations for the same computation can exist. ^o06
7. Derive the time-series behavior of a state machine from its state machine representation (e.g., TCP connection management state machine). ^o07
8. Write a simple sequential problem and a simple parallel version of the same program. ^o08
9. Evaluate the performance of simple sequential and parallel versions of a program with different problem sizes and be able to describe the speed-ups achieved. ^o09
10. Describe on an execution timeline how parallelism events and operations can take place simultaneously (i.e., at the same time). Explain how work can be performed in less elapsed time if this can be exploited. ^o10

## Temas

- Digital vs Analog/Discrete vs Continuous Systems · *CS Core* ^t01
- Simple logic gates, logical expressions, Boolean logic simplification · *CS Core* ^t02
- Clocks, State, Sequencing · *CS Core* ^t03
- State and state transition (e.g., starting state, final state, life cycle of states) · *CS Core* ^t04
- Finite state machines (e.g., NFA, DFA) · *CS Core* ^t05
- Combinational Logic, Sequential Logic, Registers, Memories · *CS Core* ^t06
- Computers and Network Protocols as examples of State Machines · *CS Core* ^t07
- Sequential vs parallel processing. · *CS Core* ^t08
- Application-level sequential processing: single thread · *CS Core* ^t09
- Simple application-level parallel processing: request level (web services/client-server/distributed), single thread per server, multiple threads with multiple servers, pipelining · *CS Core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[AR-Logic - Lógica digital y sistemas digitales]]
- [[NC-Fundamentals - Fundamentos de redes]]
- [[OS-Concurrency - Concurrencia]]
- [[PDC-Programs - Programas paralelos y distribuidos]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Overview - Panorama de los sistemas informáticos]] · [[SF-Resource - Gestión de recursos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Distingue estado visible y estado interno de una cola. Busca dos implementaciones indistinguibles desde su interfaz.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-foundations --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Foundations.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuál es la diferencia entre la interfaz de una pila y su representación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La interfaz define apilar y retirar en orden LIFO. Un array o una lista pueden implementar el mismo contrato.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-foundations --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Conceptos básicos de sistemas](https://es.wikipedia.org/wiki/Special:Search?search=Conceptos%20b%C3%A1sicos%20de%20sistemas) · Basic Concepts · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Digital vs Analog/Discrete vs Continuous Systems» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Simple application-level parallel processing: request level (web services/client-server/distributed), single thread per server, multiple threads with multiple servers, pipelining». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
