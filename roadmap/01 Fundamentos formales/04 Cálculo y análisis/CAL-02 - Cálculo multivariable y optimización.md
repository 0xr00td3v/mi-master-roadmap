---
id: own-cal-02
tipo: unidad
titulo: Cálculo multivariable y optimización
orden: 2
procedencia: sintesis
codigo: CAL-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Cálculo multivariable y optimización

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Cálculo y análisis]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: MIT 18.02 (OCW), CS2023 AI Mathematics Requirements

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Partial derivatives and gradients ^t01
- Chain rule in several variables ^t02
- Lagrange multipliers and constrained optimization ^t03
- Multiple integrals ^t04

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Calculus Volume 3*, cap. 2: [Vectors in Space](https://openstax.org/books/calculus-volume-3/pages/2-1-vectors-in-the-plane)
- *Calculus Volume 3*, cap. 3: [Vector-Valued Functions](https://openstax.org/books/calculus-volume-3/pages/3-1-vector-valued-functions-and-space-curves)
- *Calculus Volume 3*, cap. 4: [Differentiation of Functions of Several Variables](https://openstax.org/books/calculus-volume-3/pages/4-1-functions-of-several-variables)
- *Calculus Volume 3*, cap. 5: [Multiple Integration](https://openstax.org/books/calculus-volume-3/pages/5-1-double-integrals-over-rectangular-regions)
- *Calculus Volume 3*, cap. 6: [Vector Calculus](https://openstax.org/books/calculus-volume-3/pages/6-1-vector-fields)

Títulos de capítulos y secciones tomados de: *Calculus Volume 3* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-calc3|Preface - Calculus Volume 3 – OpenStax]] · acceso: abierto
- [[openstax-calc1|Preface - Calculus Volume 1 – OpenStax]] · acceso: abierto
- [[openstax-calc2|Preface - Calculus Volume 2 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.12 - Cálculo para ingeniería]] · [[CAL-03 - Ecuaciones diferenciales]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Una velocidad media usa dos instantes. ¿Qué podría significar la velocidad en un instante y cómo recuperar el desplazamiento? [[openstax-calc1|Lectura de contexto]]

**Idea de base** · ¿Cómo describir variación local en varias direcciones?

Dibuja curvas de nivel de x²−y². En el origen prueba dos direcciones antes de clasificar un punto con gradiente nulo.

**Si te atascas** · [[Atlas por capas#Gradiente|Gradiente]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-cal-02 --niveles 1`.

**Para estudiar un tema concreto** · Fija dominio y cuantificadores. Dibuja un caso regular y otro de frontera. Justifica el paso al límite o identifica el supuesto exacto que lo impide. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CAL-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Para f(x,y)=x²+3y², ¿en qué dirección desciende más rápido en (1,1)?

> [!tip]- Contrasta tu respuesta después de intentarlo
> En la dirección de (−2,−6), el opuesto del gradiente. Divide por √40 para longitud unitaria.

Practica en la terminal con `python3 estudio.py examen --tema own-cal-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Cálculo multivariable y optimización](https://es.wikipedia.org/wiki/Special:Search?search=C%C3%A1lculo%20multivariable%20y%20optimizaci%C3%B3n) · [[Def · Derivada|Derivada]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Partial derivatives and gradients» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Derivada
> {'id': 'grad', 'nombre': 'Gradiente', 'alias': ['gradient', 'optimización'], 'base': ['derivada', 'vector'], 'ayuda': ['matriz'], 'debajo': ['derivada', 'vector'], 'problema': '¿Cómo describir variación local en varias direcciones?', 'mecanismo': 'En espacio euclídeo reúne las derivadas parciales de una función diferenciable. Su producto escalar con un paso aproxima el cambio.', 'prueba': '¿Restar el gradiente siempre reduce la función?', 'contraste': 'Un paso demasiado grande puede sobrepasar el mínimo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Gradiente'}
>
> Para f(x)=x² en 3, la pendiente es 6. Con paso 0,1 predice 0,6 frente al cambio real 0,61.
>
> **Prueba** · Reduce el paso a la mitad y cuantifica el error absoluto.
>
> **Lectura de contraste** · OpenStax Calculus 1 §3.1. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Multiple integrals». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CA](https://arxiv.org/list/math.CA/recent) · [approximation of functions](https://arxiv.org/search/?query=approximation+of+functions&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
