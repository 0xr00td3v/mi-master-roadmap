---
id: cs-sf-evaluation
tipo: unidad
titulo: Evaluación del rendimiento
orden: 5
procedencia: fuente
codigo: SF-Evaluation
correspondencias:
- CS2023 SF-Evaluation
relacionados:
- cs-al-complexity
- cs-ar-organization
- cs-os-memory
- cs-pdc-evaluation
estado: sin-empezar
titulo_original: Performance Evaluation
---

# Evaluación del rendimiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Evaluation "Performance Evaluation" · **Título original:** Performance Evaluation

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain how the components of system architecture contribute to improving its performance. ^o01
2. Explain the circumstances in which a given figure of a system performance metric is useful. ^o02
3. Explain the usage and inadequacies of benchmarks as a measure of system performance. ^o03
4. Describe Amdahl s law and discuss its limitations. ^o04
5. Apply limit studies or simple calculations to produce order-of-magnitude estimates for a given performance metric in a given context. ^o05
6. Apply software tools to profile and measure program performance. ^o06
7. Design and conduct a performance-oriented experiment of a common system (e.g., an OS and Spark). ^o07
8. Design a performance experiment on a layered system to determine the effect of a system parameter on system performance. ^o08

## Temas

- Performance figures of merit · *CS Core* ^t01
- Workloads and representative benchmarks, and methods of collecting and analyzing performance figures of merit · *CS Core* ^t02
- CPI (Cycles per Instruction) equation as a tool for understanding tradeoffs in the design of instruction sets, processor pipelines, and memory system organizations · *CS Core* ^t03
- Amdahl s Law: the part of the computation that cannot be sped up limits the effect of the parts that can · *CS Core* ^t04
- Order of magnitude analysis (Big O notation) · *CS Core* ^t05
- Analysis of slow and fast paths of a system · *CS Core* ^t06
- Events on their effect on performance (e.g., instruction stalls, cache misses, page faults) · *CS Core* ^t07
- Analytical tools to guide quantitative evaluation · *KA Core* ^t08
- Understanding layered systems, workloads, and platforms, their implications for performance, and the challenges they represent for evaluation · *KA Core* ^t09
- Microbenchmark pitfalls · *KA Core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Complexity - Complejidad]]
- [[AR-Organization - Organización funcional]]
- [[OS-Memory - Gestión de memoria]]
- [[PDC-Evaluation - Evaluación]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Performance - Rendimiento del sistema]] · [[SF-Reliability - Fiabilidad del sistema]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Fija una carga reproducible. Alterna el orden de las pruebas y explica qué efecto podría tener el calentamiento.

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-evaluation --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Evaluation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué medir la mediana y el percentil 99 de un servicio?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La mediana describe el centro y el percentil alto revela esperas largas que el centro puede ocultar.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-evaluation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Evaluación del rendimiento](https://es.wikipedia.org/wiki/Special:Search?search=Evaluaci%C3%B3n%20del%20rendimiento) · Performance Evaluation · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Performance figures of merit» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Microbenchmark pitfalls». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
