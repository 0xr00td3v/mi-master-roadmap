---
id: cs-al-foundational
tipo: unidad
titulo: Estructuras de datos y algoritmos fundamentales
orden: 1
procedencia: fuente
codigo: AL-Foundational
correspondencias:
- CS2023 AL-Foundational
relacionados:
- cs-al-models
- cs-ar-quantum
- cs-fpl-oop
- cs-fpl-parallel
- cs-fpl-types
- cs-msf-discrete
- cs-pdc-algorithms
- cs-sdf-algorithms
- cs-sec-crypto
- cs-sep-sustainability
estado: sin-empezar
titulo_original: Foundational Data Structures and Algorithms
---

# Estructuras de datos y algoritmos fundamentales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Algoritmos y estructuras de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AL (Algorithmic Foundations), unidad AL-Foundational "Foundational Data Structures and Algorithms" · **Título original:** Foundational Data Structures and Algorithms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. For each ADT/Data-Structure in this unit a. Explain its definition, properties, representation(s), and associated ADT operations. b. Explain step-by-step how the ADT operations associated with the data structure transform it. ^o01
2. For each algorithm in this unit explain step-by-step how the algorithm operates. ^o02
3. For each algorithmic approach (e.g., sorting) in this unit apply a prototypical example of the approach (e.g., merge sort). ^o03
4. Given requirements for a problem, develop multiple solutions using various data structures and algorithms. Subsequently, evaluate the suitability, strengths, and weaknesses selecting an approach that best satisfies the requirements. ^o04
5. Explain how collision avoidance and collision resolution is handled in hash tables. ^o05
6. Explain factors beyond computational efficiency that influence the choice of algorithms, such as programming time, maintainability, and the use of application-specific patterns in the input data. ^o06
7. Explain the heap property and the use of heaps as an implementation of a priority queue. ^o07
8. For each of the algorithms and algorithmic approaches in the KA Core topics: a. Explain a prototypical example of the algorithm, and b. Explain step-by-step how the algorithm operates. ^o08
9. An appreciation of quantum computation and its application to certain problems. ^o09

## Temas

- Abstract Data Type (ADT) and operations on an ADT · *CS Core* ^t01
- Arrays · *CS Core* ^t02
- Records/Structs/Tuples and Objects · *CS Core* ^t03
- Linked lists (for historical reasons) · *CS Core* ^t04
- Stacks · *CS Core* ^t05
- Queues and deques · *CS Core* ^t06
- Hash tables/maps · *CS Core* ^t07
- Graphs (e.g., [un]directed, [a]cyclic, [un]connected, and [un]weighted) · *CS Core* ^t08
- Trees · *CS Core* ^t09
- Sets · *CS Core* ^t10
- Search algorithms · *CS Core* ^t11
- Sorting algorithms (e.g., stable, unstable) · *CS Core* ^t12
- Graph algorithms · *CS Core* ^t13
- Sorting algorithms · *KA Core* ^t14
- Graph algorithms · *KA Core* ^t15
- Matching · *KA Core* ^t16
- Cryptography algorithms (e.g., SHA-256) · *Non-core* ^t17
- Parallel algorithms · *Non-core* ^t18
- Consensus algorithms (e.g., Blockchain) · *Non-core* ^t19
- Quantum computing algorithms · *Non-core* ^t20
- Fast-Fourier Transform (FFT) algorithm · *Non-core* ^t21
- Differential evolution algorithm · *Non-core* ^t22

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[AR-Quantum - Arquitecturas cuánticas]]
- [[FPL-OOP - Programación orientada a objetos]]
- [[FPL-Parallel - Programación paralela y distribuida]]
- [[FPL-Types - Sistemas de tipos]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]
- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]
- [[SDF-Algorithms - Algoritmos en la programación básica]]
- [[SEC-Crypto - Criptografía]]
- [[SEP-Sustainability - Sostenibilidad]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Algorithms (Jeff Erickson)*, cap. 5: [Basic Graph Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/book/05-graphs.pdf)
- *Algorithms (Jeff Erickson)*, cap. 6: [Depth-First Search](https://jeffe.cs.illinois.edu/teaching/algorithms/book/06-dfs.pdf)
- *Algorithms (Jeff Erickson)*, cap. 7: [Minimum Spanning Trees](https://jeffe.cs.illinois.edu/teaching/algorithms/book/07-mst.pdf)
- *Algorithms (Jeff Erickson)*, cap. 8: [Shortest Paths](https://jeffe.cs.illinois.edu/teaching/algorithms/book/08-sssp.pdf)
- *Algorithms (Jeff Erickson)*, cap. 9: [All-Pairs Shortest Paths](https://jeffe.cs.illinois.edu/teaching/algorithms/book/09-apsp.pdf)

## Fuentes para investigar

- [[clrs4|Introduction to Algorithms]] · acceso: restringido
- [[erickson-algorithms|Algorithms by Jeff Erickson]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AL-Strategies - Estrategias algorítmicas]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos métodos devuelven lo mismo para diez fichas, ¿cómo anticipar cuál sigue siendo viable para diez millones? [[clrs4|Lectura de contexto]]

**Idea de base** · ¿Cómo descartar candidatos sin visitarlos todos?

Dibuja las comparaciones de una búsqueda lineal y una binaria sobre las mismas ocho claves. Identifica la propiedad que autoriza descartar la mitad.

**Si te atascas** · [[Atlas por capas#Orden|Orden]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-al-foundational --niveles 1`.

**Para estudiar un tema concreto** · Fija el tamaño de entrada y la operación que vas a contar. Traza un caso mínimo y uno desfavorable. Justifica una propiedad que conserve cada paso. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AL-Foundational.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Inserta A, B y C. ¿Qué devuelve la primera extracción en pila y en cola?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La pila devuelve C por orden inverso. La cola devuelve A por orden de llegada.

Practica en la terminal con `python3 estudio.py examen --tema cs-al-foundational --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estructuras de datos y algoritmos fundamentales](https://es.wikipedia.org/wiki/Special:Search?search=Estructuras%20de%20datos%20y%20algoritmos%20fundamentales) · Foundational Data Structures and Algorithms · [[Def · Invariante|Invariante]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Abstract Data Type (ADT) and operations on an ADT» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Invariante
> {'id': 'orden', 'nombre': 'Orden', 'alias': ['comparación', 'orden total'], 'base': ['relacion'], 'ayuda': ['prueba'], 'debajo': ['relacion'], 'problema': '¿Cómo descartar candidatos sin visitarlos todos?', 'mecanismo': 'Un orden total permite comparar cada pareja con una regla consistente.', 'prueba': '¿Ser de la misma edad ordena a las personas sin empates?', 'contraste': 'No. Para distinguir identidades necesitas una regla de desempate.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Orden'}
>
> Tras procesar 2 y 5, el máximo parcial es 5. Añadir 1 conserva el máximo.
>
> **Prueba** · Prueba datos negativos y explica por qué iniciar el máximo en cero falla.
>
> **Lectura de contraste** · MIT 6.006, clase 2, Data Structures. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Differential evolution algorithm». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DS](https://arxiv.org/list/cs.DS/recent) · [cache efficient algorithms](https://arxiv.org/search/?query=cache+efficient+algorithms&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
