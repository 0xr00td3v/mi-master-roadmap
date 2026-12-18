---
id: cs-ai-vision
tipo: unidad
titulo: Percepción y visión por computador
orden: 11
procedencia: fuente
codigo: AI-Vision
correspondencias:
- CS2023 AI-Vision
relacionados:
- cs-ai-ml
estado: sin-empezar
titulo_original: Perception and Computer Vision
---

# Percepción y visión por computador

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Vision "Perception and Computer Vision" · **Título original:** Perception and Computer Vision

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Summarize the importance of image and object recognition in AI and indicate several significant applications of this technology. ^o01
2. List at least three image-segmentation approaches, such as thresholding, edge-based and region-based algorithms, along with their defining characteristics, strengths, and weaknesses. ^o02
3. Implement 2d object recognition based on contour-based and/or region-based shape representations. ^o03
4. Distinguish the goals of sound-recognition, speech-recognition, and speaker-recognition and identify how the raw audio signal will be handled differently in each of these cases. ^o04
5. Provide at least two examples of a transformation of a data source from one sensory domain to another, e.g., tactile data interpreted as single-band 2d images. ^o05
6. Implement a feature-extraction algorithm on real data, e.g., an edge or corner detector for images or vectors of Fourier coefficients describing a short slice of audio signal. ^o06
7. Implement an algorithm combining features into higher-level percepts, e.g., a contour or polygon from visual primitives or phoneme hypotheses from an audio signal. ^o07
8. Implement a classification algorithm that segments input percepts into output categories and quantitatively evaluates the resulting classification. ^o08
9. Evaluate the performance of the underlying feature-extraction, relative to at least one alternative possible approach (whether implemented or not) in its contribution to the classification task (8), above. ^o09
10. Describe at least three classification approaches, their prerequisites for applicability, their strengths, and their shortcomings. ^o10
11. Implement and evaluate a deep learning solution to problems in computer vision, such as object or scene recognition. ^o11

## Temas

- Computer vision · *Non-core* ^t01
- Audio and speech recognition · *Non-core* ^t02
- Touch and proprioception · *Non-core* ^t03
- Other modalities (e.g., olfaction) · *Non-core* ^t04
- Modularity in recognition · *Non-core* ^t05
- Approaches to pattern recognition · *Non-core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-ML - Aprendizaje automático]]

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

[[Seminarios por área]] · [[AI-Robotics - Robótica]] · [[AI-SEP - Aplicaciones e impacto social]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo predecir el efecto sobre cualquier vector a partir de una base?

Aplica un filtro de diferencias a una matriz constante y a un escalón. Explica qué información pierde en el interior.

**Si te atascas** · [[Atlas por capas#Transformación lineal|Transformación lineal]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-vision --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Vision.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué salida da un filtro de diferencias entre píxeles vecinos en una región uniforme?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cero en el interior, porque resta valores iguales. Un cambio de intensidad produce respuesta distinta.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-vision --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Percepción y visión por computador](https://es.wikipedia.org/wiki/Special:Search?search=Percepci%C3%B3n%20y%20visi%C3%B3n%20por%20computador) · Perception and Computer Vision · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Computer vision» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'matriz', 'nombre': 'Transformación lineal', 'alias': ['matriz', 'matrices'], 'base': ['vector', 'funcion'], 'ayuda': ['base'], 'debajo': ['vector', 'funcion'], 'problema': '¿Cómo predecir el efecto sobre cualquier vector a partir de una base?', 'mecanismo': 'Conserva sumas y escalas. En bases fijas, cada columna de la matriz representa la imagen de un vector de la base de partida.', 'prueba': '¿Sumar un desplazamiento fijo no nulo es lineal?', 'contraste': 'No. La imagen del cero dejaría de ser cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Transformaci%C3%B3n%20lineal'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Approaches to pattern recognition». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
