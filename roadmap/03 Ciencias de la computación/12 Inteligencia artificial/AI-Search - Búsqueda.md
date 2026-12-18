---
id: cs-ai-search
tipo: unidad
titulo: Búsqueda
orden: 2
procedencia: fuente
codigo: AI-Search
correspondencias:
- CS2023 AI-Search
relacionados:
- cs-al-foundational
- cs-al-strategies
estado: sin-empezar
titulo_original: Search
---

# Búsqueda

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Search "Search" · **Título original:** Search

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Design the state space representation for a puzzle (e.g., N-queens or 3-jug problem) ^o01
2. Select and implement an appropriate uninformed search algorithm for a problem (e.g., tic-tac-toe), and characterize its time and space complexities. ^o02
3. Select and implement an appropriate informed search algorithm for a problem after designing a helpful heuristic function (e.g., a robot navigating a 2D gridworld). ^o03
4. Evaluate whether a heuristic for a given problem is admissible/can guarantee an optimal solution. ^o04
5. Apply minimax search in a two-player adversarial game (e.g., connect four), using heuristic evaluation at a particular depth to compute the scores to back up. [KA Core] ^o05
6. Design and implement a genetic algorithm solution to a problem. ^o06
7. Design and implement a simulated annealing schedule to avoid local minima in a problem. ^o07
8. Design and implement A*/beam search to solve a problem, and compare it against other search algorithms in terms of the solution cost, number of nodes expanded, etc. ^o08
9. Apply minimax search with alpha-beta pruning to prune search space in a two-player adversarial game (e.g., connect four). ^o09
10. Compare and contrast genetic algorithms with classic search techniques, explaining when it is most appropriate to use a genetic algorithm to learn a model versus other forms of optimization (e.g., gradient descent). ^o10
11. Compare and contrast various heuristic searches vis-a-vis applicability to a given problem. ^o11
12. ​​Model a logic or Sudoku puzzle as a constraint satisfaction problem, solve it with backtrack search, and determine how much arc consistency can reduce the search space. ^o12

## Temas

- State space representation of a problem · *CS Core* ^t01
- Uninformed graph search for problem solving · *CS Core* ^t02
- Heuristic graph search for problem solving · *CS Core* ^t03
- Space and time complexities of graph search algorithms · *CS Core* ^t04
- Bidirectional search · *KA Core* ^t05
- Beam search · *KA Core* ^t06
- Two-player adversarial games · *KA Core* ^t07
- Implementation of A* search · *KA Core* ^t08
- Constraint satisfaction · *KA Core* ^t09
- Understanding the search space · *Non-core* ^t10
- Local search · *Non-core* ^t11
- Tabu search · *Non-core* ^t12
- Variations on A* (IDA*, SMA*, RBFS) · *Non-core* ^t13
- Two-player adversarial games · *Non-core* ^t14
- Implementation of minimax search, beam search · *Non-core* ^t15
- Expectimax search (MDP-solving) and chance nodes · *Non-core* ^t16
- Stochastic search · *Non-core* ^t17

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[AL-Strategies - Estrategias algorítmicas]]

## Fuentes para investigar

- [[aima4|Artificial Intelligence: A Modern Approach]] · acceso: restringido
- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[d2l|Dive into Deep Learning]] · acceso: abierto
- [[goodfellow-dl|Deep Learning]] · acceso: abierto
- [[turing-1950|I.—COMPUTING MACHINERY AND INTELLIGENCE]] · acceso: restringido
- [[vaswani-2017|Attention Is All You Need]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AI-Introduction - Cuestiones fundamentales]] · [[AI-KRR - Representación del conocimiento y razonamiento]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Qué estructura representa una jerarquía sin ciclos?

Representa el mismo problema como árbol de caminos y grafo de estados. ¿Qué trabajo se repite al ignorar estados visitados?

**Si te atascas** · [[Atlas por capas#Árbol|Árbol]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-search --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Search.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Garantiza la búsqueda en anchura el camino de menor coste si las aristas tienen pesos distintos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Minimiza saltos, no coste arbitrario. Un tramo de coste 10 pierde frente a dos de coste 2.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-search --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Búsqueda](https://es.wikipedia.org/wiki/Special:Search?search=B%C3%BAsqueda) · Search · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «State space representation of a problem» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'arbol', 'nombre': 'Árbol', 'alias': ['árboles', 'estructura de datos'], 'base': ['grafo'], 'ayuda': ['orden'], 'debajo': ['grafo'], 'problema': '¿Qué estructura representa una jerarquía sin ciclos?', 'mecanismo': 'En un árbol no dirigido conexo y sin ciclos existe un camino simple único entre dos vértices.', 'prueba': '¿Qué crea una arista nueva entre vértices distintos que no eran vecinos?', 'contraste': 'Un ciclo al sumarla al camino anterior.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81rbol'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Stochastic search». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
