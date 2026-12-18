---
id: cs-git-rendering
tipo: unidad
titulo: Renderizado aplicado
orden: 3
procedencia: fuente
codigo: GIT-Rendering
correspondencias:
- CS2023 GIT-Rendering
relacionados:
- cs-spd-game
estado: sin-empezar
titulo_original: Applied Rendering and Techniques
---

# Renderizado aplicado

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Rendering "Applied Rendering and Techniques" · **Título original:** Applied Rendering and Techniques

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe and illustrate the light transport problem (i.e., light is emitted, scatters around the scene, and is measured by the eye). ^o01
2. Describe the basic rendering pipeline. ^o02
3. Compare and contrast how forward and backwards rendering factor into the graphics pipeline. ^o03
4. Create a program to display 2D shapes in a window. ^o04
5. Create a program to display 3D models. ^o05
6. Produce linear perspective from similar triangles by converting points (x, y, z) to points (x/z, y/z, 1). ^o06
7. Compute two-dimensional and 3-dimensional points by applying affine transformations. ^o07
8. Indicate the changes required to extend 2D transformation operations to handle transformations in 3D. ^o08
9. Define texture mapping, sampling, and anti-aliasing, and describe examples of each. ^o09
10. Compare ray tracing and rasterization for the visibility problem. ^o10
11. Construct a program that performs transformation and clipping operations on simple two-dimensional shapes. ^o11
12. Implement a simple real-time renderer using a rasterization API (e.g., OpenGL, webGL) using vertex buffers and shaders. ^o12

## Temas

- Object and scene modeling · *KA Core* ^t01
- Camera and projection modeling · *KA Core* ^t02
- Radiometry and light models · *KA Core* ^t03
- Rendering · *KA Core* ^t04

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SPD-Game - Plataformas de videojuegos]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Visualization - Visualización]] · [[GIT-Modeling - Modelado geométrico]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Sigue un triángulo desde vértices continuos hasta centros de píxeles. ¿Dónde aparece la discretización?

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-rendering --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Rendering.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos fragmentos opacos cubren el mismo píxel. ¿Cómo decide el búfer de profundidad cuál queda?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Compara la profundidad almacenada con la entrante según la convención y conserva la más cercana.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-rendering --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Renderizado aplicado](https://es.wikipedia.org/wiki/Special:Search?search=Renderizado%20aplicado) · Applied Rendering and Techniques · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Object and scene modeling» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Rendering». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
