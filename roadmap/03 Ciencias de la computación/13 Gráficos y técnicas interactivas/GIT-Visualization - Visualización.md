---
id: cs-git-visualization
tipo: unidad
titulo: Visualización
orden: 2
procedencia: fuente
codigo: GIT-Visualization
correspondencias:
- CS2023 GIT-Visualization
relacionados: []
estado: sin-empezar
titulo_original: Visualization
---

# Visualización

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Visualization "Visualization" · **Título original:** Visualization

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compare and contrast data visualization and information visualization. ^o01
2. Deploy basic algorithms for visualization. ^o02
3. Compare the tradeoffs of visualization algorithms in terms of accuracy and performance. ^o03
4. Design a suitable visualization for a particular combination of data characteristics, application tasks, and audience. ^o04
5. Analyze the effectiveness of a given visualization for a particular task. ^o05
6. Design a process to evaluate the utility of a visualization algorithm or system. ^o06
7. Identify a variety of applications of visualization including representations of scientific, medical, and mathematical data; flow visualization; and spatial analysis. ^o07

## Temas

- Scientific Data Visualization and Information Visualization · *KA Core* ^t01
- Visualization techniques · *KA Core* ^t02
- Visualization pipeline · *KA Core* ^t03
- Common data formats (e.g., HDF, netCDF, geotiff, GeoJSON, shape files, raw binary, JSON, CSV, plain text) · *KA Core* ^t04
- High-dimensional data handling techniques · *KA Core* ^t05
- Perceptual and cognitive foundations that drive visual abstractions. · *KA Core* ^t06
- Design and evaluation of visualizations · *KA Core* ^t07

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Fundamentals - Conceptos fundamentales]] · [[GIT-Rendering - Renderizado aplicado]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Representa los mismos datos con dos orígenes de eje. ¿Qué inferencia visual cambia sin cambiar los valores?

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-visualization --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Visualization.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué un eje vertical que empieza en 99 puede exagerar la diferencia entre 100 y 101 en barras?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las alturas visibles quedan en proporción uno a dos. Muestra el origen o cambia a un gráfico de puntos con escala explícita.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-visualization --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Visualización](https://es.wikipedia.org/wiki/Special:Search?search=Visualizaci%C3%B3n) · Visualization · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Scientific Data Visualization and Information Visualization» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Design and evaluation of visualizations». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
