---
id: own-mel-05
tipo: unidad
titulo: Raíces y ecuaciones cuadráticas
orden: 5
procedencia: sintesis
codigo: MEL-05
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Raíces y ecuaciones cuadráticas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Elementary Algebra 2e caps. 9-10

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Simplify and Use Square Roots (Elementary Algebra §9.1) ^t01
- Simplify Square Roots (Elementary Algebra §9.2) ^t02
- Add and Subtract Square Roots (Elementary Algebra §9.3) ^t03
- Multiply Square Roots (Elementary Algebra §9.4) ^t04
- Divide Square Roots (Elementary Algebra §9.5) ^t05
- Solve Equations with Square Roots (Elementary Algebra §9.6) ^t06
- Higher Roots (Elementary Algebra §9.7) ^t07
- Rational Exponents (Elementary Algebra §9.8) ^t08
- Solve Quadratic Equations Using the Square Root Property (Elementary Algebra §10.1) ^t09
- Solve Quadratic Equations by Completing the Square (Elementary Algebra §10.2) ^t10
- Solve Quadratic Equations Using the Quadratic Formula (Elementary Algebra §10.3) ^t11
- Solve Applications Modeled by Quadratic Equations (Elementary Algebra §10.4) ^t12
- Graphing Quadratic Equations in Two Variables (Elementary Algebra §10.5) ^t13

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Elementary Algebra 2e*, cap. 9: [Roots and Radicals](https://openstax.org/books/elementary-algebra-2e/pages/9-1-simplify-and-use-square-roots)
- *Elementary Algebra 2e*, cap. 10: [Quadratic Equations](https://openstax.org/books/elementary-algebra-2e/pages/10-1-solve-quadratic-equations-using-the-square-root-property)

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

[[Seminarios por área]] · [[MEL-04 - Polinomios, factorización y expresiones racionales]] · [[MEL-06 - Funciones]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Cómo recuperar el lado a partir del área de un cuadrado?

Parte de un cuadrado de lado desconocido. ¿Por qué el área elimina el signo y por qué la raíz principal recupera un solo valor?

**Si te atascas** · [[Atlas por capas#Raíz cuadrada|Raíz cuadrada]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-05 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-05.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un área cuadrada mide 49. ¿Qué soluciones algebraicas y físicas hay para su lado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> x²=49 admite ±7. Una longitud selecciona 7.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-05 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Raíces y ecuaciones cuadráticas](https://es.wikipedia.org/wiki/Special:Search?search=Ra%C3%ADces%20y%20ecuaciones%20cuadr%C3%A1ticas) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Simplify and Use Square Roots (Elementary Algebra §9.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'raiz', 'nombre': 'Raíz cuadrada', 'alias': ['raíz', 'raíces', 'radical'], 'base': ['potencia', 'funcion'], 'ayuda': ['algebra'], 'debajo': ['potencia'], 'problema': '¿Cómo recuperar el lado a partir del área de un cuadrado?', 'mecanismo': 'Sobre los números no negativos, elevar al cuadrado conserva el orden y cada área no negativa tiene una única raíz no negativa. Una ecuación cuadrática puede admitir más soluciones.', 'prueba': '¿Cuánto vale la raíz principal del cuadrado de −3?', 'contraste': 'Tres. La ecuación x²=9 tiene dos soluciones reales y la raíz principal elige la no negativa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Ra%C3%ADz%20cuadrada'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Graphing Quadratic Equations in Two Variables (Elementary Algebra §10.5)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
