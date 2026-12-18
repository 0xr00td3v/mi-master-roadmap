---
id: cs-git-immersion
tipo: unidad
titulo: Inmersión
orden: 8
procedencia: fuente
codigo: GIT-Immersion
correspondencias:
- CS2023 GIT-Immersion
relacionados:
- cs-hci-accessibility
- cs-hci-design
- cs-sep-deia
- cs-spd-game
- cs-spd-mobile
estado: sin-empezar
titulo_original: Immersion
---

# Inmersión

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Immersion "Immersion" · **Título original:** Immersion

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Create a stereoscopic image. ^o01
2. Design and write an AR or VR application. ^o02
3. Summarize the pros and cons of different types of viewer tracking. ^o03
4. Compare and contrast the differences between geometry- and image-based virtual reality. ^o04
5. Analyze the design issues of user action synchronization and data consistency in a networked environment. ^o05
6. Create the specifications for an augmented reality application to be used by surgeons in the operating room. ^o06
7. Assess an immersive application s accessibility (See also: HCI-Accessibility, SEP-DEIA) ^o07
8. Identify the most important technical characteristics of a VR system/application that should be controlled to avoid motion sickness and explain why. ^o08

## Temas

- Immersion levels (i.e., Virtual Reality (VR), Augmented Reality (AR), and Mixed Reality (MR)) · *KA Core* ^t01
- Definitions of and distinctions between immersion and presence · *KA Core* ^t02
- 360 Video · *KA Core* ^t03
- Stereoscopic display · *KA Core* ^t04
- Viewer tracking · *KA Core* ^t05
- Time-critical rendering to achieve optimal Motion To Photon (MTP) latency · *KA Core* ^t06
- Distributed VR, collaboration over computer network · *KA Core* ^t07
- Presence and factors that impact level of immersion · *KA Core* ^t08
- 3D interaction · *KA Core* ^t09
- Applications in medicine, simulation, training, and visualization · *KA Core* ^t10
- Safety in immersive applications · *KA Core* ^t11

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[HCI-Design - Diseño de sistemas interactivos]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SPD-Game - Plataformas de videojuegos]]
- [[SPD-Mobile - Plataformas móviles]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Simulation - Simulación]] · [[GIT-Interaction - Interacción]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Traza desde un giro de cabeza hasta el cambio en pantalla. Localiza qué medida requiere relojes comparables.

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-immersion --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Immersion.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué medir la latencia entre mover la cabeza y actualizar la imagen en realidad virtual?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Un desfase entre movimiento percibido y visualizado puede causar incomodidad aun con buena resolución.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-immersion --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Inmersión](https://es.wikipedia.org/wiki/Special:Search?search=Inmersi%C3%B3n) · Immersion · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Immersion levels (i.e., Virtual Reality (VR), Augmented Reality (AR), and Mixed Reality (MR))» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Safety in immersive applications». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
