---
id: own-mel-06
tipo: unidad
titulo: Funciones
orden: 6
procedencia: sintesis
codigo: MEL-06
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Funciones

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Precalculus 2e caps. 1-3

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Functions and Function Notation (Precalculus §1.1) ^t01
- Domain and Range (Precalculus §1.2) ^t02
- Rates of Change and Behavior of Graphs (Precalculus §1.3) ^t03
- Composition of Functions (Precalculus §1.4) ^t04
- Transformation of Functions (Precalculus §1.5) ^t05
- Absolute Value Functions (Precalculus §1.6) ^t06
- Inverse Functions (Precalculus §1.7) ^t07
- Linear Functions (Precalculus §2.1) ^t08
- Graphs of Linear Functions (Precalculus §2.2) ^t09
- Modeling with Linear Functions (Precalculus §2.3) ^t10
- Fitting Linear Models to Data (Precalculus §2.4) ^t11
- Complex Numbers (Precalculus §3.1) ^t12
- Quadratic Functions (Precalculus §3.2) ^t13
- Power Functions and Polynomial Functions (Precalculus §3.3) ^t14
- Graphs of Polynomial Functions (Precalculus §3.4) ^t15
- Dividing Polynomials (Precalculus §3.5) ^t16
- Zeros of Polynomial Functions (Precalculus §3.6) ^t17
- Rational Functions (Precalculus §3.7) ^t18
- Inverses and Radical Functions (Precalculus §3.8) ^t19
- Modeling Using Variation (Precalculus §3.9) ^t20

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Precalculus 2e*, cap. 1: [Functions](https://openstax.org/books/precalculus-2e/pages/1-1-functions-and-function-notation)
- *Precalculus 2e*, cap. 2: [Linear Functions](https://openstax.org/books/precalculus-2e/pages/2-1-linear-functions)
- *Precalculus 2e*, cap. 3: [Polynomial and Rational Functions](https://openstax.org/books/precalculus-2e/pages/3-1-complex-numbers)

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

[[Seminarios por área]] · [[MEL-05 - Raíces y ecuaciones cuadráticas]] · [[MEL-07 - Funciones exponenciales y logarítmicas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Dibuja flechas antes de escribir fórmulas. Modifica el dominio de x² para poder invertir la correspondencia y explica qué se perdió.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-06 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-06.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Tiene f(x)=x² una inversa como función sobre todos los reales?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 2 y −2 dan 4. Al restringir dominio y codominio a reales no negativos la raíz es su inversa.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-06 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Funciones](https://es.wikipedia.org/wiki/Special:Search?search=Funciones) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Functions and Function Notation (Precalculus §1.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Modeling Using Variation (Precalculus §3.9)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
