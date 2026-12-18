---
id: own-mel-03
tipo: unidad
titulo: Gráficas y sistemas de ecuaciones lineales
orden: 3
procedencia: sintesis
codigo: MEL-03
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Gráficas y sistemas de ecuaciones lineales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Elementary Algebra 2e caps. 4-5

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Use the Rectangular Coordinate System (Elementary Algebra §4.1) ^t01
- Graph Linear Equations in Two Variables (Elementary Algebra §4.2) ^t02
- Graph with Intercepts (Elementary Algebra §4.3) ^t03
- Understand Slope of a Line (Elementary Algebra §4.4) ^t04
- Use the Slope-Intercept Form of an Equation of a Line (Elementary Algebra §4.5) ^t05
- Find the Equation of a Line (Elementary Algebra §4.6) ^t06
- Graphs of Linear Inequalities (Elementary Algebra §4.7) ^t07
- Solve Systems of Equations by Graphing (Elementary Algebra §5.1) ^t08
- Solving Systems of Equations by Substitution (Elementary Algebra §5.2) ^t09
- Solve Systems of Equations by Elimination (Elementary Algebra §5.3) ^t10
- Solve Applications with Systems of Equations (Elementary Algebra §5.4) ^t11
- Solve Mixture Applications with Systems of Equations (Elementary Algebra §5.5) ^t12
- Graphing Systems of Linear Inequalities (Elementary Algebra §5.6) ^t13

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Elementary Algebra 2e*, cap. 4: [Graphs](https://openstax.org/books/elementary-algebra-2e/pages/4-1-use-the-rectangular-coordinate-system)
- *Elementary Algebra 2e*, cap. 5: [Systems of Linear Equations](https://openstax.org/books/elementary-algebra-2e/pages/5-1-solve-systems-of-equations-by-graphing)

Títulos de capítulos y secciones tomados de: *Elementary Algebra 2e* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-elemalgebra2e|Preface - Elementary Algebra 2e – OpenStax]] · acceso: abierto
- [[openstax-intalgebra2e|Preface - Intermediate Algebra 2e – OpenStax]] · acceso: abierto
- [[openstax-prealgebra2e|Preface - Prealgebra 2e – OpenStax]] · acceso: abierto
- [[openstax-precalc2e|Preface - Precalculus 2e – OpenStax]] · acceso: abierto
- [[rohrer-taylor-2007|The shuffling of mathematics problems improves learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MEL-02 - Lenguaje algebraico y ecuaciones lineales]] · [[MEL-04 - Polinomios, factorización y expresiones racionales]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Construye dos tablas con igual incremento por paso y distinto origen. ¿Qué impide que sus rectas se corten? Cambia solo un incremento.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-03 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-03.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Compara los costes 2x+4 y 3x. ¿Cuándo se cruzan y cuál conviene después?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Coinciden en (4,12). Para x mayor que 4, la pendiente 2 crece menos.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-03 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gráficas y sistemas de ecuaciones lineales](https://es.wikipedia.org/wiki/Special:Search?search=Gr%C3%A1ficas%20y%20sistemas%20de%20ecuaciones%20lineales) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Use the Rectangular Coordinate System (Elementary Algebra §4.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Graphing Systems of Linear Inequalities (Elementary Algebra §5.6)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
