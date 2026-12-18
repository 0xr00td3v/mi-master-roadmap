---
id: own-cal-03
tipo: unidad
titulo: Ecuaciones diferenciales
orden: 3
procedencia: sintesis
codigo: CAL-03
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Ecuaciones diferenciales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Cálculo y análisis]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: MIT 18.03 (OCW), CE2016 CE-SGP

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- First-order ODEs ^t01
- Linear systems of ODEs ^t02
- Laplace transform ^t03
- Numerical integration of ODEs ^t04

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Calculus Volume 2*, cap. 4: [Introduction to Differential Equations](https://openstax.org/books/calculus-volume-2/pages/4-1-basics-of-differential-equations)
- *Calculus Volume 3*, cap. 7: [Second-Order Differential Equations](https://openstax.org/books/calculus-volume-3/pages/7-1-second-order-linear-equations)

Títulos de capítulos y secciones tomados de: *Calculus Volume 2* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/); *Calculus Volume 3* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-calc2|Preface - Calculus Volume 2 – OpenStax]] · acceso: abierto
- [[openstax-calc1|Preface - Calculus Volume 1 – OpenStax]] · acceso: abierto
- [[openstax-calc3|Preface - Calculus Volume 3 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CAL-02 - Cálculo multivariable y optimización]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Una velocidad media usa dos instantes. ¿Qué podría significar la velocidad en un instante y cómo recuperar el desplazamiento? [[openstax-calc1|Lectura de contexto]]

**Idea de base** · ¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?

Para y′=y sustituye dos múltiplos distintos de la exponencial. ¿Qué información adicional selecciona uno y por qué no basta la tasa relativa?

**Si te atascas** · [[Atlas por capas#Derivada|Derivada]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-cal-03 --niveles 1`.

**Para estudiar un tema concreto** · Fija dominio y cuantificadores. Dibuja un caso regular y otro de frontera. Justifica el paso al límite o identifica el supuesto exacto que lo impide. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CAL-03.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Verifica si y=5e^(−2t) satisface y′=−2y con y(0)=5.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Al derivar aparece el factor −2 y al evaluar en cero la exponencial vale uno.

Practica en la terminal con `python3 estudio.py examen --tema own-cal-03 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Ecuaciones diferenciales](https://es.wikipedia.org/wiki/Special:Search?search=Ecuaciones%20diferenciales) · [[Def · Derivada|Derivada]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «First-order ODEs» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Derivada
> {'id': 'derivada', 'nombre': 'Derivada', 'alias': ['derivadas', 'cálculo', 'diferenciación'], 'base': ['limite', 'fraccion'], 'ayuda': ['algebra', 'continuidad'], 'debajo': ['limite'], 'problema': '¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?', 'mecanismo': 'Toma el límite del cociente de incrementos con paso distinto de cero.', 'prueba': '¿Qué falla para el valor absoluto en cero?', 'contraste': 'Los cocientes laterales tienden a −1 y 1, sin derivada bilateral.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Derivada'}
>
> Para f(x)=x² en 3, la pendiente es 6. Con paso 0,1 predice 0,6 frente al cambio real 0,61.
>
> **Prueba** · Reduce el paso a la mitad y cuantifica el error absoluto.
>
> **Lectura de contraste** · OpenStax Calculus 1 §3.1. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Numerical integration of ODEs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CA](https://arxiv.org/list/math.CA/recent) · [approximation of functions](https://arxiv.org/search/?query=approximation+of+functions&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
