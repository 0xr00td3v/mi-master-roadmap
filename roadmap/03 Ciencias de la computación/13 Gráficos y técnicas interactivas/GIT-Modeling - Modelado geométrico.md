---
id: cs-git-modeling
tipo: unidad
titulo: Modelado geométrico
orden: 4
procedencia: fuente
codigo: GIT-Modeling
correspondencias:
- CS2023 GIT-Modeling
relacionados:
- cs-spd-game
estado: sin-empezar
titulo_original: Geometric Modeling
---

# Modelado geométrico

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Modeling "Geometric Modeling" · **Título original:** Geometric Modeling

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Contrast representing curves and surfaces in both implicit and parametric forms. ^o01
2. Create simple polyhedral models by surface tessellation. ^o02
3. Create a mesh representation from an implicit surface. ^o03
4. Create a fractal model or terrain using a procedural method. ^o04
5. Create a mesh from data points acquired with a laser scanner. ^o05
6. Create CSG models from simple primitives, such as cubes and quadric surfaces. ^o06
7. Contrast modeling approaches with respect to space and time complexity and quality of image. ^o07

## Temas

- Basic geometric operations such as intersection calculation and proximity tests on 2D objects · *KA Core* ^t01
- Surface representation/model · *KA Core* ^t02
- Volumetric representation/model · *KA Core* ^t03
- Procedural representation/model · *KA Core* ^t04
- Multi-resolution modeling · *KA Core* ^t05
- Reconstruction, e.g., 3D scanning, photogrammetry · *KA Core* ^t06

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

[[Seminarios por área]] · [[GIT-Rendering - Renderizado aplicado]] · [[GIT-Shading - Sombreado y renderizado avanzado]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo reunir cantidades que se combinan linealmente?

Aproxima una curva por segmentos. Define un criterio de error que justifique añadir un vértice.

**Si te atascas** · [[Atlas por capas#Vector|Vector]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-modeling --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Modeling.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuántos triángulos hacen falta para representar las seis caras planas de un cubo sin subdivisiones adicionales?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Dos por cuadrado, doce en total. Hay varias diagonales posibles.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-modeling --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelado geométrico](https://es.wikipedia.org/wiki/Special:Search?search=Modelado%20geom%C3%A9trico) · Geometric Modeling · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic geometric operations such as intersection calculation and proximity tests on 2D objects» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'vector', 'nombre': 'Vector', 'alias': ['vectores', 'álgebra lineal'], 'base': ['suma'], 'ayuda': ['algebra'], 'debajo': ['suma'], 'problema': '¿Cómo reunir cantidades que se combinan linealmente?', 'mecanismo': 'En el plano suma pares por componentes y escala ambas con el mismo número. Una base permite asignar coordenadas.', 'prueba': '¿Cambiar la base cambia el desplazamiento físico?', 'contraste': 'Cambia los números que lo representan, manteniendo el vector.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Vector'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Reconstruction, e.g., 3D scanning, photogrammetry». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
