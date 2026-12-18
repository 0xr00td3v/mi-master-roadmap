---
id: cs-ai-agents
tipo: unidad
titulo: Agentes y sistemas cognitivos
orden: 8
procedencia: fuente
codigo: AI-Agents
correspondencias:
- CS2023 AI-Agents
relacionados:
- cs-hci-accessibility
- cs-hci-user
estado: sin-empezar
titulo_original: Agents and Cognitive Systems
---

# Agentes y sistemas cognitivos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Agents "Agents and Cognitive Systems" · **Título original:** Agents and Cognitive Systems

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Characterize and contrast the standard agent architectures. ^o01
2. Describe the applications of agent theory to domains such as software agents, personal assistants, and believable agents, and discuss associated ethical implications. ^o02
3. Describe the primary paradigms used by learning agents. ^o03
4. Demonstrate using appropriate examples how multi-agent systems support agent interaction. ^o04
5. Construct an intelligent agent using a well-established cognitive architecture (ACT-R, SOAR) for solving a specific problem. ^o05

## Temas

- Agent architectures (e.g., reactive, layered, cognitive) · *Non-core* ^t01
- Agent theory (including mathematical formalisms) · *Non-core* ^t02
- Rationality, Game Theory · *Non-core* ^t03
- Software agents, personal assistants, and information access · *Non-core* ^t04
- Learning agents · *Non-core* ^t05
- Cognitive systems · *Non-core* ^t06
- Multi-agent systems · *Non-core* ^t07
- Human-agent interaction · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[HCI-User - Comprender al usuario]]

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

[[Seminarios por área]] · [[AI-Planning - Planificación]] · [[AI-NLP - Procesamiento del lenguaje natural]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Construye dos entornos que produzcan la misma observación actual y exijan acciones distintas. ¿Qué historia ayudaría?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-agents --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Agents.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué un agente con sensores parciales mantiene un estado interno?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Dos situaciones distintas pueden producir la misma observación. El historial ayuda a distinguirlas.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-agents --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Agentes y sistemas cognitivos](https://es.wikipedia.org/wiki/Special:Search?search=Agentes%20y%20sistemas%20cognitivos) · Agents and Cognitive Systems · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Agent architectures (e.g., reactive, layered, cognitive)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Human-agent interaction». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
