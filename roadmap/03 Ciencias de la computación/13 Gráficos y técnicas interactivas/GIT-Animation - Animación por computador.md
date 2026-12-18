---
id: cs-git-animation
tipo: unidad
titulo: Animación por computador
orden: 6
procedencia: fuente
codigo: GIT-Animation
correspondencias:
- CS2023 GIT-Animation
relacionados:
- cs-ai-robotics
- cs-sep-deia
- cs-sep-privacy
- cs-spd-robot
estado: sin-empezar
titulo_original: Computer Animation
---

# Animación por computador

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Animation "Computer Animation" · **Título original:** Computer Animation

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Using a simple open-source character model and rig, describe visually why each of the principles of animation is fundamental to realistic animation. ^o01
2. Compute the location and orientation of model parts using a forward kinematic approach. ^o02
3. Compute the orientation of articulated parts of a model from a location and orientation using an inverse kinematic approach. ^o03
4. Compare the tradeoffs in different representations of rotations. ^o04
5. Write a script that implements the spline interpolation method for producing in-between positions and orientations. ^o05
6. Deploy off-the-shelf animation software to construct, rig, and animate simple organic forms. ^o06

## Temas

- Principles of Animation: Squash and Stretch, Timing, Anticipation, Staging, Follow Through and Overlapping Action, Straight Ahead Action, and Pose-to-Pose Action, Slow In and Out, Arcs, Exaggeration, and · *KA Core* ^t01
- Types of animation · *KA Core* ^t02
- Key-frame animation · *KA Core* ^t03
- Forward and inverse kinematics · *KA Core* ^t04
- Skinning algorithms · *KA Core* ^t05
- Motion capture · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Robotics - Robótica]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SPD-Robot - Plataformas robóticas]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Shading - Sombreado y renderizado avanzado]] · [[GIT-Simulation - Simulación]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Dibuja posiciones clave con tiempos iguales y dos interpolaciones distintas. ¿Dónde difieren las velocidades?

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-animation --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Animation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Interpola linealmente entre las posiciones 2 y 10 al recorrer una cuarta parte del intervalo.

> [!tip]- Contrasta tu respuesta después de intentarlo
> 2+0,25×(10−2)=4. La velocidad es constante dentro del tramo.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-animation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Animación por computador](https://es.wikipedia.org/wiki/Special:Search?search=Animaci%C3%B3n%20por%20computador) · Computer Animation · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principles of Animation: Squash and Stretch, Timing, Anticipation, Staging, Follow Through and Overlapping Action, Straight Ahead Action, and Pose-to-Pose Action, Slow In and Out, Arcs, Exaggeration, and» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Motion capture». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
