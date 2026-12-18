---
id: cs-ai-ml
tipo: unidad
titulo: Aprendizaje automático
orden: 6
procedencia: fuente
codigo: AI-ML
correspondencias:
- CS2023 AI-ML
relacionados:
- cs-ai-probability
- cs-sep-context
- cs-sep-privacy
estado: sin-empezar
titulo_original: Machine Learning
---

# Aprendizaje automático

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-ML "Machine Learning" · **Título original:** Machine Learning

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the differences among the three main styles of learning (supervised, reinforcement, and unsupervised) and determine which is appropriate to a particular problem domain. ^o01
2. Differentiate the terms of AI, machine learning, and deep learning. ^o02
3. Frame an application as a classification problem, including the available input features and output to be predicted (e.g., identifying alphabetic characters from pixel grid input). ^o03
4. Apply two or more simple statistical learning algorithms to a classification task and measure the classifiers accuracy. ^o04
5. Identify overfitting in the context of a problem and learning curves and describe solutions to overfitting. ^o05
6. Explain how machine learning works as an optimization/search process. ^o06
7. Implement a statistical learning algorithm and the corresponding optimization process to train the classifier and obtain a prediction on new data. ^o07
8. Describe the neural network training process and resulting learned representations. ^o08
9. Explain proper ML evaluation procedures, including the differences between training and testing performance, and what can go wrong with the evaluation process leading to inaccurate reporting of ML performance. ^o09
10. Compare two machine learning algorithms on a dataset, implementing the data preprocessing and evaluation methodology (e.g., metrics and handling of train/test splits) from scratch. ^o10
11. Visualize the training progress of a neural network through learning curves in a well-established toolkit (e.g., TensorBoard) and visualize the learned features of the network. ^o11
12. Compare and contrast several learning techniques (e.g., decision trees, logistic regression, naive Bayes, neural networks, and belief networks), providing examples of when each strategy is superior. ^o12

## Temas

- Definition and examples of a broad variety of machine learning tasks · *CS Core* ^t01
- Fundamental ideas · *CS Core* ^t02
- A simple statistical-based supervised learning such as linear regression or decision trees · *CS Core* ^t03
- The overfitting problem/controlling solution complexity (regularization, pruning intuition only) · *CS Core* ^t04
- Working with Data · *CS Core* ^t05
- Representations · *CS Core* ^t06
- Machine learning evaluation · *CS Core* ^t07
- Basic neural networks · *CS Core* ^t08
- Ethics for Machine Learning · *CS Core* ^t09
- Formulation of simple machine learning as an optimization problem, such as least squares linear regression or logistic regression · *KA Core* ^t10
- Ensembles of models · *KA Core* ^t11
- Deep learning · *KA Core* ^t12
- Performance evaluation · *KA Core* ^t13
- Overview of reinforcement learning methods · *KA Core* ^t14
- Two or more applications of machine learning algorithms · *KA Core* ^t15
- Ethics for Machine Learning · *KA Core* ^t16
- General statistical-based learning, parameter estimation (maximum likelihood) · *Non-core* ^t17
- Supervised learning · *Non-core* ^t18
- Overfitting · *Non-core* ^t19
- Experimental design · *Non-core* ^t20
- Bayesian learning (Cross-Reference AI/Reasoning Under Uncertainty) · *Non-core* ^t21
- Deep learning · *Non-core* ^t22
- Representations · *Non-core* ^t23
- Unsupervised learning and clustering · *Non-core* ^t24
- Graph analysis (e.g., PageRank) · *Non-core* ^t25
- Semi-supervised learning · *Non-core* ^t26
- Graphical models · *Non-core* ^t27
- Ensembles · *Non-core* ^t28
- Learning theory · *Non-core* ^t29
- Reinforcement learning · *Non-core* ^t30
- Explainable / interpretable machine learning · *Non-core* ^t31
- Recommender systems · *Non-core* ^t32
- Hardware for machine learning · *Non-core* ^t33
- Application of machine learning algorithms to · *Non-core* ^t34
- Ethics for Machine Learning · *Non-core* ^t35

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Probability - Representación y razonamiento probabilísticos]]
- [[SEP-Context - Contexto social]]
- [[SEP-Privacy - Privacidad y libertades civiles]]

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

[[Seminarios por área]] · [[AI-Probability - Representación y razonamiento probabilísticos]] · [[AI-Planning - Planificación]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo ajustar una regla a ejemplos sin confundir recuerdo con generalización?

Sigue una observación desde la recolección hasta el cálculo de pérdida. Marca qué parámetros solo deberían aprenderse en entrenamiento.

**Si te atascas** · [[Atlas por capas#Aprendizaje automático|Aprendizaje automático]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-ml --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-ML.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué problema hay si normalizas usando todo el conjunto antes de separar la evaluación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las estadísticas del conjunto reservado influyen en el ajuste. Estima media y escala en entrenamiento y aplícalas sin recalcular.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-ml --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Aprendizaje automático](https://es.wikipedia.org/wiki/Special:Search?search=Aprendizaje%20autom%C3%A1tico) · Machine Learning · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Definition and examples of a broad variety of machine learning tasks» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'ml', 'nombre': 'Aprendizaje automático', 'alias': ['machine learning', 'inteligencia artificial', 'generalización', 'IA'], 'base': ['funcion', 'datos'], 'ayuda': ['grad', 'prob'], 'debajo': ['grad', 'datos'], 'problema': '¿Cómo ajustar una regla a ejemplos sin confundir recuerdo con generalización?', 'mecanismo': 'Separa ajuste y evaluación. En modelos diferenciables puedes reducir una pérdida mediante gradientes. También existen otros métodos.', 'prueba': '¿Qué demuestra acierto perfecto en entrenamiento?', 'contraste': 'Que se acertó ese conjunto. Falta comprobar casos independientes representativos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Aprendizaje%20autom%C3%A1tico'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Ethics for Machine Learning». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
