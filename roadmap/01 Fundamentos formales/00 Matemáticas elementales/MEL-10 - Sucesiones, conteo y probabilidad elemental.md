---
id: own-mel-10
tipo: unidad
titulo: Sucesiones, conteo y probabilidad elemental
orden: 10
procedencia: sintesis
codigo: MEL-10
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Sucesiones, conteo y probabilidad elemental

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Precalculus 2e cap. 11

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Sequences and Their Notations (Precalculus §11.1) ^t01
- Arithmetic Sequences (Precalculus §11.2) ^t02
- Geometric Sequences (Precalculus §11.3) ^t03
- Series and Their Notations (Precalculus §11.4) ^t04
- Counting Principles (Precalculus §11.5) ^t05
- Binomial Theorem (Precalculus §11.6) ^t06
- Probability (Precalculus §11.7) ^t07

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Precalculus 2e*, cap. 11: [Sequences, Probability and Counting Theory](https://openstax.org/books/precalculus-2e/pages/11-1-sequences-and-their-notations)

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

[[Seminarios por área]] · [[MEL-09 - Geometría y geometría analítica]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · ¿Cómo asignar peso a eventos inciertos?

Enumera dos lanzamientos distinguiendo el orden. Agrupa por número de caras y explica por qué tres resultados posibles no implican tres pesos iguales.

**Si te atascas** · [[Atlas por capas#Probabilidad|Probabilidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-10 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-10.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuántas cadenas binarias de longitud 3 tienen exactamente dos unos? ¿Qué probabilidad suman si son equiprobables?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 110, 101 y 011. Son tres de ocho resultados, de modo que suman 3/8.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-10 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sucesiones, conteo y probabilidad elemental](https://es.wikipedia.org/wiki/Special:Search?search=Sucesiones%2C%20conteo%20y%20probabilidad%20elemental) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Sequences and Their Notations (Precalculus §11.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'prob', 'nombre': 'Probabilidad', 'alias': ['probabilidades', 'azar'], 'base': ['conjunto', 'fraccion'], 'ayuda': ['modelo'], 'debajo': ['fraccion', 'conjunto'], 'problema': '¿Cómo asignar peso a eventos inciertos?', 'mecanismo': 'En un espacio finito distribuye masa no negativa de suma uno y suma los pesos de los resultados del evento.', 'prueba': '¿Cuándo vale contar favorables entre posibles?', 'contraste': 'Cuando todos los resultados elementales son equiprobables.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Probability (Precalculus §11.7)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
