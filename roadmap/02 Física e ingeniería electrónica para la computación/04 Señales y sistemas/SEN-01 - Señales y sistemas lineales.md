---
id: own-sen-01
tipo: unidad
titulo: Señales y sistemas lineales
orden: 1
procedencia: sintesis
codigo: SEN-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Señales y sistemas lineales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Señales y sistemas]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-SGP

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Continuous and discrete-time signals ^t01
- Linear time-invariant systems ^t02
- Convolution ^t03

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

**Idea de base** · ¿Cuándo una entrada determina una salida?

Ensaya una señal cero y una suma de señales. Explica por qué superar la primera prueba es necesario pero insuficiente para linealidad.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-sen-01 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una señal y sus muestras con escala. Intenta construir otra señal que produzca las mismas lecturas. Declara qué restricción permitiría distinguirlas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEN-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Es lineal el sistema y=2x+1?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Con entrada cero da uno. Incumple la condición de homogeneidad.

Practica en la terminal con `python3 estudio.py examen --tema own-sen-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Señales y sistemas lineales](https://es.wikipedia.org/wiki/Special:Search?search=Se%C3%B1ales%20y%20sistemas%20lineales) · [[Def · Muestreo|Muestreo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Continuous and discrete-time signals» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Muestreo
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> Un coseno de 9 Hz muestreado a 10 Hz coincide en las muestras con uno de 1 Hz de fase cero.
>
> **Prueba** · Dibuja diez muestras y repite a 25 Hz.
>
> **Lectura de contraste** · The Scientist and Engineer's Guide to DSP, cap. 3. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Convolution». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SP](https://arxiv.org/list/eess.SP/recent) · [signal reconstruction](https://arxiv.org/search/?query=signal+reconstruction&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
