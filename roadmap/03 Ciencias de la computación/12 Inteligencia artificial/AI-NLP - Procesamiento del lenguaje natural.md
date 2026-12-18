---
id: cs-ai-nlp
tipo: unidad
titulo: Procesamiento del lenguaje natural
orden: 9
procedencia: fuente
codigo: AI-NLP
correspondencias:
- CS2023 AI-NLP
relacionados:
- cs-ai-ml
- cs-dm-unstructured
estado: sin-empezar
titulo_original: Natural Language Processing
---

# Procesamiento del lenguaje natural

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-NLP "Natural Language Processing" · **Título original:** Natural Language Processing

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Define and contrast deterministic and stochastic grammars, providing examples to show the adequacy of each. ^o01
2. Simulate, apply, or implement classic and stochastic algorithms for parsing natural language. ^o02
3. Identify the challenges of representing meaning. ^o03
4. List the advantages of using standard corpora. Identify examples of current corpora for a variety of NLP tasks. ^o04
5. Identify techniques for information retrieval, language translation, and text classification. ^o05
6. Implement a TF/IDF transform, use it to extract features from a corpus, and train an off-the-shelf machine learning algorithm using those features to do text classification. ^o06

## Temas

- Deterministic and stochastic grammars · *Non-core* ^t01
- Parsing algorithms · *Non-core* ^t02
- Representing meaning/Semantics · *Non-core* ^t03
- Corpus-based methods · *Non-core* ^t04
- N-grams and HMMs · *Non-core* ^t05
- Smoothing and backoff · *Non-core* ^t06
- Examples of use: POS tagging and morphology · *Non-core* ^t07
- Information retrieval · *Non-core* ^t08
- Information extraction · *Non-core* ^t09
- Language translation · *Non-core* ^t10
- Text classification, categorization · *Non-core* ^t11
- Deep learning for NLP · *Non-core* ^t12

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-ML - Aprendizaje automático]]
- [[DM-Unstructured - Datos semiestructurados y no estructurados]]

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

[[Seminarios por área]] · [[AI-Agents - Agentes y sistemas cognitivos]] · [[AI-Robotics - Robótica]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Representa dos oraciones con iguales palabras en distinto orden. ¿Qué se pierde al guardar solo frecuencias?

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-nlp --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-NLP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una bolsa de palabras puede confundir «Ana llama a Luis» y «Luis llama a Ana»?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las frecuencias son iguales pero el orden cambia los roles. Una representación secuencial conserva esa información.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-nlp --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Procesamiento del lenguaje natural](https://es.wikipedia.org/wiki/Special:Search?search=Procesamiento%20del%20lenguaje%20natural) · Natural Language Processing · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Deterministic and stochastic grammars» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Deep learning for NLP». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
