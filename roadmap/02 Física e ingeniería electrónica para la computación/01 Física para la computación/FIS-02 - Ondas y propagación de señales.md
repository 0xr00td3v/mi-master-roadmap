---
id: own-fis-02
tipo: unidad
titulo: Ondas y propagación de señales
orden: 2
procedencia: sintesis
codigo: FIS-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Ondas y propagación de señales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Física para la computación]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Feynman Lectures on Physics vol. I

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Waves, frequency and wavelength ^t01
- Electromagnetic waves and transmission lines ^t02
- Attenuation, noise and bandwidth ^t03

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *University Physics Volume 1*, cap. 15: [Oscillations](https://openstax.org/books/university-physics-volume-1/pages/15-1-simple-harmonic-motion)
- *University Physics Volume 1*, cap. 16: [Waves](https://openstax.org/books/university-physics-volume-1/pages/16-1-traveling-waves)
- *University Physics Volume 2*, cap. 16: [Electromagnetic Waves](https://openstax.org/books/university-physics-volume-2/pages/16-1-maxwells-equations-and-electromagnetic-waves)

Títulos de capítulos y secciones tomados de: *University Physics Volume 1* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/); *University Physics Volume 2* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-uphys1|Preface - University Physics Volume 1 – OpenStax]] · acceso: abierto
- [[feynman-lectures|The Feynman lectures on physics: New Millenium Edition]] · acceso: abierto
- [[landauer-1961|Irreversibility and Heat Generation in the Computing Process]] · acceso: restringido
- [[openstax-uphys2|Preface - University Physics Volume 2 – OpenStax]] · acceso: abierto
- [[openstax-uphys3|Preface - University Physics Volume 3 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FIS-01 - Electricidad y magnetismo]] · [[FIS-03 - Física de semiconductores]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si una operación parece puramente simbólica, ¿qué límites de tiempo, energía y material impone realizarla en un dispositivo? [[landauer-1961|Lectura de contexto]]

**Idea de base** · ¿Cómo describir una perturbación que cambia en espacio y tiempo?

Desplaza una cresta en dos dibujos sucesivos. Distingue velocidad del patrón, oscilación local y transporte de energía.

**Si te atascas** · [[Atlas por capas#Onda|Onda]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-fis-02 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja el sistema y su frontera. Enumera unidades, fuerzas o flujos y una idealización. Deduce una predicción dimensionalmente coherente y estima su incertidumbre. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FIS-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una señal viaja a 2×10⁸ m/s por 100 km de fibra. ¿Cuál es la demora mínima en un sentido?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 100000 dividido por la velocidad da 0,0005 s, es decir 0,5 ms sin equipos intermedios.

Practica en la terminal con `python3 estudio.py examen --tema own-fis-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Ondas y propagación de señales](https://es.wikipedia.org/wiki/Special:Search?search=Ondas%20y%20propagaci%C3%B3n%20de%20se%C3%B1ales) · [[Def · Conservación de energía|Conservación de energía]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Waves, frequency and wavelength» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conservación de energía
> {'id': 'onda', 'nombre': 'Onda', 'alias': ['frecuencia', 'señal', 'ondas'], 'base': ['funcion', 'medida'], 'ayuda': [], 'debajo': ['funcion', 'medida'], 'problema': '¿Cómo describir una perturbación que cambia en espacio y tiempo?', 'mecanismo': 'Para una onda periódica viajera, un periodo desplaza el patrón una longitud de onda.', 'prueba': 'Si avanza a 10 m/s con frecuencia 2 Hz, ¿qué longitud tiene?', 'contraste': '5 m porque tarda medio segundo por ciclo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Onda'}
>
> En un resorte con k=2 N/m y elongación 3 m, la energía elástica es 9 J.
>
> **Prueba** · Predice la rapidez al pasar por el equilibrio para una masa de 2 kg sin rozamiento.
>
> **Lectura de contraste** · OpenStax University Physics 1 §15.2. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Attenuation, noise and bandwidth». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.comp-ph](https://arxiv.org/list/physics.comp-ph/recent) · [harmonic oscillator simulation](https://arxiv.org/search/?query=harmonic+oscillator+simulation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
