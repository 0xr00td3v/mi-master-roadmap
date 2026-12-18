---
id: cs-git-image
tipo: unidad
titulo: Procesamiento de imágenes
orden: 10
procedencia: fuente
codigo: GIT-Image
correspondencias:
- CS2023 GIT-Image
relacionados:
- cs-ai-ml
- cs-ai-vision
- cs-spd-interactive
estado: sin-empezar
titulo_original: Image Processing
---

# Procesamiento de imágenes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Image "Image Processing" · **Título original:** Image Processing

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Write a program that uses dilation and erosion to smooth the edges of a binary image. ^o01
2. Manipulating the hue of an image. ^o02
3. Write a program that applies a high-pass filter to an image. (The advanced variation would be to filter an image using a high-pass filter in the frequency domain.) ^o03
4. Write a program that restores missing parts of an image using an in-paint algorithm (e.g., Poisson image editing) ^o04
5. Assess the results of selectively filtering an image in the frequency domain. ^o05

## Temas

- Morphological operations · *KA Core* ^t01
- Color histograms · *KA Core* ^t02
- Image enhancement · *KA Core* ^t03
- Image restoration · *KA Core* ^t04
- Image coding · *KA Core* ^t05
- Connections to deep learning (e.g., Convolutional Neural Networks) · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-ML - Aprendizaje automático]]
- [[AI-Vision - Percepción y visión por computador]]
- [[SPD-Interactive - Plataformas de computación interactiva]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Interaction - Interacción]] · [[GIT-Physical - Computación tangible y física]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Qué información sobrevive al medir en instantes separados?

Reduce una cuadrícula alternante a la mitad. Compara seleccionar muestras con promediar antes de reducir.

**Si te atascas** · [[Atlas por capas#Muestreo|Muestreo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-image --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Image.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Aplica una media de tres muestras a 0, 90 y 0. ¿Qué ocurre con el pico?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La salida central es 30. El suavizado reduce picos y puede borrar detalles.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-image --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Procesamiento de imágenes](https://es.wikipedia.org/wiki/Special:Search?search=Procesamiento%20de%20im%C3%A1genes) · Image Processing · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Morphological operations» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'muestreo', 'nombre': 'Muestreo', 'alias': ['sampling'], 'base': ['onda'], 'ayuda': ['funcion'], 'debajo': ['onda'], 'problema': '¿Qué información sobrevive al medir en instantes separados?', 'mecanismo': 'Una señal continua produce una sucesión. Distintas señales pueden coincidir en cada muestra.', 'prueba': '¿Qué ves al medir un seno puro en cada periodo empezando por cero?', 'contraste': 'Solo ceros. Las muestras también serían compatibles con silencio.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestreo'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Connections to deep learning (e.g., Convolutional Neural Networks)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
