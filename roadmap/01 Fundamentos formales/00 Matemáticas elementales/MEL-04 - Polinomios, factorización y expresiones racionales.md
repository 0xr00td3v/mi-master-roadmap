---
id: own-mel-04
tipo: unidad
titulo: Polinomios, factorización y expresiones racionales
orden: 4
procedencia: sintesis
codigo: MEL-04
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Polinomios, factorización y expresiones racionales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Elementary Algebra 2e caps. 6-8

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Add and Subtract Polynomials (Elementary Algebra §6.1) ^t01
- Use Multiplication Properties of Exponents (Elementary Algebra §6.2) ^t02
- Multiply Polynomials (Elementary Algebra §6.3) ^t03
- Special Products (Elementary Algebra §6.4) ^t04
- Divide Monomials (Elementary Algebra §6.5) ^t05
- Divide Polynomials (Elementary Algebra §6.6) ^t06
- Integer Exponents and Scientific Notation (Elementary Algebra §6.7) ^t07
- Greatest Common Factor and Factor by Grouping (Elementary Algebra §7.1) ^t08
- Factor Trinomials of the Form x 2 +bx+c (Elementary Algebra §7.2) ^t09
- Factor Trinomials of the Form ax 2 +bx+c (Elementary Algebra §7.3) ^t10
- Factor Special Products (Elementary Algebra §7.4) ^t11
- General Strategy for Factoring Polynomials (Elementary Algebra §7.5) ^t12
- Quadratic Equations (Elementary Algebra §7.6) ^t13
- Simplify Rational Expressions (Elementary Algebra §8.1) ^t14
- Multiply and Divide Rational Expressions (Elementary Algebra §8.2) ^t15
- Add and Subtract Rational Expressions with a Common Denominator (Elementary Algebra §8.3) ^t16
- Add and Subtract Rational Expressions with Unlike Denominators (Elementary Algebra §8.4) ^t17
- Simplify Complex Rational Expressions (Elementary Algebra §8.5) ^t18
- Solve Rational Equations (Elementary Algebra §8.6) ^t19
- Solve Proportion and Similar Figure Applications (Elementary Algebra §8.7) ^t20
- Solve Uniform Motion and Work Applications (Elementary Algebra §8.8) ^t21
- Use Direct and Inverse Variation (Elementary Algebra §8.9) ^t22

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Elementary Algebra 2e*, cap. 6: [Polynomials](https://openstax.org/books/elementary-algebra-2e/pages/6-1-add-and-subtract-polynomials)
- *Elementary Algebra 2e*, cap. 7: [Factoring](https://openstax.org/books/elementary-algebra-2e/pages/7-1-greatest-common-factor-and-factor-by-grouping)
- *Elementary Algebra 2e*, cap. 8: [Rational Expressions and Equations](https://openstax.org/books/elementary-algebra-2e/pages/8-1-simplify-rational-expressions)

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

[[Seminarios por área]] · [[MEL-03 - Gráficas y sistemas de ecuaciones lineales]] · [[MEL-05 - Raíces y ecuaciones cuadráticas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Qué valor hace verdadera una igualdad?

Construye x²−1 como diferencia de dos áreas. Justifica la factorización y señala el valor prohibido al dividir por x−1.

**Si te atascas** · [[Atlas por capas#Ecuación|Ecuación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-04 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-04.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Puedes sustituir (x²−9)/(x−3) por x+3 para todo x?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El factor x−3 se cancela solo si x≠3. La fracción original no está definida en 3.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-04 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Polinomios, factorización y expresiones racionales](https://es.wikipedia.org/wiki/Special:Search?search=Polinomios%2C%20factorizaci%C3%B3n%20y%20expresiones%20racionales) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Add and Subtract Polynomials (Elementary Algebra §6.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'algebra', 'nombre': 'Ecuación', 'alias': ['álgebra', 'ecuaciones'], 'base': ['suma'], 'ayuda': ['prueba'], 'debajo': ['suma'], 'problema': '¿Qué valor hace verdadera una igualdad?', 'mecanismo': 'Busca el conjunto de soluciones. Aplicar una transformación reversible a ambos lados lo conserva.', 'prueba': '¿Por qué al elevar al cuadrado aparecen soluciones extra?', 'contraste': '1 y −1 tienen el mismo cuadrado. La operación pierde el signo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Ecuaci%C3%B3n'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Use Direct and Inverse Variation (Elementary Algebra §8.9)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
