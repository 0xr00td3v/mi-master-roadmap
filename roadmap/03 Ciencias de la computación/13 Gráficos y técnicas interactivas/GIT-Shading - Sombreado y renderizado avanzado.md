---
id: cs-git-shading
tipo: unidad
titulo: Sombreado y renderizado avanzado
orden: 5
procedencia: fuente
codigo: GIT-Shading
correspondencias:
- CS2023 GIT-Shading
relacionados:
- cs-ar-heterogeneity
- cs-hci-accessibility
- cs-sep-deia
estado: sin-empezar
titulo_original: Shading and Advanced Rendering
---

# Sombreado y renderizado avanzado

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Shading "Shading and Advanced Rendering" · **Título original:** Shading and Advanced Rendering

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe how an algorithm estimates a solution to the rendering equation. ^o01
2. Discuss the properties of a rendering algorithm (e.g., complete, consistent, and unbiased). ^o02
3. Analyze the bandwidth and computation demands of a simple shading algorithm. ^o03
4. Implement a non-trivial shading algorithm (e.g., toon shading, cascaded shadow maps) under a rasterization API. ^o04
5. State how a particular artistic technique might be implemented in a renderer. ^o05
6. Describe how one might recognize the shading techniques used to create a particular image. ^o06
7. Write a program that implements any of the specified graphics techniques using a primitive graphics system at the individual pixel level. ^o07
8. Write a ray tracer for scenes using a simple (e.g., Phong s) Bidirectional Reflection Distribution Function (BRDF) plus reflection and refraction. ^o08

## Temas

- Solutions and approximations to the rendering equation, for example · *KA Core* ^t01
- Time (motion blur), lens position (focus), and continuous frequency (color) and their impact on rendering · *KA Core* ^t02
- Shadow mapping · *KA Core* ^t03
- Occlusion culling · *KA Core* ^t04
- Bidirectional Scattering Distribution function (BSDF) theory and microfacets · *KA Core* ^t05
- Subsurface scattering · *KA Core* ^t06
- Area light sources · *KA Core* ^t07
- Hierarchical depth buffering · *KA Core* ^t08
- Image-based rendering · *KA Core* ^t09
- Non-photorealistic rendering · *KA Core* ^t10
- Realtime rendering · *KA Core* ^t11
- GPU architecture · *KA Core* ^t12
- Human visual systems including adaptation to light, sensitivity to noise, and flicker fusion · *KA Core* ^t13

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Heterogeneity - Arquitecturas heterogéneas]]
- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Modeling - Modelado geométrico]] · [[GIT-Animation - Animación por computador]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo llevar la cuenta de cambios físicos distintos?

Separa luz incidente, material y dirección de observación. ¿Qué combinaciones pueden producir el mismo brillo aparente?

**Si te atascas** · [[Atlas por capas#Energía|Energía]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-shading --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Shading.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué ocurre con la componente difusa de Lambert si la luz es perpendicular a la normal?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El producto escalar es cero, de modo que la contribución difusa directa de esa luz se anula.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-shading --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sombreado y renderizado avanzado](https://es.wikipedia.org/wiki/Special:Search?search=Sombreado%20y%20renderizado%20avanzado) · Shading and Advanced Rendering · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Solutions and approximations to the rendering equation, for example» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'energia', 'nombre': 'Energía', 'alias': ['trabajo mecánico'], 'base': ['medida', 'modelo'], 'ayuda': ['integral'], 'debajo': ['medida'], 'problema': '¿Cómo llevar la cuenta de cambios físicos distintos?', 'mecanismo': 'Elige el sistema y registra almacenamiento y transferencias. Una fuerza constante en la dirección del desplazamiento realiza trabajo igual a fuerza por distancia.', 'prueba': '¿Pierde energía total un péndulo ideal aislado al subir?', 'contraste': 'Disminuye la cinética y aumenta la potencial en el sistema péndulo y Tierra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Energ%C3%ADa'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Human visual systems including adaptation to light, sensitivity to noise, and flicker fusion». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
