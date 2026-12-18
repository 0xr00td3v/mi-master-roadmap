---
id: cs-msf-statistics
tipo: unidad
titulo: Estadística
orden: 2
procedencia: fuente
codigo: MSF-Statistics
correspondencias:
- CS2023 MSF-Statistics
relacionados: []
estado: sin-empezar
titulo_original: Statistics
---

# Estadística

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Probabilidad y estadística]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área MSF (Mathematical and Statistical Foundations), unidad MSF-Statistics "Statistics" · **Título original:** Statistics

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Basic definitions and concepts: populations, samples, measures of central tendency, variance a. Create and interpret frequency tables. b. Display data graphically and interpret graphs (e.g., histograms). c. Recognize, describe, and calculate means, medians, ^o01
2. Univariate data: point estimation, confidence intervals a. Formulate maximum likelihood estimation (in linear-Gaussian settings) as a least-squares problem. b. Calculate maximum likelihood estimates. c. Calculate maximum a posteriori estimates and make a connection ^o02
3. Sampling, bias, adequacy of samples, Bayesian vs frequentist interpretations ^o03
4. Multivariate data: estimation, correlation, regression a. Formulate the multivariate maximum likelihood estimation problem as a least-squares problem. b. Interpret the geometric properties of maximum likelihood estimates. ^o04
5. Data transformation: dimension reduction, smoothing a. Formulate and derive Principal Component Analysis (PCA) as a least-squares problem. b. Geometrically interpret PCA (when solved as a least-squares problem). c. Describe when PCA works well (one can relate back to correlated ^o05
6. Statistical models and algorithms a. Apply PCA to dimensionality reduction problems. b. Describe the tradeoff between compression and reconstruction power. c. Apply linear regression to curve-fitting problems. d. Explain the concept of overfitting. ^o06

## Temas

- Basic definitions and concepts: populations, samples, measures of central tendency, variance · *CS Core* ^t01
- Univariate data: point estimation, confidence intervals · *CS Core* ^t02
- Multivariate data: estimation, correlation, regression · *KA Core* ^t03
- Data transformation: dimension reduction, smoothing · *KA Core* ^t04
- Statistical models and algorithms · *KA Core* ^t05
- Hypothesis testing · *KA Core* ^t06

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Introductory Statistics 2e*, cap. 1: [Sampling and Data](https://openstax.org/books/introductory-statistics-2e/pages/1-1-definitions-of-statistics-probability-and-key-terms)
- *Introductory Statistics 2e*, cap. 2: [Descriptive Statistics](https://openstax.org/books/introductory-statistics-2e/pages/2-1-stem-and-leaf-graphs-stemplots-line-graphs-and-bar-graphs)
- *Introductory Statistics 2e*, cap. 6: [The Normal Distribution](https://openstax.org/books/introductory-statistics-2e/pages/6-1-the-standard-normal-distribution)
- *Introductory Statistics 2e*, cap. 7: [The Central Limit Theorem](https://openstax.org/books/introductory-statistics-2e/pages/7-1-the-central-limit-theorem-for-sample-means-averages)
- *Introductory Statistics 2e*, cap. 8: [Confidence Intervals](https://openstax.org/books/introductory-statistics-2e/pages/8-1-a-single-population-mean-using-the-normal-distribution)
- *Introductory Statistics 2e*, cap. 9: [Hypothesis Testing with One Sample](https://openstax.org/books/introductory-statistics-2e/pages/9-1-null-and-alternative-hypotheses)
- *Introductory Statistics 2e*, cap. 12: [Linear Regression and Correlation](https://openstax.org/books/introductory-statistics-2e/pages/12-1-linear-equations)

Títulos de capítulos y secciones tomados de: *Introductory Statistics 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-introstats2e|Preface - Introductory Statistics 2e – OpenStax]] · acceso: abierto
- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[blitzstein-prob|Introduction to Probability]] · acceso: abierto
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MSF-Probability - Probabilidad]] · [[SWE 17.9 - Probabilidad discreta]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo cuantificar incertidumbre antes de observar y qué modificar al recibir una evidencia parcial? [[blitzstein-prob|Lectura de contexto]]

**Idea de base** · ¿Qué distingue dos distribuciones con la misma media?

Construye dos muestras con media idéntica y dispersión diferente. Explica qué información destruye el promedio y qué decisión podría cambiar.

**Si te atascas** · [[Atlas por capas#Varianza|Varianza]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-msf-statistics --niveles 1`.

**Para estudiar un tema concreto** · Indica la población o el espacio de resultados. Construye una tabla pequeña y cambia el mecanismo de selección. ¿Qué frecuencia o estimación deja de ser comparable? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MSF-Statistics.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Mide la latencia típica en 1, 2, 2, 3 y 92 ms. ¿Por qué informar dos medidas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La mediana es 2 ms y la media 20 ms. La demora extrema pesa mucho en la segunda.

Practica en la terminal con `python3 estudio.py examen --tema cs-msf-statistics --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estadística](https://es.wikipedia.org/wiki/Special:Search?search=Estad%C3%ADstica) · Statistics · [[Def · Probabilidad condicional|Probabilidad condicional]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic definitions and concepts: populations, samples, measures of central tendency, variance» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Probabilidad condicional
> {'id': 'varianza', 'nombre': 'Varianza', 'alias': ['desviación típica', 'dispersión'], 'base': ['datos', 'potencia'], 'ayuda': ['prob'], 'debajo': ['suma', 'potencia'], 'problema': '¿Qué distingue dos distribuciones con la misma media?', 'mecanismo': 'Para una población finita equiponderada calcula la media de los cuadrados de las distancias a la media. Al elevar al cuadrado evitas la cancelación de desviaciones opuestas.', 'prueba': 'Compara los pares (0, 4) y (2, 2) como dos poblaciones de dos valores.', 'contraste': 'Ambas medias valen 2. Las varianzas poblacionales son 4 y 0, respectivamente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Varianza'}
>
> Entre los resultados pares de un dado justo, solo 6 supera 4. La probabilidad condicionada es 1/3.
>
> **Prueba** · Construye una tabla de frecuencias y compara con la probabilidad sin condicionar.
>
> **Lectura de contraste** · OpenStax Introductory Statistics 2e §3.1. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Hypothesis testing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [uncertainty estimation](https://arxiv.org/search/?query=uncertainty+estimation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
