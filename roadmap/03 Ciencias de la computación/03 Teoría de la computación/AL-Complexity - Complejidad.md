---
id: cs-al-complexity
tipo: unidad
titulo: Complejidad
orden: 1
procedencia: fuente
codigo: AL-Complexity
correspondencias:
- CS2023 AL-Complexity
relacionados: []
estado: sin-empezar
titulo_original: Complexity
---

# Complejidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Teoría de la computación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AL (Algorithmic Foundations), unidad AL-Complexity "Complexity" · **Título original:** Complexity

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Prepare a presentation that explains to first year students the basic concepts of algorithmic complexity including best, average, and worst-case algorithm behavior, Big- O, Omega, and Theta notations, complexity classes, time and space tradeoffs, empirical measurement, and impact ^o01
2. Using examples, explain each of the foundational complexity classes in this unit. ^o02
3. For each foundational complexity class in this unit, explain an algorithm that demonstrates the associated runtime complexity. ^o03
4. For each algorithm in the AL-Foundational unit, explain its runtime complexity class and why it belongs to this class. ^o04
5. Informally evaluate the foundational complexity class of simple algorithms. ^o05
6. Given a problem to program for which there may be several algorithmic approaches, evaluate them and determine which are feasible, and select one that is optimal in implementation and run-time behavior. ^o06
7. Develop empirical studies to determine and validate hypotheses about the runtime complexity of various algorithms by running algorithms on input of various sizes and comparing actual performance to the theoretical analysis. ^o07
8. Explain examples that illustrate time-space tradeoffs of algorithms. ^o08
9. Explain how tree balance affects the efficiency of binary search tree operations. ^o09
10. Explain to a non-technical audience the significance of tractable versus intractable algorithms using an intuitive explanation of Big-O complexity. ^o10
11. Explain the significance of NP-Completeness. ^o11
12. Explain how NP-Hard is a lower bound and NP is an upper bound for NP-Completeness. ^o12

## Temas

- Complexity Analysis Framework · *CS Core* ^t01
- Asymptotic complexity analysis (average and worst-case bounds) · *CS Core* ^t02
- Empirical measurements of performance · *CS Core* ^t03
- Tractability and intractability · *CS Core* ^t04
- Time and space tradeoffs in algorithms · *CS Core* ^t05
- Little-o, Little-Omega, and Little Theta notations · *KA Core* ^t06
- Formal recursive analysis · *KA Core* ^t07
- Amortized analysis · *KA Core* ^t08
- Turing Machine-based models of complexity · *KA Core* ^t09

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Algorithms (Jeff Erickson)*, cap. 12: [NP-Hardness](https://jeffe.cs.illinois.edu/teaching/algorithms/book/12-nphard.pdf)

## Fuentes para investigar

- [[cook-1971|The complexity of theorem-proving procedures]] · acceso: restringido
- [[sipser3|Introduction to the theory of computation]] · acceso: restringido
- [[turing-1936|On Computable Numbers, with an Application to the Entscheidungsproblem]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AL-Models - Modelos computacionales y lenguajes formales]]

**Entrada** · [[Lógica y demostración]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Existe una receta mecánica para cada problema que se pueda formular con precisión? [[turing-1936|Lectura de contexto]]

**Idea de base** · ¿Cómo escribo pasos que cualquiera siga sin dudar y que terminen?

Define el tamaño de entrada y la operación contada. ¿Cómo cambia la interpretación si mides un entero por valor o por número de dígitos?

**Si te atascas** · [[algoritmo|Algoritmo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-al-complexity --niveles 1`.

**Para estudiar un tema concreto** · Define el modelo de cómputo y sus recursos. Distingue una instancia concreta de la afirmación sobre todas las entradas. Señala qué requeriría una demostración general. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AL-Complexity.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Si duplicas n, ¿cómo cambia el término dominante n² frente a n?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El cuadrático se multiplica por cuatro y el lineal por dos. No predice por sí solo el tiempo a tamaño pequeño.

Practica en la terminal con `python3 estudio.py examen --tema cs-al-complexity --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Complejidad](https://es.wikipedia.org/wiki/Special:Search?search=Complejidad) · Complexity · [[automata-finito|Autómata finito]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Complexity Analysis Framework» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Autómata finito
> {'id': 'algoritmo', 'nombre': 'Algoritmo', 'alias': ['algoritmos', 'procedimiento'], 'base': ['estado', 'logica'], 'ayuda': ['prueba'], 'debajo': ['estado', 'logica'], 'problema': '¿Cómo escribo pasos que cualquiera siga sin dudar y que terminen?', 'mecanismo': 'Especifica entrada, pasos y salida. En un cálculo total demuestra que siempre termina en su dominio.', 'prueba': 'Traza el algoritmo de Euclides para (21, 14) y explica por qué termina.', 'contraste': 'Desde un entero positivo impar nunca se alcanza cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Algoritmo', 'pendiente': False}
>
> Dos estados bastan para la paridad de unos. 101 termina en par.
>
> **Prueba** · Define la transición para cada bit y demuestra el invariante por inducción.
>
> **Lectura de contraste** · Sipser, Introduction to the Theory of Computation §1.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Turing Machine-based models of complexity». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CC](https://arxiv.org/list/cs.CC/recent) · [computational complexity](https://arxiv.org/search/?query=computational+complexity&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
