---
id: own-fis-03
tipo: unidad
titulo: Física de semiconductores
orden: 3
procedencia: sintesis
codigo: FIS-03
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Física de semiconductores

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Física para la computación]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Feynman Lectures on Physics vol. III, CE2016 CE-CAE

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Band structure and doping ^t01
- The p-n junction ^t02
- The MOSFET as a switch ^t03
- Scaling and Moore's law limits ^t04

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *University Physics Volume 3*, cap. 6: [Photons and Matter Waves](https://openstax.org/books/university-physics-volume-3/pages/6-1-blackbody-radiation)
- *University Physics Volume 3*, cap. 7: [Quantum Mechanics](https://openstax.org/books/university-physics-volume-3/pages/7-1-wave-functions)
- *University Physics Volume 3*, cap. 8: [Atomic Structure](https://openstax.org/books/university-physics-volume-3/pages/8-1-the-hydrogen-atom)
- *University Physics Volume 3*, cap. 9: [Condensed Matter Physics](https://openstax.org/books/university-physics-volume-3/pages/9-1-types-of-molecular-bonds)

Títulos de capítulos y secciones tomados de: *University Physics Volume 3* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-uphys3|Preface - University Physics Volume 3 – OpenStax]] · acceso: abierto
- [[feynman-lectures|The Feynman lectures on physics: New Millenium Edition]] · acceso: abierto
- [[landauer-1961|Irreversibility and Heat Generation in the Computing Process]] · acceso: restringido
- [[openstax-uphys1|Preface - University Physics Volume 1 – OpenStax]] · acceso: abierto
- [[openstax-uphys2|Preface - University Physics Volume 2 – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FIS-02 - Ondas y propagación de señales]] · [[FIS-04 - Termodinámica y límites físicos de la computación]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si una operación parece puramente simbólica, ¿qué límites de tiempo, energía y material impone realizarla en un dispositivo? [[landauer-1961|Lectura de contexto]]

**Idea de base** · ¿Cómo controlar una corriente con otra señal?

Dibuja material, portadores y campo. Distingue qué se desplaza de qué controla el movimiento en un transistor de efecto de campo.

**Si te atascas** · [[Atlas por capas#Transistor|Transistor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-fis-03 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja el sistema y su frontera. Enumera unidades, fuerzas o flujos y una idealización. Deduce una predicción dimensionalmente coherente y estima su incertidumbre. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FIS-03.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué portadores predominan en silicio dopado con donantes y por qué sigue siendo neutro el conjunto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Predominan electrones móviles. Los donantes ionizados dejan carga positiva que los compensa en el volumen neutro.

Practica en la terminal con `python3 estudio.py examen --tema own-fis-03 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Física de semiconductores](https://es.wikipedia.org/wiki/Special:Search?search=F%C3%ADsica%20de%20semiconductores) · [[Def · Conservación de energía|Conservación de energía]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Band structure and doping» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conservación de energía
> {'id': 'transistor', 'nombre': 'Transistor', 'alias': ['MOSFET', 'semiconductor'], 'base': ['circuito'], 'ayuda': ['modelo'], 'debajo': ['carga'], 'problema': '¿Cómo controlar una corriente con otra señal?', 'mecanismo': 'En un MOSFET la tensión de puerta modifica mediante un campo eléctrico la conducción del canal.', 'prueba': '¿Por qué un interruptor ideal oculta consumo real?', 'contraste': 'Ignora fugas, capacitancias y transiciones finitas.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Transistor'}
>
> En un resorte con k=2 N/m y elongación 3 m, la energía elástica es 9 J.
>
> **Prueba** · Predice la rapidez al pasar por el equilibrio para una masa de 2 kg sin rozamiento.
>
> **Lectura de contraste** · OpenStax University Physics 1 §15.2. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Scaling and Moore's law limits». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.comp-ph](https://arxiv.org/list/physics.comp-ph/recent) · [harmonic oscillator simulation](https://arxiv.org/search/?query=harmonic+oscillator+simulation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
