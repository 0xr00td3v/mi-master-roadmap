# Del problema al artículo

## Estrategia de búsqueda

1. **Pregunta primero.** Ejemplo para la plataforma: «¿Mejora la recuperación de fichas de matemáticas cuando el estudiante formula la duda en lenguaje cotidiano?». Define corpus, consulta, comparación y métricas antes de elegir un modelo.
2. **Construye el vocabulario.** Entra por 3I y 36. Usa el texto de Stanford, el tutorial de recuperación y reordenación y las tareas TREC para diferenciar recuperación de generación. Escribe términos en español e inglés.
3. **Busca en arXiv.** Revisa [taxonomía](https://arxiv.org/category_taxonomy), [búsqueda avanzada](https://arxiv.org/search/advanced) y [manual de la API](https://info.arxiv.org/help/api/user-manual.html). Las expresiones del CSV usan sintaxis de API y son propuestas por ejecutar. Los enlaces de listas recientes son dinámicos y no se verificaron uno por uno. Separa categoría primaria de categorías cruzadas y comprueba los códigos que sean alias.
4. **Traza la literatura.** Lee un trabajo fundacional, otro que cambie un supuesto y una evaluación crítica o reproducción. Busca trabajos anteriores en la bibliografía y posteriores mediante OpenAlex. Para una revisión actual incluye un corte temporal reciente, documenta la fecha y conserva consultas con resultados negativos. El corpus del atlas es una selección pedagógica histórica, sin pretensión de cubrir las novedades del mes.
5. **Verifica identidad.** Guarda el identificador base para deduplicar y el sufijo vN para las afirmaciones. Comprueba título, autores, historial, enmiendas, editorial, evento y DOI. El DOI de depósito de arXiv no prueba publicación en una revista. La [moderación de arXiv](https://info.arxiv.org/help/moderation/index.html) no equivale al arbitraje científico. Una publicación puede diferir de la versión depositada.
6. **Lee en tres pasadas.** Usa [Keshav](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf). Primero pregunta, contribución y límites. Luego datos, ecuaciones y figuras. Finalmente reconstruye la prueba o el experimento y busca el supuesto más frágil. Solo después redacta una lección.
7. **Intenta refutar tu interpretación.** Controla los datos, presupuesto y métrica de comparación. Reproduce una cantidad pequeña y documenta desviaciones. Una réplica de juguete enseña el mecanismo, no valida una cifra a escala industrial.

## Tres seminarios listos para dirigir

| Pregunta | Lectura en orden | Producto y criterio |
|---|---|---|
| ¿Puede un modelo hacer el trabajo de un índice? | 1B → §14.2 de Morin → 29 y 2D → 1712.01208v3, pp. 3–5 y §3.4 → 33 | Sobre claves ordenadas uniformes y sesgadas, compara búsqueda exacta y predicción más corrección local. Exige igualdad de respuestas, compara error de posición, memoria y tiempo. Reporta actualizaciones y casos adversos de distribución. |
| ¿Cuándo acelera el hardware una misma operación? | 26 y 34 → 1704.04760v1, tabla 2 → 35 y 36 → 1706.03762v7, §3.2 → 2205.14135v2, algoritmos 0 y 1 | Cuenta operaciones y transferencias para tamaños pequeños. Compara resultados dentro de una tolerancia explícita. Distingue cota teórica de tiempo medido. |
| ¿Por qué falla una respuesta con documentos disponibles? | 2I → 1803.09010v8 → 3I → 2004.04906v3 → 36 → 2005.11401v4 | Fija veinte consultas originales y separa desarrollo y prueba. Contrasta recuperación léxica, densa y evidencia ideal. Separa falta de fuente, fuente mal elegida y cita no respaldada. Ese tamaño demuestra el método, no la generalización. |

## Plantilla de evidencia para Claude

Por afirmación registra pregunta, autores, arXiv con versión, publicación y enlace independiente si consta, sección y página, método, datos o hipótesis, comparador, unidad, resultado observado, limitaciones, contraevidencia, estado de réplica y fecha. Si el trabajo es teórico sustituye los campos empíricos por enunciado exacto, premisas, lemas y paso que no has podido reconstruir. Clasifica el apoyo como metadatos, resumen, pasaje, lectura completa o reproducción.

## Corpus anotado

Las preguntas y ejercicios son propuestas de estudio. En las fichas con pasaje se comprobó la página indicada del PDF de esa versión. En el resto se consultaron fichas y resúmenes. El primer nombre identifica al primer autor o colaboración, no la autoría completa.

### Datos y sociedad

#### [Datasheets for Datasets](https://arxiv.org/abs/1803.09010v8)

1803.09010v8 · Primer autor o colaboración · Timnit Gebru  
Áreas · cs.DB, cs.AI, cs.LG  
Revisar antes · 2I Ciencia de datos reproducible, 2J Sociedad, ética, derecho y economía

¿Qué debería revelar la ficha de un conjunto de datos para que otro equipo decida no usarlo? Diseña una ficha de un CSV público.

[PDF p. 4 · §3.1, motivación de un conjunto de datos](https://arxiv.org/pdf/1803.09010v8#page=4)  
Separa el propósito declarado de los usos posibles que los autores no evaluaron. Añade quién mantendrá los datos usando §3.7.

Publicación no comprobada.

#### [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993v2)

1810.03993v2 · Primer autor o colaboración · Margaret Mitchell  
Áreas · cs.LG, cs.AI  
Revisar antes · 2D Inteligencia artificial y aprendizaje, 2J Sociedad, ética, derecho y economía

¿En qué poblaciones fallaría un modelo con una buena métrica agregada? Redacta una ficha con usos excluidos.

Publicación no comprobada.

#### [Green AI](https://arxiv.org/abs/1907.10597v3)

1907.10597v3 · Primer autor o colaboración · Roy Schwartz  
Áreas · cs.CY, cs.CL, cs.CV, cs.LG, stat.ME  
Revisar antes · 2N Arquitectura de software, equipo y sostenibilidad, 2D Inteligencia artificial y aprendizaje

¿Cómo cambia una comparación si además de calidad registras tiempo y energía? Reordena tres resultados hipotéticos.

Publicación no comprobada.

#### [On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258v3)

2108.07258v3 · Primer autor o colaboración · Rishi Bommasani  
Áreas · cs.LG, cs.AI, cs.CY  
Revisar antes · 2J Sociedad, ética, derecho y economía, 35 Optimización y aprendizaje profundo

Separa tres capacidades medidas de tres proyecciones sociales. Anota qué habría que contrastar hoy.

Publicación no comprobada.

### Matemática y experimentación

#### [D-optimal Factorial Designs under Generalized Linear Models](https://arxiv.org/abs/1301.3581v2)

1301.3581v2 · Primer autor o colaboración · Jie Yang  
Áreas · math.ST  
Revisar antes · 22 Estadística inferencial, 2U Optimización e investigación de operaciones

¿Por qué importa la familia de respuesta al diseñar un experimento? Compara diseños para una respuesta binaria y una continua.

Publicación no comprobada.

#### [Finding structure with randomness: Probabilistic algorithms for constructing approximate matrix decompositions](https://arxiv.org/abs/0909.4061v2)

0909.4061v2 · Primer autor o colaboración · Nathan Halko  
Áreas · math.NA, math.PR  
Revisar antes · 21 Álgebra lineal y cálculo multivariable, 22 Estadística inferencial, 23 Computación científica

¿Qué ahorra proyectar antes de factorizar? Compara error y tiempo de una aproximación de rango bajo con SVD exacta.

[PDF p. 6 · Esquema de construcción de una base aleatoria](https://arxiv.org/pdf/0909.4061v2#page=6)  
Identifica las dimensiones de la matriz de prueba, del producto y de la base ortonormal. Calcula el residuo de proyección en una matriz pequeña.

Publicación no comprobada.

#### [Achieving Competitiveness in Online Problems](https://arxiv.org/abs/2001.03015v1)

2001.03015v1 · Primer autor o colaboración · Mustafa Safa Ozdayi  
Áreas · cs.DS  
Revisar antes · 24 Diseño de algoritmos, 3A Algoritmos y complejidad avanzada

¿Qué información conoce un algoritmo en línea? Construye una secuencia diminuta y compárala con el óptimo que conoce el futuro.

Publicación no comprobada.

#### [Uncertainty Quantification of Tunable Elastic Metamaterials using Polynomial Chaos](https://arxiv.org/abs/1909.07883v1)

1909.07883v1 · Primer autor o colaboración · H. Al Ba'ba'a  
Áreas · physics.app-ph  
Revisar antes · 2V Mecánica, termodinámica y materiales, 23 Computación científica, 22 Estadística inferencial

¿Qué parámetros físicos inciertos alteran más la respuesta? Dibuja entrada, simulador y salida de interés.

Publicación no comprobada.

### Física, señales y control

#### [Observation of Gravitational Waves from a Binary Black Hole Merger](https://arxiv.org/abs/1602.03837v1)

1602.03837v1 · Primer autor o colaboración · LIGO Scientific Collaboration  
Áreas · gr-qc, astro-ph.HE  
Revisar antes · 2Y Señales y procesamiento digital, 22 Estadística inferencial

Distingue observación instrumental, inferencia estadística y modelo físico. ¿Qué aporta contrastar dos detectores?

[PDF p. 2 · Figura 1, señal de GW150914 en dos detectores](https://arxiv.org/pdf/1602.03837v1#page=2)  
Separa lo observado de la forma de onda ajustada y de los residuos. La figura por sí sola no cuantifica la significancia.

Divulgación relacionada · [LIGO · GW150914, divulgación de la colaboración](https://www.ligo.org/science/Publication-GW150914/).

#### [Quantum Computing in the NISQ era and beyond](https://arxiv.org/abs/1801.00862v3)

1801.00862v3 · Primer autor o colaboración · John Preskill  
Áreas · quant-ph, cond-mat.str-el  
Revisar antes · 3H Computación cuántica y física

Clasifica los límites descritos y las previsiones históricas para dispositivos con ruido. Verifica una previsión con literatura posterior.

Publicación no comprobada.

#### [Adaptive Model Predictive Control for A Class of Constrained Linear Systems with Parametric Uncertainties](https://arxiv.org/abs/1901.03930v3)

1901.03930v3 · Primer autor o colaboración · Kunwu Zhang  
Áreas · math.OC  
Revisar antes · 3C Control automático, 2U Optimización e investigación de operaciones

¿Qué parte del modelo lineal es desconocida y qué se mantiene restringido? Traza un horizonte de predicción.

Publicación no comprobada.

#### [Robust Reactive Power Optimization and Voltage Control Method for Active Distribution Networks via Dual Time-scale Coordination](https://arxiv.org/abs/1608.04879v1)

1608.04879v1 · Primer autor o colaboración · Weiye Zheng  
Áreas · eess.SY  
Revisar antes · 3C Control automático, 2W Electromagnetismo y circuitos analógicos

¿Por qué separar actuaciones lentas y rápidas en un modelo de regulación? Esboza un esquema temporal simulado.

Publicación no comprobada.

#### [Leveraging Robotic Prior Tactile Exploratory Action Experiences For Learning New Objects's Physical Properties](https://arxiv.org/abs/1807.00956v1)

1807.00956v1 · Primer autor o colaboración · Di Feng  
Áreas · cs.RO  
Revisar antes · 3E Robótica y percepción física, 2D Inteligencia artificial y aprendizaje

¿Qué se transfiere entre objetos explorados y nuevos? Diseña una comparación sin conocimiento táctil previo.

Publicación no comprobada.

#### [X-Vision: An augmented vision tool with real-time sensing ability in tagged environments](https://arxiv.org/abs/1806.00567v2)

1806.00567v2 · Primer autor o colaboración · Yongbin Sun  
Áreas · cs.HC  
Revisar antes · 2M Plataformas móviles e interactivas, 3D Sistemas empotrados y tiempo real

Identifica las fuentes de error entre señal, posición y superposición en pantalla. Esboza una prueba de latencia.

Publicación no comprobada.

### Sistemas y lenguajes

#### [In-Datacenter Performance Analysis of a Tensor Processing Unit](https://arxiv.org/abs/1704.04760v1)

1704.04760v1 · Primer autor o colaboración · Norman P. Jouppi  
Áreas · cs.AR, cs.LG, cs.NE  
Revisar antes · 26 Arquitectura de computadores, 34 Computación paralela y rendimiento

¿Qué carga de trabajo y qué plataforma base sostienen la comparación de un acelerador? Construye un cuadro de recursos y supuestos.

[PDF p. 5 · Tabla 2, plataformas de referencia](https://arxiv.org/pdf/1704.04760v1#page=5)  
Extrae las diferencias de memoria y cómputo antes de comparar velocidad. Lee después la tabla 3 sobre factores limitantes.

Publicación no comprobada.

#### [Fast and Precise Type Checking for JavaScript](https://arxiv.org/abs/1708.08021v2)

1708.08021v2 · Primer autor o colaboración · Avik Chaudhuri  
Áreas · cs.PL  
Revisar antes · 28 Lenguajes y compiladores, 2B Web e interacción persona-computador

¿Qué compromisos surgen entre precisión e interactividad en un verificador de tipos? Formula dos programas mínimos para discutirlo.

[PDF p. 3 · Figura 1, programas ilustrativos](https://arxiv.org/pdf/1708.08021v2#page=3)  
Predice qué información de tipo se deduce en cada rama. Contrasta con la definición de sintaxis en la figura 2.

Publicación no comprobada.

#### [The Case for Learned Index Structures](https://arxiv.org/abs/1712.01208v3)

1712.01208v3 · Primer autor o colaboración · Tim Kraska  
Áreas · cs.DB, cs.DS, cs.NE  
Revisar antes · 29 Bases de datos, 1B Algoritmos y estructuras de datos, 2D Inteligencia artificial y aprendizaje

¿Cómo se transforma una búsqueda en una predicción de posición? Compara memoria y corrección sobre datos ordenados con cambios de distribución.

[PDF p. 5 · §2.2 y figura 2, índices como distribuciones acumuladas](https://arxiv.org/pdf/1712.01208v3#page=5)  
Haz una predicción imperfecta y recupera la posición exacta. Revisa la estrategia de búsqueda en §3.4.

Publicación no comprobada.

#### [Byzantine-Robust Distributed Learning: Towards Optimal Statistical Rates](https://arxiv.org/abs/1803.01498v2)

1803.01498v2 · Primer autor o colaboración · Dong Yin  
Áreas · cs.LG, cs.CR, cs.DC, stat.ML  
Revisar antes · 32 Sistemas distribuidos, 22 Estadística inferencial, 35 Optimización y aprendizaje profundo

¿Qué supuestos sobre fallos permiten la garantía estadística? Separa error de muestreo y de coordinación.

Actas localizadas · [ICML 2018 · Aprendizaje distribuido robusto](https://proceedings.mlr.press/v80/yin18a.html).

#### [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135v2)

2205.14135v2 · Primer autor o colaboración · Tri Dao  
Áreas · cs.LG  
Revisar antes · 34 Computación paralela y rendimiento, 36 Lenguaje natural y modelos de lenguaje

¿Qué transferencias de memoria evita el procesamiento por bloques? Cuenta accesos para una matriz pequeña sin requerir GPU.

[PDF p. 4 · Algoritmo 0 y §3.1, algoritmo 1 en la página siguiente](https://arxiv.org/pdf/2205.14135v2#page=4)  
Cuenta lecturas y escrituras de la versión convencional. Compara con las teselas de la variante exacta separando E/S y aritmética.

Publicación no comprobada.

### Aprendizaje y optimización

#### [A Brief Introduction to Machine Learning for Engineers](https://arxiv.org/abs/1709.02840v3)

1709.02840v3 · Primer autor o colaboración · Osvaldo Simeone  
Áreas · cs.LG, cs.IT, stat.ML  
Revisar antes · 21 Álgebra lineal y cálculo multivariable, 22 Estadística inferencial

Localiza una distinción entre ajuste y generalización. Propón una comprobación de validación en un problema de sensores.

Publicación no comprobada.

#### [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754v3)

1603.02754v3 · Primer autor o colaboración · Tianqi Chen  
Áreas · cs.LG  
Revisar antes · 2D Inteligencia artificial y aprendizaje, 24 Diseño de algoritmos

¿Qué decisiones de sistema vuelven escalable el aprendizaje con árboles? Controla el tamaño de datos antes de comparar tiempos.

Publicación no comprobada.

#### [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980v9)

1412.6980v9 · Primer autor o colaboración · Diederik P. Kingma  
Áreas · cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

¿Cómo afectan ambos momentos al primer paso? Reproduce tres iteraciones sobre una función cuadrática.

Publicación no comprobada.

#### [Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift](https://arxiv.org/abs/1502.03167v3)

1502.03167v3 · Primer autor o colaboración · Sergey Ioffe  
Áreas · cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

Distingue el resultado medido y la explicación propuesta. Dibuja el cálculo en entrenamiento y en inferencia.

Publicación no comprobada.

#### [Layer Normalization](https://arxiv.org/abs/1607.06450v1)

1607.06450v1 · Primer autor o colaboración · Jimmy Lei Ba  
Áreas · stat.ML, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

¿Sobre qué ejes se calculan las estadísticas? Contrasta con normalización por lotes para un lote de un ejemplo.

Publicación no comprobada.

#### [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907v4)

1609.02907v4 · Primer autor o colaboración · Thomas N. Kipf  
Áreas · cs.LG, stat.ML  
Revisar antes · 1B Algoritmos y estructuras de datos, 35 Optimización y aprendizaje profundo

Traza una operación de agregación en cuatro nodos. ¿Qué información de vecinos está disponible durante el entrenamiento?

Publicación no comprobada.

#### [Inductive Representation Learning on Large Graphs](https://arxiv.org/abs/1706.02216v4)

1706.02216v4 · Primer autor o colaboración · William L. Hamilton  
Áreas · cs.SI, cs.LG, stat.ML  
Revisar antes · 1B Algoritmos y estructuras de datos, 35 Optimización y aprendizaje profundo

¿Qué cambia al recibir nodos no vistos? Diseña una partición inductiva y compárala con ocultar solo etiquetas.

Publicación no comprobada.

#### [Deep Sets](https://arxiv.org/abs/1703.06114v3)

1703.06114v3 · Primer autor o colaboración · Manzil Zaheer  
Áreas · cs.LG, stat.ML  
Revisar antes · 14 Matemáticas discretas, 35 Optimización y aprendizaje profundo

¿Debe cambiar la predicción al permutar los datos? Compruébalo con un conjunto de tres vectores.

Publicación no comprobada.

#### [Speeding Up the Convergence of Value Iteration in Partially Observable Markov Decision Processes](https://arxiv.org/abs/1106.0251v1)

1106.0251v1 · Primer autor o colaboración · N. L. Zhang  
Áreas · cs.AI  
Revisar antes · 3N Procesos estocásticos y decisión

¿Cómo se representa lo que el agente desconoce? Contrasta dos esquemas de actualización de valor.

Publicación no comprobada.

#### [IMPALA: Scalable Distributed Deep-RL with Importance Weighted Actor-Learner Architectures](https://arxiv.org/abs/1802.01561v3)

1802.01561v3 · Primer autor o colaboración · Lasse Espeholt  
Áreas · cs.LG, cs.AI  
Revisar antes · 3N Procesos estocásticos y decisión, 32 Sistemas distribuidos, 35 Optimización y aprendizaje profundo

¿Qué ocurre si actores y aprendiz usan distintas versiones de la política? Representa el desfase en una línea de tiempo.

Publicación no comprobada.

### Visión y generación

#### [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385v1)

1512.03385v1 · Primer autor o colaboración · Kaiming He  
Áreas · cs.CV  
Revisar antes · 35 Optimización y aprendizaje profundo, 2E Gráficos por computador

¿Qué añade un atajo residual al bloque? Distingue el cambio de arquitectura del aumento de parámetros.

[PDF p. 5 · Tablas 1 y 2, ImageNet](https://arxiv.org/pdf/1512.03385v1#page=5)  
Compara redes planas y residuales a profundidad fija antes de variar el número de capas. Comprueba qué se mantiene constante.

Actas localizadas · [CVPR 2016 · Deep Residual Learning](https://openaccess.thecvf.com/content_cvpr_2016/html/He_Deep_Residual_Learning_CVPR_2016_paper.html).

#### [EfficientNet: Rethinking Model Scaling for Convolutional Neural Networks](https://arxiv.org/abs/1905.11946v5)

1905.11946v5 · Primer autor o colaboración · Mingxing Tan  
Áreas · cs.LG, cs.CV, stat.ML  
Revisar antes · 37 Visión y síntesis de imágenes

Compara profundidad, anchura y resolución bajo presupuesto fijo. ¿Qué se conserva al escalar?

Actas localizadas · [ICML 2019 · EfficientNet](https://proceedings.mlr.press/v97/tan19a.html).

#### [A Simple Framework for Contrastive Learning of Visual Representations](https://arxiv.org/abs/2002.05709v3)

2002.05709v3 · Primer autor o colaboración · Ting Chen  
Áreas · cs.LG, cs.CV, stat.ML  
Revisar antes · 37 Visión y síntesis de imágenes

Diseña dos vistas de una imagen que conserven la identidad relevante. ¿Cuándo la transformación cambia la clase?

Publicación no comprobada.

#### [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929v2)

2010.11929v2 · Primer autor o colaboración · Alexey Dosovitskiy  
Áreas · cs.CV, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 37 Visión y síntesis de imágenes

¿Cómo varía la longitud de secuencia cuando se reduce a la mitad el lado del parche? Estima el coste de atención.

Publicación no comprobada.

#### [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020v1)

2103.00020v1 · Primer autor o colaboración · Alec Radford  
Áreas · cs.CV, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 37 Visión y síntesis de imágenes

¿Cómo cambia una predicción al variar la descripción de una clase? Separa sensibilidad al texto y capacidad visual.

Actas localizadas · [ICML 2021 · CLIP](https://proceedings.mlr.press/v139/radford21a.html).

#### [NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis](https://arxiv.org/abs/2003.08934v2)

2003.08934v2 · Primer autor o colaboración · Ben Mildenhall  
Áreas · cs.CV, cs.GR  
Revisar antes · 2E Gráficos por computador, 35 Optimización y aprendizaje profundo

Dibuja el recorrido de un rayo y las cantidades que la red estima. Contrasta con una malla explícita.

Publicación no comprobada.

#### [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114v11)

1312.6114v11 · Primer autor o colaboración · Diederik P Kingma  
Áreas · stat.ML, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo, 22 Estadística inferencial

¿Qué objeto probabilístico se aproxima? Descompón la función objetivo y justifica cómo se estima un gradiente.

Publicación no comprobada.

#### [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239v2)

2006.11239v2 · Primer autor o colaboración · Jonathan Ho  
Áreas · cs.LG, stat.ML  
Revisar antes · 35 Optimización y aprendizaje profundo, 3N Procesos estocásticos y decisión

¿Qué distingue el proceso de ruido del proceso aprendido? Simula el primer proceso en una variable escalar.

Publicación no comprobada.

### Lenguaje y búsqueda

#### [Attention Is All You Need](https://arxiv.org/abs/1706.03762v7)

1706.03762v7 · Primer autor o colaboración · Ashish Vaswani  
Áreas · cs.CL, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

Traza consultas, claves y valores en tres vectores. ¿Por qué se divide por la raíz de la dimensión?

[PDF p. 4 · §§3.2.1–3.2.2 y figura 2](https://arxiv.org/pdf/1706.03762v7#page=4)  
Anota la forma de Q, K y V. Calcula a mano el resultado con tres vectores y explica qué se normaliza en cada fila.

Actas localizadas · [NeurIPS 2017 · Attention Is All You Need](https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html).

#### [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805v2)

1810.04805v2 · Primer autor o colaboración · Jacob Devlin  
Áreas · cs.CL  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje

Compara preentrenamiento enmascarado y predicción causal. ¿Qué contexto observa cada posición?

Publicación no comprobada.

#### [RoBERTa: A Robustly Optimized BERT Pretraining Approach](https://arxiv.org/abs/1907.11692v1)

1907.11692v1 · Primer autor o colaboración · Yinhan Liu  
Áreas · cs.CL  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje

¿Se comparan arquitecturas o recetas de entrenamiento? Enumera tres variables que deben controlarse al contrastar con BERT.

Publicación no comprobada.

#### [Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906v3)

2004.04906v3 · Primer autor o colaboración · Vladimir Karpukhin  
Áreas · cs.CL  
Revisar antes · 3I Recuperación de información y recomendación, 36 Lenguaje natural y modelos de lenguaje

Compara recuperación por vectores y por coincidencia léxica. Diseña cinco consultas con paráfrasis.

Publicación no comprobada.

#### [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401v4)

2005.11401v4 · Primer autor o colaboración · Patrick Lewis  
Áreas · cs.CL, cs.LG  
Revisar antes · 3I Recuperación de información y recomendación, 36 Lenguaje natural y modelos de lenguaje

Distingue fallo de recuperación y fallo de generación. Diseña una evaluación con evidencias irrelevantes y con la fuente correcta.

[PDF p. 3 · §§2.1–2.4, recuperación y generación](https://arxiv.org/pdf/2005.11401v4#page=3)  
Aísla la etapa que elige el texto de la que redacta la respuesta. Contrasta con las métricas de la tabla 1 en la página 6.

Actas localizadas · [NeurIPS 2020 · Retrieval-Augmented Generation](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html).

#### [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685v2)

2106.09685v2 · Primer autor o colaboración · Edward J. Hu  
Áreas · cs.CL, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 21 Álgebra lineal y cálculo multivariable

¿Cuántos parámetros ahorra una actualización factorizada? Calcula dos rangos con la misma matriz.

[PDF p. 4 · §4.1, actualización de rango bajo](https://arxiv.org/pdf/2106.09685v2#page=4)  
Usa una matriz de d por k. Calcula dk frente a r(d+k) y distingue parámetros entrenables de la memoria de inferencia.

Publicación no comprobada.

#### [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361v1)

2001.08361v1 · Primer autor o colaboración · Jared Kaplan  
Áreas · cs.LG, stat.ML  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 22 Estadística inferencial

¿En qué intervalo de cómputo se ajusta la relación? Separa observación e inferencia fuera de muestra.

Publicación no comprobada.

#### [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556v1)

2203.15556v1 · Primer autor o colaboración · Jordan Hoffmann  
Áreas · cs.CL, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 2U Optimización e investigación de operaciones

Bajo un mismo presupuesto, ¿cómo cambia la relación datos-parámetros? Contrasta con la hipótesis del artículo de escalado anterior.

[PDF p. 8 · Tablas 2 y 3, asignación de cómputo](https://arxiv.org/pdf/2203.15556v1#page=8)  
Distingue estimaciones y mediciones. Elige un presupuesto y revisa la sensibilidad de las predicciones a la función de ajuste.

Publicación no comprobada.

#### [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155v1)

2203.02155v1 · Primer autor o colaboración · Long Ouyang  
Áreas · cs.CL, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 3N Procesos estocásticos y decisión, 2J Sociedad, ética, derecho y economía

¿Qué preferencias recoge el protocolo y cuáles quedan fuera? Separa los pasos de ajuste, recompensa y evaluación humana.

Publicación no comprobada.
