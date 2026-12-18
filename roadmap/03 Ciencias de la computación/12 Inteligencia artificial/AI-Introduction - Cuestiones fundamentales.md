---
id: cs-ai-introduction
tipo: unidad
titulo: Cuestiones fundamentales
orden: 1
procedencia: fuente
codigo: AI-Introduction
correspondencias:
- CS2023 AI-Introduction
relacionados: []
estado: sin-empezar
titulo_original: Fundamental Issues
---

# Cuestiones fundamentales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Introduction "Fundamental Issues" · **Título original:** Fundamental Issues

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the Turing test and the Chinese Room thought experiment. ^o01
2. Differentiate between optimal reasoning/behavior and human-like reasoning/behavior. ^o02
3. Differentiate the terms: AI, machine learning, and deep learning. ^o03
4. Enumerate the characteristics of a specific problem. ^o04

## Temas

- Overview of AI problems, Examples of successful recent AI applications · *CS Core* ^t01
- Definitions of agents with examples (e.g., reactive, deliberative) · *CS Core* ^t02
- What is intelligent behavior? · *CS Core* ^t03
- Problem characteristics · *CS Core* ^t04
- Nature of agents · *CS Core* ^t05
- Overview of AI Applications, growth, and impact (economic, societal, ethics) · *CS Core* ^t06
- Practice identifying problem characteristics in example environments · *KA Core* ^t07
- Additional depth on nature of agents with examples · *KA Core* ^t08
- Additional depth on AI Applications, Growth, and Impact (economic, societal, ethics, security) · *KA Core* ^t09
- Philosophical issues · *Non-core* ^t10
- History of AI · *Non-core* ^t11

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

[[Seminarios por área]] · [[AI-Search - Búsqueda]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Define qué observa un agente y qué optimiza. Encuentra una solución que maximice la puntuación pero incumpla la intención.

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-introduction --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Introduction.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una única cifra de acierto no basta para valorar un agente?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Hay que fijar tarea, entorno, coste de errores y recursos. Compara con una línea base bajo las mismas condiciones.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-introduction --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Cuestiones fundamentales](https://es.wikipedia.org/wiki/Special:Search?search=Cuestiones%20fundamentales) · Fundamental Issues · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Overview of AI problems, Examples of successful recent AI applications» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «History of AI». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
