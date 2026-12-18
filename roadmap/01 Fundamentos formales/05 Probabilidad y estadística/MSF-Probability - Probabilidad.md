---
id: cs-msf-probability
tipo: unidad
titulo: Probabilidad
orden: 1
procedencia: fuente
codigo: MSF-Probability
correspondencias:
- CS2023 MSF-Probability
relacionados: []
estado: sin-empezar
titulo_original: Probability
---

# Probabilidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Probabilidad y estadística]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área MSF (Mathematical and Statistical Foundations), unidad MSF-Probability "Probability" · **Título original:** Probability

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Basic notions: sample spaces, events, probability, conditional probability, Bayes rule a. Translate a prose description of a probabilistic process into a formal setting of sample spaces, outcome probabilities, and events. ^o01
2. Discrete random variables and distributions a. Define the concept of a random variable and indicator random variable. b. Determine whether two random variables are independent. c. Identify common discrete distributions (e.g., uniform, ^o02
3. Continuous random variables and distributions a. Identify common continuous distributions (e.g., uniform, normal, exponential). b. Calculate probabilities using cumulative density functions. ^o03
4. Expectation, variance, law of large numbers, central limit theorem a. Define the concept of expectation and variance of a random variable. b. Compute the expected value and variance of simple or common discrete/continuous random variables. ^o04
5. Conditional distributions and expectation a. Explain the distinction between joint, marginal, and conditional distributions. b. Compute marginal and conditional distributions from a full distribution, for both discrete and continuous random variables. ^o05
6. Applications to computing a. Describe how probability can be used to model real-life situations or applications, such as predictive text, hash tables, and quantum computation. b. Apply probabilistic processes to solving computational ^o06

## Temas

- Basic notions: sample spaces, events, probability, conditional probability, Bayes rule · *CS Core* ^t01
- Discrete random variables and distributions · *CS Core* ^t02
- Continuous random variables and distributions · *CS Core* ^t03
- Expectation, variance, law of large numbers, central limit theorem · *CS Core* ^t04
- Conditional distributions and expectation · *CS Core* ^t05
- Applications to computing, the difference between probability and statistics (as subjects) The recommended topics are the same between CS core and KA-core, but with far more hours, the KA-core can · *CS Core* ^t06

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Introductory Statistics 2e*, cap. 3: [Probability Topics](https://openstax.org/books/introductory-statistics-2e/pages/3-1-terminology)
- *Introductory Statistics 2e*, cap. 4: [Discrete Random Variables](https://openstax.org/books/introductory-statistics-2e/pages/4-1-probability-distribution-function-pdf-for-a-discrete-random-variable)
- *Introductory Statistics 2e*, cap. 5: [Continuous Random Variables](https://openstax.org/books/introductory-statistics-2e/pages/5-1-continuous-probability-functions)

Títulos de capítulos y secciones tomados de: *Introductory Statistics 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-introstats2e|Preface - Introductory Statistics 2e – OpenStax]] · acceso: abierto
- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[blitzstein-prob|Introduction to Probability]] · acceso: abierto
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MSF-Statistics - Estadística]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo cuantificar incertidumbre antes de observar y qué modificar al recibir una evidencia parcial? [[blitzstein-prob|Lectura de contexto]]

**Idea de base** · ¿Qué cambia al saber que ocurrió B?

Construye una tabla de cien personas ficticias. Intercambia la condición y el evento. ¿Qué denominador usaste en cada dirección?

**Si te atascas** · [[Atlas por capas#Probabilidad condicional|Probabilidad condicional]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-msf-probability --niveles 1`.

**Para estudiar un tema concreto** · Indica la población o el espacio de resultados. Construye una tabla pequeña y cambia el mecanismo de selección. ¿Qué frecuencia o estimación deja de ser comparable? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MSF-Probability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Si P(A)=0,6, P(B)=0,5 y P(A y B)=0,3, ¿son independientes?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sí, la intersección coincide con 0,6×0,5. No son excluyentes.

Practica en la terminal con `python3 estudio.py examen --tema cs-msf-probability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Probabilidad](https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad) · Probability · [[Def · Probabilidad condicional|Probabilidad condicional]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic notions: sample spaces, events, probability, conditional probability, Bayes rule» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Probabilidad condicional
> {'id': 'cond', 'nombre': 'Probabilidad condicional', 'alias': ['bayes', 'probabilidad condicionada'], 'base': ['prob'], 'ayuda': [], 'debajo': ['prob'], 'problema': '¿Qué cambia al saber que ocurrió B?', 'mecanismo': 'Si B tiene probabilidad positiva, divide el peso de la intersección entre el de B.', 'prueba': 'En un dado justo, sabiendo que salió par, ¿qué probabilidad tiene el seis?', 'contraste': 'Un tercio. Los resultados restantes son 2, 4 y 6.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad%20condicional'}
>
> Entre los resultados pares de un dado justo, solo 6 supera 4. La probabilidad condicionada es 1/3.
>
> **Prueba** · Construye una tabla de frecuencias y compara con la probabilidad sin condicionar.
>
> **Lectura de contraste** · OpenStax Introductory Statistics 2e §3.1. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Applications to computing, the difference between probability and statistics (as subjects) The recommended topics are the same between CS core and KA-core, but with far more hours, the KA-core can». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [uncertainty estimation](https://arxiv.org/search/?query=uncertainty+estimation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
