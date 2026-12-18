---
id: own-mel-07
tipo: unidad
titulo: Funciones exponenciales y logarítmicas
orden: 7
procedencia: sintesis
codigo: MEL-07
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Funciones exponenciales y logarítmicas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas elementales]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: OpenStax Precalculus 2e cap. 4

## Temas

*Temas = títulos literales de las secciones del libro abierto indicado (agrupación en unidades: síntesis propia).*

- Exponential Functions (Precalculus §4.1) ^t01
- Graphs of Exponential Functions (Precalculus §4.2) ^t02
- Logarithmic Functions (Precalculus §4.3) ^t03
- Graphs of Logarithmic Functions (Precalculus §4.4) ^t04
- Logarithmic Properties (Precalculus §4.5) ^t05
- Exponential and Logarithmic Equations (Precalculus §4.6) ^t06
- Exponential and Logarithmic Models (Precalculus §4.7) ^t07
- Fitting Exponential Models to Data (Precalculus §4.8) ^t08

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Precalculus 2e*, cap. 4: [Exponential and Logarithmic Functions](https://openstax.org/books/precalculus-2e/pages/4-1-exponential-functions)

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

[[Seminarios por área]] · [[MEL-06 - Funciones]] · [[MEL-08 - Trigonometría]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos comerciantes usan unidades distintas, ¿cómo podrían comprobar que entregan la misma cantidad sin confiar en las cifras escritas? [[openstax-prealgebra2e|Lectura de contexto]]

**Idea de base** · Si conozco el factor total, ¿cuántos pasos de crecimiento hubo?

Duplica una población ficticia en cada turno. ¿Qué pregunta inversa responde el logaritmo? Comprueba su regla de productos contando turnos.

**Si te atascas** · [[Atlas por capas#Logaritmo|Logaritmo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-mel-07 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad que cuentas o comparas. Representa la operación con fichas y con símbolos. Explica qué cambia si inviertes el orden o aparece el cero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "MEL-07.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una tabla duplica su tamaño desde 8 hasta 1024. ¿Cuántas ampliaciones hace?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 1024/8=128=2⁷. Son siete duplicaciones y ocho tamaños si cuentas el inicial.

Practica en la terminal con `python3 estudio.py examen --tema own-mel-07 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Funciones exponenciales y logarítmicas](https://es.wikipedia.org/wiki/Special:Search?search=Funciones%20exponenciales%20y%20logar%C3%ADtmicas) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Exponential Functions (Precalculus §4.1)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'logaritmo', 'nombre': 'Logaritmo', 'alias': ['logaritmos', 'log'], 'base': ['potencia', 'funcion'], 'ayuda': ['real'], 'debajo': ['potencia', 'funcion'], 'problema': 'Si conozco el factor total, ¿cuántos pasos de crecimiento hubo?', 'mecanismo': 'Para base positiva distinta de 1, el logaritmo de x positivo es el exponente que da x. Multiplicar dos valores suma los exponentes de la misma base.', 'prueba': '¿Por qué logaritmo en base dos de 8×4 vale 5?', 'contraste': 'Ocho requiere tres duplicaciones desde uno y cuatro requiere dos. Juntas dan cinco duplicaciones.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Logaritmo'}
>
> 100 aumenta 20 % y luego baja 20 %. Quedan 96 porque la segunda base es 120.
>
> **Prueba** · ¿Qué descuento deshace el aumento?
>
> **Lectura de contraste** · OpenStax Prealgebra 2e §6.3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Fitting Exponential Models to Data (Precalculus §4.8)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.HO](https://arxiv.org/list/math.HO/recent) · [elementary mathematical reasoning](https://arxiv.org/search/?query=elementary+mathematical+reasoning&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
