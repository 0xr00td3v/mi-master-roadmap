---
id: cs-al-strategies
tipo: unidad
titulo: Estrategias algorítmicas
orden: 2
procedencia: fuente
codigo: AL-Strategies
correspondencias:
- CS2023 AL-Strategies
relacionados: []
estado: sin-empezar
titulo_original: Algorithmic Strategies
---

# Estrategias algorítmicas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Algoritmos y estructuras de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AL (Algorithmic Foundations), unidad AL-Strategies "Algorithmic Strategies" · **Título original:** Algorithmic Strategies

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. For each of the paradigms in this unit, a. Explain its definitional characteristics, b. Explain an example that demonstrates the paradigm including how this example satisfies the paradigm s characteristics. ^o01
2. For each of the algorithms in the AL-Foundational unit, explain the paradigm used by the algorithm and how it exemplifies this paradigm. ^o02
3. Given an algorithm, explain the paradigm used by the algorithm and how it exemplifies this paradigm. ^o03
4. Give a real-world problem, evaluate appropriate algorithmic paradigms and algorithms from these paradigms that address the problem including evaluating the tradeoffs among the paradigms and algorithms selected. ^o04
5. Give examples of iterative and recursive algorithms that solve the same problem, explain the benefits and disadvantages of each approach. ^o05
6. Evaluate whether a greedy approach leads to an optimal solution. ^o06
7. Explain various approaches for addressing computational problems whose algorithmic solutions are exponential. ^o07

## Temas

- Paradigms · *CS Core* ^t01
- Handling exponential growth (e.g., heuristic A*, branch-and-bound, backtracking) · *CS Core* ^t02
- Iteration vs recursion (e.g., factorial, tree search) · *CS Core* ^t03
- Paradigms · *KA Core* ^t04
- Quantum computing · *Non-core* ^t05

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Algorithms (Jeff Erickson)*, cap. 1: [Recursion](https://jeffe.cs.illinois.edu/teaching/algorithms/book/01-recursion.pdf)
- *Algorithms (Jeff Erickson)*, cap. 2: [Backtracking](https://jeffe.cs.illinois.edu/teaching/algorithms/book/02-backtracking.pdf)
- *Algorithms (Jeff Erickson)*, cap. 3: [Dynamic Programming](https://jeffe.cs.illinois.edu/teaching/algorithms/book/03-dynprog.pdf)
- *Algorithms (Jeff Erickson)*, cap. 4: [Greedy Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/04-greedy.pdf)

## Fuentes para investigar

- [[clrs4|Introduction to Algorithms]] · acceso: restringido
- [[erickson-algorithms|Algorithms by Jeff Erickson]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]] · [[AL-SEP - Sociedad, ética y profesión en algoritmia]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos métodos devuelven lo mismo para diez fichas, ¿cómo anticipar cuál sigue siendo viable para diez millones? [[clrs4|Lectura de contexto]]

**Idea de base** · ¿Cómo justificar una conclusión para todos los casos?

Separa la intuición voraz de una justificación. Busca un conjunto de monedas que permita resolver localmente cada paso y falle globalmente.

**Si te atascas** · [[Atlas por capas#Demostración|Demostración]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-al-strategies --niveles 1`.

**Para estudiar un tema concreto** · Fija el tamaño de entrada y la operación que vas a contar. Traza un caso mínimo y uno desfavorable. Justifica una propiedad que conserve cada paso. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AL-Strategies.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Con monedas 1, 3 y 4, ¿es óptimo tomar siempre la mayor para formar 6?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El método voraz da 4+1+1. Dos monedas de 3 mejoran la solución.

Practica en la terminal con `python3 estudio.py examen --tema cs-al-strategies --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estrategias algorítmicas](https://es.wikipedia.org/wiki/Special:Search?search=Estrategias%20algor%C3%ADtmicas) · Algorithmic Strategies · [[Def · Invariante|Invariante]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Paradigms» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Invariante
> {'id': 'prueba', 'nombre': 'Demostración', 'alias': ['prueba matemática', 'teorema'], 'base': ['imp', 'axioma'], 'ayuda': ['conjunto', 'contraejemplo'], 'debajo': ['imp', 'axioma'], 'problema': '¿Cómo justificar una conclusión para todos los casos?', 'mecanismo': 'Separa definiciones, axiomas y pasos permitidos. Una deducción preserva verdad bajo sus hipótesis.', 'prueba': '¿Bastan cien ejemplos para todo natural?', 'contraste': 'Faltan los demás casos o un argumento que los cubra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Demostraci%C3%B3n'}
>
> Tras procesar 2 y 5, el máximo parcial es 5. Añadir 1 conserva el máximo.
>
> **Prueba** · Prueba datos negativos y explica por qué iniciar el máximo en cero falla.
>
> **Lectura de contraste** · MIT 6.006, clase 2, Data Structures. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Quantum computing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DS](https://arxiv.org/list/cs.DS/recent) · [cache efficient algorithms](https://arxiv.org/search/?query=cache+efficient+algorithms&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
