---
id: cs-ai-planning
tipo: unidad
titulo: Planificación
orden: 7
procedencia: fuente
codigo: AI-Planning
correspondencias:
- CS2023 AI-Planning
relacionados: []
estado: sin-empezar
titulo_original: Planning
---

# Planificación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Planning "Planning" · **Título original:** Planning

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Construct the state representation, goal, and operators for a given planning problem. ^o01
2. Encode a planning problem in PDDL and use a planner to solve it. ^o02
3. Given a set of operators, initial state, and goal state, draw the partial-order planning graph and include ordering constraints to resolve all conflicts. ^o03
4. Construct the complete planning graph for GraphPlan to solve a given problem. ^o04

## Temas

- Review of propositional and first-order logic · *Non-core* ^t01
- Planning operators and state representations · *Non-core* ^t02
- Total order planning · *Non-core* ^t03
- Partial-order planning · *Non-core* ^t04
- Plan graphs and GraphPlan · *Non-core* ^t05
- Hierarchical planning · *Non-core* ^t06
- Planning languages and representations · *Non-core* ^t07
- Multi-agent planning · *Non-core* ^t08
- MDP-based planning · *Non-core* ^t09
- Interconnecting planning, execution, and dynamic replanning · *Non-core* ^t10

## Fuentes para investigar

- [[aima4|Artificial Intelligence: A Modern Approach]] · acceso: restringido
- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[d2l|Dive into Deep Learning]] · acceso: abierto
- [[goodfellow-dl|Deep Learning]] · acceso: abierto
- [[turing-1950|I.—COMPUTING MACHINERY AND INTELLIGENCE]] · acceso: restringido
- [[vaswani-2017|Attention Is All You Need]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AI-ML - Aprendizaje automático]] · [[AI-Agents - Agentes y sistemas cognitivos]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Define acciones como precondiciones y efectos. Invierte dos pasos y encuentra la condición que deja de cumplirse.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-planning --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Planning.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una puerta requiere llave y la llave está en otra sala. ¿Qué condición debe resolver primero el plan?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Debe alcanzar la llave, recogerla y llegar a la puerta antes de desbloquear. Verifica los efectos de cada acción.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-planning --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Planificación](https://es.wikipedia.org/wiki/Special:Search?search=Planificaci%C3%B3n) · Planning · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Review of propositional and first-order logic» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Interconnecting planning, execution, and dynamic replanning». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
