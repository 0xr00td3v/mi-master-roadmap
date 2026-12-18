---
id: cs-git-interaction
tipo: unidad
titulo: Interacción
orden: 9
procedencia: fuente
codigo: GIT-Interaction
correspondencias:
- CS2023 GIT-Interaction
relacionados:
- cs-ai-nlp
- cs-sep-deia
- cs-spd-game
estado: sin-empezar
titulo_original: Interaction
---

# Interacción

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Interaction "Interaction" · **Título original:** Interaction

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Create a simple game that responds to single channel mouse and keyboard events. ^o01
2. Create a mobile app that responds to touch events. ^o02
3. Design and create an application that responds to different event triggers. None-core: ^o03
4. Assess the consistency or lack of consistency in cross-platform touch screen gestures. ^o04
5. Design and create an application that provides haptic feedback. ^o05
6. Write a program that is controlled by gestures. ^o06

## Temas

- Event Driven Programming · *KA Core* ^t01
- Graphical User Interface (Single Channel) · *KA Core* ^t02
- Accessibility · *KA Core* ^t03
- Gestural Interfaces · *Non-core* ^t04
- Haptic Interfaces · *Non-core* ^t05
- Multimodal Interfaces · *Non-core* ^t06
- Head-worn Interfaces · *Non-core* ^t07
- Natural Language Interfaces · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-NLP - Procesamiento del lenguaje natural]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SPD-Game - Plataformas de videojuegos]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Immersion - Inmersión]] · [[GIT-Image - Procesamiento de imágenes]]

**Entrada** · [[Álgebra lineal]]

### Prueba sin apuntes

Un elemento visual se desplaza pero el clic sigue activo en la ubicación anterior. ¿Qué revisarías?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Comprueba si dibujo y detección de entrada usan la misma transformación de coordenadas.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-interaction --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Interacción](https://es.wikipedia.org/wiki/Special:Search?search=Interacci%C3%B3n) · Interaction · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Event Driven Programming» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> Una coordenada adicional permite representar traslaciones por matrices.
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Natural Language Interfaces». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
