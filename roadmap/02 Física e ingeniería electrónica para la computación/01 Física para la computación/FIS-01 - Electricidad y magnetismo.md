---
id: own-fis-01
tipo: unidad
titulo: Electricidad y magnetismo
orden: 1
procedencia: sintesis
codigo: FIS-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Electricidad y magnetismo

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Física para la computación]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Feynman Lectures on Physics vol. II, PhySH

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Electric charge, field and potential ^t01
- Current, resistance and Ohm's law ^t02
- Magnetic fields and induction ^t03
- Maxwell's equations (overview) ^t04

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *University Physics Volume 2*, cap. 5: [Electric Charges and Fields](https://openstax.org/books/university-physics-volume-2/pages/5-1-electric-charge)
- *University Physics Volume 2*, cap. 6: [Gauss's Law](https://openstax.org/books/university-physics-volume-2/pages/6-1-electric-flux)
- *University Physics Volume 2*, cap. 7: [Electric Potential](https://openstax.org/books/university-physics-volume-2/pages/7-1-electric-potential-energy)
- *University Physics Volume 2*, cap. 8: [Capacitance](https://openstax.org/books/university-physics-volume-2/pages/8-1-capacitors-and-capacitance)
- *University Physics Volume 2*, cap. 9: [Current and Resistance](https://openstax.org/books/university-physics-volume-2/pages/9-1-electrical-current)
- *University Physics Volume 2*, cap. 10: [Direct-Current Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force)
- *University Physics Volume 2*, cap. 11: [Magnetic Forces and Fields](https://openstax.org/books/university-physics-volume-2/pages/11-1-magnetism-and-its-historical-discoveries)
- *University Physics Volume 2*, cap. 12: [Sources of Magnetic Fields](https://openstax.org/books/university-physics-volume-2/pages/12-1-the-biot-savart-law)
- *University Physics Volume 2*, cap. 13: [Electromagnetic Induction](https://openstax.org/books/university-physics-volume-2/pages/13-1-faradays-law)
- *University Physics Volume 2*, cap. 14: [Inductance](https://openstax.org/books/university-physics-volume-2/pages/14-1-mutual-inductance)
- *University Physics Volume 2*, cap. 15: [Alternating-Current Circuits](https://openstax.org/books/university-physics-volume-2/pages/15-1-ac-sources)

Títulos de capítulos y secciones tomados de: *University Physics Volume 2* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-uphys2|Preface - University Physics Volume 2 – OpenStax]] · acceso: abierto
- [[feynman-lectures|The Feynman lectures on physics: New Millenium Edition]] · acceso: abierto
- [[landauer-1961|Irreversibility and Heat Generation in the Computing Process]] · acceso: restringido
- [[openstax-uphys1|Preface - University Physics Volume 1 – OpenStax]] · acceso: abierto
- [[openstax-uphys3|Preface - University Physics Volume 3 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FIS-02 - Ondas y propagación de señales]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si una operación parece puramente simbólica, ¿qué límites de tiempo, energía y material impone realizarla en un dispositivo? [[landauer-1961|Lectura de contexto]]

**Idea de base** · ¿Cómo cuantificar el transporte eléctrico?

Distingue el campo de la fuerza sobre una carga de prueba. Predice qué invierte su sentido si cambias el signo de la carga de prueba.

**Si te atascas** · [[Atlas por capas#Carga eléctrica|Carga eléctrica]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-fis-01 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja el sistema y su frontera. Enumera unidades, fuerzas o flujos y una idealización. Deduce una predicción dimensionalmente coherente y estima su incertidumbre. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FIS-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuánto trabajo realiza un campo al mover 2 C por una caída de potencial de 3 V?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Para carga positiva W=qΔV de caída, es decir 6 J. Invertir el recorrido invierte el signo.

Practica en la terminal con `python3 estudio.py examen --tema own-fis-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Electricidad y magnetismo](https://es.wikipedia.org/wiki/Special:Search?search=Electricidad%20y%20magnetismo) · [[Def · Conservación de energía|Conservación de energía]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Electric charge, field and potential» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conservación de energía
> {'id': 'carga', 'nombre': 'Carga eléctrica', 'alias': ['electricidad', 'corriente eléctrica'], 'base': ['medida'], 'ayuda': [], 'debajo': ['medida'], 'problema': '¿Cómo cuantificar el transporte eléctrico?', 'mecanismo': 'La corriente media es carga neta que atraviesa una sección por unidad de tiempo.', 'prueba': '¿Cuántos amperios corresponden a 6 C en 3 s?', 'contraste': 'Dos en promedio, sin determinar los valores instantáneos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Carga%20el%C3%A9ctrica'}
>
> En un resorte con k=2 N/m y elongación 3 m, la energía elástica es 9 J.
>
> **Prueba** · Predice la rapidez al pasar por el equilibrio para una masa de 2 kg sin rozamiento.
>
> **Lectura de contraste** · OpenStax University Physics 1 §15.2. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Maxwell's equations (overview)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.comp-ph](https://arxiv.org/list/physics.comp-ph/recent) · [harmonic oscillator simulation](https://arxiv.org/search/?query=harmonic+oscillator+simulation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
