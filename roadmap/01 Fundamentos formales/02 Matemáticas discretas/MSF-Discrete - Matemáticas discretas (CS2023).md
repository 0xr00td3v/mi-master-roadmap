---
id: cs-msf-discrete
tipo: unidad
titulo: Matemáticas discretas (CS2023)
orden: 1
procedencia: fuente
codigo: MSF-Discrete
correspondencias:
- CS2023 MSF-Discrete
relacionados: []
estado: sin-empezar
titulo_original: Discrete Mathematics
---

# Matemáticas discretas (CS2023)

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas discretas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área MSF (Mathematical and Statistical Foundations), unidad MSF-Discrete "Discrete Mathematics" · **Título original:** Discrete Mathematics

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Sets, Relations, and Functions, Cardinality a. Explain with examples the basic terminology of functions, relations, and sets. b. Perform the operations associated with sets, functions, and relations. c. Relate practical examples to the appropriate set, ^o01
2. Recursive mathematical definitions a. Apply recursive definitions of sequences or structures (e.g., Fibonacci numbers, linked lists, parse trees, fractals). b. Formulate inductive proofs of statements about recursive definitions. ^o02
3. Proof Techniques a. Identify the proof technique used in a given proof. b. Outline the basic structure of each proof technique (direct proof, proof by contradiction, and induction) described in this unit. c. Apply each of the proof techniques (direct proof, proof ^o03
4. Permutations, combinations, and counting a. Apply counting arguments, including sum and product rules, inclusion-exclusion principle, and arithmetic/geometric progressions. b. Apply the pigeonhole principle in the context of a ^o04
5. Modular arithmetic a. Perform computations involving modular arithmetic. b. Explain the notion of the greatest common divisor and apply Euclid's algorithm to compute it. ^o05
6. Logic a. Convert logical statements from informal language to propositional and predicate logic expressions. b. Apply formal methods of symbolic propositional and predicate logic, such as calculating validity of formulae, computing normal ^o06
7. Graphs a. Illustrate by example the basic terminology of graph theory, and some of the properties and special cases of types of graphs, including trees. b. Demonstrate different traversal methods for trees and graphs, including pre-, post-, and in-order traversal of trees, along with ^o07

## Temas

- Sets, relations, functions, cardinality · *CS Core* ^t01
- Recursive mathematical definitions · *CS Core* ^t02
- Proof techniques (induction, proof by contradiction) · *CS Core* ^t03
- Permutations, combinations, counting, pigeonhole principle · *CS Core* ^t04
- Modular arithmetic · *CS Core* ^t05
- Logic: truth tables, connectives (operators), inference rules, formulas, normal forms, simple predicate logic · *CS Core* ^t06
- Graphs: basic definitions · *CS Core* ^t07
- Order notation · *CS Core* ^t08

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.3 - Conjuntos, relaciones y funciones]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si contamos configuraciones, ¿cómo asegurarnos de no omitir ni duplicar una sola sin enumerarlas todas? [[lehman-mcs|Lectura de contexto]]

**Idea de base** · ¿Qué significa agrupar sin atender al orden?

Dibuja todas las selecciones de tres fichas. Explica por qué añadir una cuarta duplica el total, incluida la selección vacía.

**Si te atascas** · [[Atlas por capas#Conjunto|Conjunto]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-msf-discrete --niveles 1`.

**Para estudiar un tema concreto** · Dibuja todos los casos para un conjunto de tres elementos. Justifica qué hace distintas dos configuraciones. Repite permitiendo repeticiones o cambiando el orden. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MSF-Discrete.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Puede un grafo simple no dirigido tener grados 3, 2, 2 y 2?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La suma 9 es impar y cada arista aporta dos al total. Es imposible.

Practica en la terminal con `python3 estudio.py examen --tema cs-msf-discrete --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Matemáticas discretas (CS2023)](https://es.wikipedia.org/wiki/Special:Search?search=Matem%C3%A1ticas%20discretas%20%28CS2023%29) · Discrete Mathematics · [[Def · Conteo|Conteo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Sets, relations, functions, cardinality» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conteo
> {'id': 'conjunto', 'nombre': 'Conjunto', 'alias': ['conjuntos'], 'base': ['objeto'], 'ayuda': ['logica'], 'debajo': ['objeto'], 'problema': '¿Qué significa agrupar sin atender al orden?', 'mecanismo': 'La pertenencia determina la igualdad de conjuntos. Enumerar dos veces un miembro no cambia el conjunto.', 'prueba': '¿Qué se pierde al convertir una lista en conjunto?', 'contraste': 'Multiplicidades y orden de aparición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Conjunto'}
>
> Dos camisas y tres pantalones producen seis pares. Si se prohíbe un par quedan cinco.
>
> **Prueba** · Enumera las cadenas de cuatro bits sin dos unos consecutivos y deduce una recurrencia.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, Counting Rules. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Order notation». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CO](https://arxiv.org/list/math.CO/recent) · [graph enumeration](https://arxiv.org/search/?query=graph+enumeration&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
