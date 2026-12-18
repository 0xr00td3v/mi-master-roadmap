---
id: cs-git-simulation
tipo: unidad
titulo: Simulación
orden: 7
procedencia: fuente
codigo: GIT-Simulation
correspondencias:
- CS2023 GIT-Simulation
relacionados: []
estado: sin-empezar
titulo_original: Simulation
---

# Simulación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Simulation "Simulation" · **Título original:** Simulation

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Implement algorithms for physical modeling of particle dynamics using simple Newtonian mechanics (e.g., Witkin & Kass, snakes and worms, symplectic Euler, Stormer/Verlet, or midpoint Euler methods) ^o01
2. Contrast the basic ideas behind fluid simulation methods for modeling ballistic trajectories (e.g., for splashes, dust, fire, or smoke). ^o02
3. Implement a smoke solver with user interaction. ^o03

## Temas

- Collision detection and response · *KA Core* ^t01
- Procedural animation using noise · *KA Core* ^t02
- Particle systems · *KA Core* ^t03
- Grid-based fluids · *KA Core* ^t04
- Heightfields · *KA Core* ^t05
- Rule-based systems (e.g., L-systems, space-colonizing systems, Game of Life) · *KA Core* ^t06

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Animation - Animación por computador]] · [[GIT-Immersion - Inmersión]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?

Convierte velocidad en desplazamiento durante un paso. Cambia solo la duración del paso y compara tiempos finales iguales.

**Si te atascas** · [[Atlas por capas#Derivada|Derivada]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-simulation --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Simulation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Para una velocidad constante de 3 m/s, ¿qué desplazamiento corresponde a un paso de 20 ms?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 3×0,020=0,06 m. Confundir milisegundos con segundos multiplica el resultado por mil.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-simulation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Simulación](https://es.wikipedia.org/wiki/Special:Search?search=Simulaci%C3%B3n) · Simulation · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Collision detection and response» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'derivada', 'nombre': 'Derivada', 'alias': ['derivadas', 'cálculo', 'diferenciación'], 'base': ['limite', 'fraccion'], 'ayuda': ['algebra', 'continuidad'], 'debajo': ['limite'], 'problema': '¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?', 'mecanismo': 'Toma el límite del cociente de incrementos con paso distinto de cero.', 'prueba': '¿Qué falla para el valor absoluto en cero?', 'contraste': 'Los cocientes laterales tienden a −1 y 1, sin derivada bilateral.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Derivada'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Rule-based systems (e.g., L-systems, space-colonizing systems, Game of Life)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
