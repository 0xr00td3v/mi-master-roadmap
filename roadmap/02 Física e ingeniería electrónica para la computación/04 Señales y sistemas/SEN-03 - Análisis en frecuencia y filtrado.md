---
id: own-sen-03
tipo: unidad
titulo: Análisis en frecuencia y filtrado
orden: 3
procedencia: sintesis
codigo: SEN-03
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Análisis en frecuencia y filtrado

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Señales y sistemas]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-SGP

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Fourier series and transform ^t01
- Discrete Fourier transform and FFT ^t02
- Z-transform ^t03
- FIR and IIR filters ^t04

## Fuentes para investigar

- [[dspguide|The Scientist and Engineer's Guide to Digital Signal Processing]] · acceso: abierto
- [[shannon-1948|A Mathematical Theory of Communication]] · acceso: restringido
- [[shannon-1949|Communication in the Presence of Noise]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEN-02 - Muestreo y cuantificación]]

**Entrada** · [[Cálculo y análisis]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo conservar la información útil de una onda usando cantidades discretas y distinguir lo perdido al medirla? [[shannon-1949|Lectura de contexto]]

**Idea de base** · ¿Cómo describir una perturbación que cambia en espacio y tiempo?

Calcula la media móvil de dos valores para una constante y una alternancia. ¿Por qué el mismo operador las trata distinto?

**Si te atascas** · [[Atlas por capas#Onda|Onda]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-sen-03 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una señal y sus muestras con escala. Intenta construir otra señal que produzca las mismas lecturas. Declara qué restricción permitiría distinguirlas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEN-03.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué hace el promedio de dos muestras consecutivas con una señal alternante +1,−1?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cancela la alternancia tras la primera pareja y conserva constantes. Es un filtro de paso bajo elemental.

Practica en la terminal con `python3 estudio.py examen --tema own-sen-03 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis en frecuencia y filtrado](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20en%20frecuencia%20y%20filtrado) · [[Def · Muestreo|Muestreo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Fourier series and transform» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Muestreo
> {'id': 'onda', 'nombre': 'Onda', 'alias': ['frecuencia', 'señal', 'ondas'], 'base': ['funcion', 'medida'], 'ayuda': [], 'debajo': ['funcion', 'medida'], 'problema': '¿Cómo describir una perturbación que cambia en espacio y tiempo?', 'mecanismo': 'Para una onda periódica viajera, un periodo desplaza el patrón una longitud de onda.', 'prueba': 'Si avanza a 10 m/s con frecuencia 2 Hz, ¿qué longitud tiene?', 'contraste': '5 m porque tarda medio segundo por ciclo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Onda'}
>
> Un coseno de 9 Hz muestreado a 10 Hz coincide en las muestras con uno de 1 Hz de fase cero.
>
> **Prueba** · Dibuja diez muestras y repite a 25 Hz.
>
> **Lectura de contraste** · The Scientist and Engineer's Guide to DSP, cap. 3. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «FIR and IIR filters». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SP](https://arxiv.org/list/eess.SP/recent) · [signal reconstruction](https://arxiv.org/search/?query=signal+reconstruction&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
