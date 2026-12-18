---
id: swe-17-12
tipo: unidad
titulo: Cálculo para ingeniería
orden: 1
procedencia: fuente
codigo: SWE 17.12
correspondencias:
- SWEBOK v4 17.12
relacionados: []
estado: sin-empezar
titulo_original: Engineering Calculus
---

# Cálculo para ingeniería

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Cálculo y análisis]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.12 "Engineering Calculus" · **Título original:** Engineering Calculus

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Tasa de cambio de una señal y unidades de la derivada ^t01
- Integral de potencia para estimar energía consumida ^t02

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Calculus Volume 1*, cap. 1: [Functions and Graphs](https://openstax.org/books/calculus-volume-1/pages/1-1-review-of-functions)
- *Calculus Volume 1*, cap. 2: [Limits](https://openstax.org/books/calculus-volume-1/pages/2-1-a-preview-of-calculus)
- *Calculus Volume 1*, cap. 3: [Derivatives](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative)
- *Calculus Volume 1*, cap. 4: [Applications of Derivatives](https://openstax.org/books/calculus-volume-1/pages/4-1-related-rates)
- *Calculus Volume 1*, cap. 5: [Integration](https://openstax.org/books/calculus-volume-1/pages/5-1-approximating-areas)
- *Calculus Volume 1*, cap. 6: [Applications of Integration](https://openstax.org/books/calculus-volume-1/pages/6-1-areas-between-curves)
- *Calculus Volume 2*, cap. 1: [Integration](https://openstax.org/books/calculus-volume-2/pages/1-1-approximating-areas)
- *Calculus Volume 2*, cap. 2: [Applications of Integration](https://openstax.org/books/calculus-volume-2/pages/2-1-areas-between-curves)
- *Calculus Volume 2*, cap. 3: [Techniques of Integration](https://openstax.org/books/calculus-volume-2/pages/3-1-integration-by-parts)
- *Calculus Volume 2*, cap. 5: [Sequences and Series](https://openstax.org/books/calculus-volume-2/pages/5-1-sequences)
- *Calculus Volume 2*, cap. 6: [Power Series](https://openstax.org/books/calculus-volume-2/pages/6-1-power-series-and-functions)

Títulos de capítulos y secciones tomados de: *Calculus Volume 1* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/); *Calculus Volume 2* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-calc1|Preface - Calculus Volume 1 – OpenStax]] · acceso: abierto
- [[openstax-calc2|Preface - Calculus Volume 2 – OpenStax]] · acceso: abierto
- [[openstax-calc3|Preface - Calculus Volume 3 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CAL-02 - Cálculo multivariable y optimización]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Una velocidad media usa dos instantes. ¿Qué podría significar la velocidad en un instante y cómo recuperar el desplazamiento? [[openstax-calc1|Lectura de contexto]]

**Idea de base** · ¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?

Calcula el cambio medio de x² entre 2 y 2+h. Cancela con h distinto de cero y justifica el paso al límite. ¿Dónde usaste continuidad?

**Si te atascas** · [[Atlas por capas#Derivada|Derivada]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-12 --niveles 1`.

**Para estudiar un tema concreto** · Fija dominio y cuantificadores. Dibuja un caso regular y otro de frontera. Justifica el paso al límite o identifica el supuesto exacto que lo impide. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.12.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

La potencia es P(t)=2t vatios durante tres segundos. ¿Cuánta energía se consume?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La integral de 0 a 3 es 9 julios. Multiplicar por la potencia final daría el doble.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-12 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Cálculo para ingeniería](https://es.wikipedia.org/wiki/Special:Search?search=C%C3%A1lculo%20para%20ingenier%C3%ADa) · Engineering Calculus · [[Def · Derivada|Derivada]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Tasa de cambio de una señal y unidades de la derivada» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Integral de potencia para estimar energía consumida». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CA](https://arxiv.org/list/math.CA/recent) · [approximation of functions](https://arxiv.org/search/?query=approximation+of+functions&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
