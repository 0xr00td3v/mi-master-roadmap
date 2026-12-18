---
id: cs-git-sep
tipo: unidad
titulo: Sociedad, ética y profesión en gráficos
orden: 12
procedencia: fuente
codigo: GIT-SEP
correspondencias:
- CS2023 GIT-SEP
relacionados:
- cs-sep-deia
- cs-sep-ip
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Society, Ethics, and the Profession
---

# Sociedad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-SEP "Society, Ethics, and the Profession" · **Título original:** Society, Ethics, and the Profession

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss the security issues inherent in location tags. ^o01
2. Describe the ethical pitfalls of facial recognition. Can facial recognition be used ethically? If so, how? ^o02
3. Discuss the copyright issues of using watermarked images to train a neural network. ^o03

## Temas

- Accessibility in immersive, interactive, and physical computing applications · *KA Core* ^t01
- Ethics/privacy in graphics applications. · *KA Core* ^t02
- Intellectual Property law as it relates to computer graphics and interactive techniques · *KA Core* ^t03
- Current and past contributors to the field · *KA Core* ^t04

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-IP - Propiedad intelectual]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Physical - Computación tangible y física]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Distingue imagen medida y reconstruida. ¿Qué transformación debes revelar para que el público interprete la evidencia?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-sep --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-SEP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo comunicar categorías de una figura a quien no distingue sus colores?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Añade patrones, formas o etiquetas y una descripción textual. Comprueba que siga siendo legible en gris.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-sep --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sociedad, ética y profesión en gráficos](https://es.wikipedia.org/wiki/Special:Search?search=Sociedad%2C%20%C3%A9tica%20y%20profesi%C3%B3n%20en%20gr%C3%A1ficos) · Society, Ethics, and the Profession · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Accessibility in immersive, interactive, and physical computing applications» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Current and past contributors to the field». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
