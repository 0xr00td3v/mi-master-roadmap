---
id: cs-ai-robotics
tipo: unidad
titulo: Robótica
orden: 10
procedencia: fuente
codigo: AI-Robotics
correspondencias:
- CS2023 AI-Robotics
relacionados:
- cs-hci-accessibility
- cs-hci-user
- cs-spd-robot
estado: sin-empezar
titulo_original: Robotics
---

# Robótica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Robotics "Robotics" · **Título original:** Robotics

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. List capabilities and limitations of today's state-of-the-art robot systems, including their sensors and the crucial sensor processing that informs those systems. ^o01
2. Integrate sensors, actuators, and software into a robot designed to undertake a specific task. ^o02
3. Program a robot to accomplish simple tasks using deliberative, reactive, and/or hybrid control architectures. ^o03
4. Implement fundamental motion planning algorithms within a robot configuration space. ^o04
5. Characterize the uncertainties associated with common robot sensors and actuators; articulate strategies for mitigating these uncertainties. ^o05
6. List the differences among robots' representations of their external environment, including their strengths and shortcomings. ^o06
7. Compare and contrast at least three strategies for robot navigation within known and/or unknown environments, including their strengths and shortcomings. ^o07
8. Describe at least one approach for coordinating the actions and sensing of several robots to accomplish a single task. ^o08
9. Compare and contrast a multi-robot coordination and a human-robot collaboration approach and attribute their differences to differences between the problem settings. ^o09
10. Analyze the societal, economic, and ethical issues of a real-world robotics application. ^o10

## Temas

- Overview: problems and progress · *Non-core* ^t01
- Sensors and effectors · *Non-core* ^t02
- Coordinate frames, translation, and rotation (2D and 3D) · *Non-core* ^t03
- Configuration space and environmental maps · *Non-core* ^t04
- Interpreting uncertain sensor data · *Non-core* ^t05
- Localization and mapping · *Non-core* ^t06
- Navigation and control · *Non-core* ^t07
- Forward and inverse kinematics · *Non-core* ^t08
- Motion path planning and trajectory optimization · *Non-core* ^t09
- Manipulation and grasping · *Non-core* ^t10
- Joint control and dynamics · *Non-core* ^t11
- Vision-based control · *Non-core* ^t12
- Multiple-robot coordination and collaboration · *Non-core* ^t13
- Human-robot interaction · *Non-core* ^t14
- Applications and Societal, Economic, and Ethical Issues · *Non-core* ^t15

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[HCI-User - Comprender al usuario]]
- [[SPD-Robot - Plataformas robóticas]]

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

[[Seminarios por área]] · [[AI-NLP - Procesamiento del lenguaje natural]] · [[AI-Vision - Percepción y visión por computador]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Compara posición estimada y medida. Distingue ruido de sesgo persistente cambiando la misma lectura en varias rondas.

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-robotics --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Robotics.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

El robot cree estar en x=2 y mide x=3 con ruido. ¿Por qué no sustituir siempre la estimación por 3?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Ambas estimaciones tienen incertidumbre. La actualización debe ponderar su fiabilidad relativa.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-robotics --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Robótica](https://es.wikipedia.org/wiki/Special:Search?search=Rob%C3%B3tica) · Robotics · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Overview: problems and progress» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Applications and Societal, Economic, and Ethical Issues». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
