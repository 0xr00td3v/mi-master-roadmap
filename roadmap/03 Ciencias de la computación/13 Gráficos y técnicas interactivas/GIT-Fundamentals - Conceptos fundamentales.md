---
id: cs-git-fundamentals
tipo: unidad
titulo: Conceptos fundamentales
orden: 1
procedencia: fuente
codigo: GIT-Fundamentals
correspondencias:
- CS2023 GIT-Fundamentals
relacionados:
- cs-hci-user
- cs-sep-deia
- cs-sep-ip
- cs-sep-privacy
estado: sin-empezar
titulo_original: Fundamental Concepts
---

# Conceptos fundamentales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Fundamentals "Fundamental Concepts" · **Título original:** Fundamental Concepts

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify common uses of digital presentation to humans (e.g., computer graphics, sound). ^o01
2. Describe how analog signals can be reasonably represented by discrete samples, for example, how images can be represented by pixels. ^o02
3. Compute the memory requirement for storing a color image given its resolution. ^o03
4. Create a graphic depicting how the limits of human perception affect choices about the digital representation of analog signals. ^o04
5. Indicate when and why you should use each of the following common file formats: JPG, PNG, MP3, MP4, and GIF. ^o05
6. Describe color models and their use in graphics display devices. ^o06
7. Compute the memory requirements for a multi-second movie (lasting n seconds) displaying at a specific framerate (f frames per second) at a specified resolution (r pixels per frame) ^o07
8. Compare and contrast digital video to analog video. ^o08
9. Describe the basic process of producing continuous motion from a sequence of discrete frames (sometimes called flicker fusion ). ^o09
10. Describe a possible visual misrepresentation that could result from digitally sampling an analog world. ^o10
11. Compute memory space requirements based on resolution and color coding. ^o11
12. Compute time requirements based on refresh rates and rasterization techniques. ^o12

## Temas

- Uses of computer graphics and interactive techniques and their potential risks and abuses. · *CS Core* ^t01
- Graphic output · *CS Core* ^t02
- Human vision system · *CS Core* ^t03
- Standard image formats · *CS Core* ^t04
- Digitization of analog data · *CS Core* ^t05
- Color models: additive (RGB), subtractive (CMYK), and color perception (HSV) · *CS Core* ^t06
- Tradeoffs between storing image data and re-computing image data · *CS Core* ^t07
- Spatialization: coordinate systems, absolute and relative positioning · *CS Core* ^t08
- Animation as a sequence of still images · *CS Core* ^t09
- Applied interactive graphics (e.g., processing, python) · *KA Core* ^t10
- Display characteristics (protocols and ports) · *KA Core* ^t11

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-User - Comprender al usuario]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-IP - Propiedad intelectual]]
- [[SEP-Privacy - Privacidad y libertades civiles]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Visualization - Visualización]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo reunir cantidades que se combinan linealmente?

Dibuja coordenadas del objeto, cámara y pantalla. ¿Qué transformación pierde la profundidad?

**Si te atascas** · [[Atlas por capas#Vector|Vector]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-fundamentals --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Fundamentals.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En una imagen de 800 por 600 con cuatro bytes por píxel, ¿cuánta memoria plana necesitas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 800×600×4=1920000 bytes sin compresión ni relleno.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-fundamentals --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Conceptos fundamentales](https://es.wikipedia.org/wiki/Special:Search?search=Conceptos%20fundamentales) · Fundamental Concepts · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Uses of computer graphics and interactive techniques and their potential risks and abuses.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Display characteristics (protocols and ports)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
