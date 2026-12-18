---
id: own-mel-09
tipo: unidad
titulo: Geometría y geometría analítica
orden: 9
procedencia: sintesis
codigo: MEL-09
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Geometría y geometría analítica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Prealgebra 2e cap. 9, Precalculus 2e cap. 10

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Use a Problem Solving Strategy (Prealgebra §9.1) ^t01
- Solve Money Applications (Prealgebra §9.2) ^t02
- Use Properties of Angles, Triangles, and the Pythagorean Theorem (Prealgebra §9.3) ^t03
- Use Properties of Rectangles, Triangles, and Trapezoids (Prealgebra §9.4) ^t04
- Solve Geometry Applications: Circles and Irregular Figures (Prealgebra §9.5) ^t05
- Solve Geometry Applications: Volume and Surface Area (Prealgebra §9.6) ^t06
- Solve a Formula for a Specific Variable (Prealgebra §9.7) ^t07
- The Ellipse (Precalculus §10.1) ^t08
- The Hyperbola (Precalculus §10.2) ^t09
- The Parabola (Precalculus §10.3) ^t10
- Rotation of Axes (Precalculus §10.4) ^t11
- Conic Sections in Polar Coordinates (Precalculus §10.5) ^t12

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Prealgebra 2e*, cap. 9: [Math Models and Geometry](https://openstax.org/books/prealgebra-2e/pages/9-1-use-a-problem-solving-strategy)
- *Precalculus 2e*, cap. 10: [Analytic Geometry](https://openstax.org/books/precalculus-2e/pages/10-1-the-ellipse)

Títulos de capítulos y secciones tomados de: *Prealgebra 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/); *Precalculus 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-prealgebra2e|Preface - Prealgebra 2e – OpenStax]] · acceso: abierto
- [[openstax-precalc2e|Preface - Precalculus 2e – OpenStax]] · acceso: abierto
- [[openstax-elemalgebra2e|Preface - Elementary Algebra 2e – OpenStax]] · acceso: abierto
- [[openstax-intalgebra2e|Preface - Intermediate Algebra 2e – OpenStax]] · acceso: abierto
- [[rohrer-taylor-2007|The shuffling of mathematics problems improves learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MEL-08 - Trigonometría]] · [[MEL-10 - Sucesiones, conteo y probabilidad elemental]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Qué significa estar cerca?

Obtén la distancia entre dos coordenadas dibujando un triángulo rectángulo. ¿Qué supuesto deja de cumplirse si solo puedes recorrer calles en cuadrícula?

**Si te atascas** · [[Atlas por capas#Distancia|Distancia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-09 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-09.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Calcula la distancia y el punto medio entre (1,2) y (4,6).

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las diferencias son 3 y 4. La distancia es 5 y el punto medio (2,5 ; 4).

Practica en la terminal con `python3 estudio.py examen --tema own-mel-09 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Geometría y geometría analítica](https://es.wikipedia.org/wiki/Special:Search?search=Geometr%C3%ADa%20y%20geometr%C3%ADa%20anal%C3%ADtica) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Use a Problem Solving Strategy (Prealgebra §9.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'distancia', 'nombre': 'Distancia', 'alias': ['métrica', 'valor absoluto'], 'base': ['numero'], 'ayuda': ['fraccion'], 'debajo': ['numero'], 'problema': '¿Qué significa estar cerca?', 'mecanismo': 'En la recta real usa el valor absoluto de la diferencia. La distancia no es negativa y respeta la desigualdad triangular.', 'prueba': '¿Cuánto separa −2 de 3?', 'contraste': 'Cinco unidades en ambas direcciones.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Distancia'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Conic Sections in Polar Coordinates (Precalculus §10.5)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
