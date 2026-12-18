---
id: own-mel-08
tipo: unidad
titulo: Trigonometría
orden: 8
procedencia: sintesis
codigo: MEL-08
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Trigonometría

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Precalculus 2e caps. 5-8

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Angles (Precalculus §5.1) ^t01
- Unit Circle: Sine and Cosine Functions (Precalculus §5.2) ^t02
- The Other Trigonometric Functions (Precalculus §5.3) ^t03
- Right Triangle Trigonometry (Precalculus §5.4) ^t04
- Graphs of the Sine and Cosine Functions (Precalculus §6.1) ^t05
- Graphs of the Other Trigonometric Functions (Precalculus §6.2) ^t06
- Inverse Trigonometric Functions (Precalculus §6.3) ^t07
- Simplifying and Verifying Trigonometric Identities (Precalculus §7.1) ^t08
- Sum and Difference Identities (Precalculus §7.2) ^t09
- Double-Angle, Half-Angle, and Reduction Formulas (Precalculus §7.3) ^t10
- Sum-to-Product and Product-to-Sum Formulas (Precalculus §7.4) ^t11
- Solving Trigonometric Equations (Precalculus §7.5) ^t12
- Modeling with Trigonometric Functions (Precalculus §7.6) ^t13
- Non-right Triangles: Law of Sines (Precalculus §8.1) ^t14
- Non-right Triangles: Law of Cosines (Precalculus §8.2) ^t15
- Polar Coordinates (Precalculus §8.3) ^t16
- Polar Coordinates: Graphs (Precalculus §8.4) ^t17
- Polar Form of Complex Numbers (Precalculus §8.5) ^t18
- Parametric Equations (Precalculus §8.6) ^t19
- Parametric Equations: Graphs (Precalculus §8.7) ^t20
- Vectors (Precalculus §8.8) ^t21

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Precalculus 2e*, cap. 5: [Trigonometric Functions](https://openstax.org/books/precalculus-2e/pages/5-1-angles)
- *Precalculus 2e*, cap. 6: [Periodic Functions](https://openstax.org/books/precalculus-2e/pages/6-1-graphs-of-the-sine-and-cosine-functions)
- *Precalculus 2e*, cap. 7: [Trigonometric Identities and Equations](https://openstax.org/books/precalculus-2e/pages/7-1-simplifying-and-verifying-trigonometric-identities)
- *Precalculus 2e*, cap. 8: [Further Applications of Trigonometry](https://openstax.org/books/precalculus-2e/pages/8-1-non-right-triangles-law-of-sines)

Títulos de capítulos y secciones tomados de: *Precalculus 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-precalc2e|Preface - Precalculus 2e – OpenStax]] · acceso: abierto
- [[openstax-elemalgebra2e|Preface - Elementary Algebra 2e – OpenStax]] · acceso: abierto
- [[openstax-intalgebra2e|Preface - Intermediate Algebra 2e – OpenStax]] · acceso: abierto
- [[openstax-prealgebra2e|Preface - Prealgebra 2e – OpenStax]] · acceso: abierto
- [[rohrer-taylor-2007|The shuffling of mathematics problems improves learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MEL-07 - Funciones exponenciales y logarítmicas]] · [[MEL-09 - Geometría y geometría analítica]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Cómo predecir la componente vertical de un giro?

Compara dos triángulos semejantes. ¿Por qué el seno conserva una razón al cambiar la escala? Busca un ángulo donde el cociente de la tangente falle.

**Si te atascas** · [[Atlas por capas#Seno|Seno]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-08 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-08.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué componentes tiene un vector de módulo 10 con ángulo de 30° desde el eje x?

> [!tip]- Contrasta tu respuesta después de intentarlo
> x=10 cos 30°=5√3 e y=10 sen 30°=5. La suma de cuadrados devuelve 100.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-08 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Trigonometría](https://es.wikipedia.org/wiki/Special:Search?search=Trigonometr%C3%ADa) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Angles (Precalculus §5.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'seno', 'nombre': 'Seno', 'alias': ['trigonometría', 'coseno', 'función seno'], 'base': ['angulo', 'funcion'], 'ayuda': ['pi'], 'debajo': ['angulo', 'funcion'], 'problema': '¿Cómo predecir la componente vertical de un giro?', 'mecanismo': 'Mide desde el eje horizontal positivo en sentido antihorario. En el círculo unidad, seno es la coordenada vertical y coseno la horizontal. Para otro radio se escalan ambas.', 'prueba': '¿Qué cambia al pasar de un cuarto de vuelta a tres cuartos?', 'contraste': 'La coordenada horizontal sigue siendo cero y la vertical pasa de 1 a −1.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Seno'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Vectors (Precalculus §8.8)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
