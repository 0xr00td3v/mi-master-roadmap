---
id: cs-msf-linear
tipo: unidad
titulo: Álgebra lineal (CS2023)
orden: 1
procedencia: fuente
codigo: MSF-Linear
correspondencias:
- CS2023 MSF-Linear
relacionados: []
estado: sin-empezar
titulo_original: Linear Algebra
---

# Álgebra lineal (CS2023)

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Álgebra lineal]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área MSF (Mathematical and Statistical Foundations), unidad MSF-Linear "Linear Algebra" · **Título original:** Linear Algebra

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Vectors: definitions, vector operations, geometric interpretation, angles a. Describe algebraic and geometric representations of vectors in Rn and their operations, including addition, scalar multiplication, and dot product. ^o01
2. Matrices, matrix-vector equation, geometric interpretation, geometric transformations with matrices a. Perform common matrix operations, such as addition, scalar multiplication, multiplication, and transposition. b. Relate a matrix to a homogeneous system of linear ^o02
3. Solving equations, row-reduction a. Formulate, solve, apply, and interpret properties of linear systems. b. Perform row operations on a matrix. c. Relate an augmented matrix to a system of linear equations. d. Solve linear systems of equations using the language of ^o03
4. Linear independence, span, basis a. Define subspace of a vector space. b. List examples of subspaces of a vector space. c. Recognize and use basic properties of subspaces and vector spaces. d. Determine if specific subsets of a vector space are ^o04
5. Orthogonality, projection, least-squares, orthogonal bases a. Explain the Gram-Schmidt orthogonalization process. b. Define orthogonal projections. c. Define orthogonal complements. d. Compute the orthogonal projection of a vector onto a ^o05
6. Linear combinations of polynomials, Bezier curves a. Identify polynomials as generalized vectors. b. Explain linear combinations of basic polynomials. c. Describe orthogonality for polynomials. d. Distinguish between basic polynomials and Bernstein ^o06
7. Eigenvectors and eigenvalues a. Find the eigenvalues and eigenvectors of a matrix. b. Define eigenvalues and eigenvectors geometrically. c. Use characteristic polynomials to compute eigenvalues and eigenvectors. d. Use eigenspaces of matrices, when possible, to ^o07
8. Applications to computer science: PCA, SVD, page-rank, graphics a. Explain the geometric properties of PCA. b. Relate PCA to dimensionality reduction. c. Relate PCA to solving least-squares problems. d. Relate PCA to solving eigenvector problems. ^o08

## Temas

- Vectors: definitions, vector operations, geometric interpretation, angles: Matrices: definition, matrix operations, meaning of Ax=b. · *CS Core* ^t01
- Matrices, matrix-vector equation, geometric interpretation, geometric transformations with matrices · *KA Core* ^t02
- Solving equations, row-reduction · *KA Core* ^t03
- Linear independence, span, basis · *KA Core* ^t04
- Orthogonality, projection, least-squares, orthogonal bases · *KA Core* ^t05
- Linear combinations of polynomials, Bezier curves · *KA Core* ^t06
- Eigenvectors and eigenvalues · *KA Core* ^t07
- Applications to computer science: Principal Components Analysis (PCA), Singular Value Decomposition (SVD), page-rank, graphics · *KA Core* ^t08

## Fuentes para investigar

- [[axler-ladr|Linear Algebra Done Right]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Álgebra lineal]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo resolver varios balances que comparten incógnitas y reconocer los que repiten información? [[axler-ladr|Lectura de contexto]]

**Idea de base** · ¿Cómo predecir el efecto sobre cualquier vector a partir de una base?

Dibuja los dos vectores de una base. Reconstruye desde sus imágenes la de (2,−1) y describe qué pasa si ambas imágenes son paralelas.

**Si te atascas** · [[Atlas por capas#Transformación lineal|Transformación lineal]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-msf-linear --niveles 1`.

**Para estudiar un tema concreto** · Elige un espacio pequeño y una base. Separa el objeto de sus coordenadas, trabaja con dos vectores y predice qué se conserva al cambiar la base. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MSF-Linear.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un sistema tiene filas (1,2) y (2,4), con resultados 3 y 7. ¿Tiene solución?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La segunda fila duplica la primera, pero 7 no duplica 3. Las ecuaciones son incompatibles.

Practica en la terminal con `python3 estudio.py examen --tema cs-msf-linear --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Álgebra lineal (CS2023)](https://es.wikipedia.org/wiki/Special:Search?search=%C3%81lgebra%20lineal%20%28CS2023%29) · Linear Algebra · [[Def · Transformación lineal|Transformación lineal]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Vectors: definitions, vector operations, geometric interpretation, angles: Matrices: definition, matrix operations, meaning of Ax=b.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transformación lineal
> {'id': 'matriz', 'nombre': 'Transformación lineal', 'alias': ['matriz', 'matrices'], 'base': ['vector', 'funcion'], 'ayuda': ['base'], 'debajo': ['vector', 'funcion'], 'problema': '¿Cómo predecir el efecto sobre cualquier vector a partir de una base?', 'mecanismo': 'Conserva sumas y escalas. En bases fijas, cada columna de la matriz representa la imagen de un vector de la base de partida.', 'prueba': '¿Sumar un desplazamiento fijo no nulo es lineal?', 'contraste': 'No. La imagen del cero dejaría de ser cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Transformaci%C3%B3n%20lineal'}
>
> La matriz diagonal (2,3) lleva (1,1) a (2,3) y multiplica áreas por seis.
>
> **Prueba** · Dibuja las imágenes del cuadrado unidad al anular el segundo factor.
>
> **Lectura de contraste** · MIT 18.06, clase 30, transformaciones lineales. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Applications to computer science: Principal Components Analysis (PCA), Singular Value Decomposition (SVD), page-rank, graphics». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.NA](https://arxiv.org/list/math.NA/recent) · [low rank approximation](https://arxiv.org/search/?query=low+rank+approximation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
