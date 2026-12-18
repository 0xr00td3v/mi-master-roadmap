---
id: own-fis-04
tipo: unidad
titulo: Termodinámica y límites físicos de la computación
orden: 4
procedencia: decision
codigo: FIS-04
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Termodinámica y límites físicos de la computación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Física para la computación]] · **Procedencia:** `decision`
> **Origen:** Unidad propia (decision) a partir de: Landauer 1961

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Energy, power and heat dissipation ^t01
- Landauer's principle ^t02
- Physical limits of computation ^t03

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *University Physics Volume 2*, cap. 1: [Temperature and Heat](https://openstax.org/books/university-physics-volume-2/pages/1-1-temperature-and-thermal-equilibrium)
- *University Physics Volume 2*, cap. 2: [The Kinetic Theory of Gases](https://openstax.org/books/university-physics-volume-2/pages/2-1-molecular-model-of-an-ideal-gas)
- *University Physics Volume 2*, cap. 3: [The First Law of Thermodynamics](https://openstax.org/books/university-physics-volume-2/pages/3-1-thermodynamic-systems)
- *University Physics Volume 2*, cap. 4: [The Second Law of Thermodynamics](https://openstax.org/books/university-physics-volume-2/pages/4-1-reversible-and-irreversible-processes)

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

[[Seminarios por área]] · [[FIS-03 - Física de semiconductores]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si una operación parece puramente simbólica, ¿qué límites de tiempo, energía y material impone realizarla en un dispositivo? [[landauer-1961|Lectura de contexto]]

**Idea de base** · ¿Cómo llevar la cuenta de cambios físicos distintos?

Dibuja el límite del sistema que disipa calor. ¿Por qué el límite ideal de borrar un bit no predice por sí solo el consumo de un portátil?

**Si te atascas** · [[Atlas por capas#Energía|Energía]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-fis-04 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja el sistema y su frontera. Enumera unidades, fuerzas o flujos y una idealización. Deduce una predicción dimensionalmente coherente y estima su incertidumbre. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FIS-04.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un procesador disipa 20 W durante cinco minutos. ¿Qué energía debe evacuar a temperatura estable?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 20 J/s por 300 s son 6000 J. En equilibrio térmico no se acumula energía neta.

Practica en la terminal con `python3 estudio.py examen --tema own-fis-04 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Termodinámica y límites físicos de la computación](https://es.wikipedia.org/wiki/Special:Search?search=Termodin%C3%A1mica%20y%20l%C3%ADmites%20f%C3%ADsicos%20de%20la%20computaci%C3%B3n) · [[Def · Conservación de energía|Conservación de energía]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Energy, power and heat dissipation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conservación de energía
> {'id': 'energia', 'nombre': 'Energía', 'alias': ['trabajo mecánico'], 'base': ['medida', 'modelo'], 'ayuda': ['integral'], 'debajo': ['medida'], 'problema': '¿Cómo llevar la cuenta de cambios físicos distintos?', 'mecanismo': 'Elige el sistema y registra almacenamiento y transferencias. Una fuerza constante en la dirección del desplazamiento realiza trabajo igual a fuerza por distancia.', 'prueba': '¿Pierde energía total un péndulo ideal aislado al subir?', 'contraste': 'Disminuye la cinética y aumenta la potencial en el sistema péndulo y Tierra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Energ%C3%ADa'}
>
> En un resorte con k=2 N/m y elongación 3 m, la energía elástica es 9 J.
>
> **Prueba** · Predice la rapidez al pasar por el equilibrio para una masa de 2 kg sin rozamiento.
>
> **Lectura de contraste** · OpenStax University Physics 1 §15.2. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Physical limits of computation». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.comp-ph](https://arxiv.org/list/physics.comp-ph/recent) · [harmonic oscillator simulation](https://arxiv.org/search/?query=harmonic+oscillator+simulation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
