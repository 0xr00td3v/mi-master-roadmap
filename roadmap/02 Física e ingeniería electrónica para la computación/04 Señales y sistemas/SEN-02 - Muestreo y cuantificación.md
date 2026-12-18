---
id: own-sen-02
tipo: unidad
titulo: Muestreo y cuantificación
orden: 2
procedencia: sintesis
codigo: SEN-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Muestreo y cuantificación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Señales y sistemas]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-SGP, Shannon 1949

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Sampling theorem ^t01
- Aliasing ^t02
- Quantization noise ^t03

## Fuentes para investigar

- [[dspguide|The Scientist and Engineer's Guide to Digital Signal Processing]] · acceso: abierto
- [[shannon-1948|A Mathematical Theory of Communication]] · acceso: restringido
- [[shannon-1949|Communication in the Presence of Noise]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEN-01 - Señales y sistemas lineales]] · [[SEN-03 - Análisis en frecuencia y filtrado]]

**Entrada** · [[Cálculo y análisis]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo conservar la información útil de una onda usando cantidades discretas y distinguir lo perdido al medirla? [[shannon-1949|Lectura de contexto]]

**Idea de base** · ¿Qué información sobrevive al medir en instantes separados?

Dibuja dos ondas distintas que coinciden en instantes enteros. Separa el error temporal del redondeo de amplitud.

**Si te atascas** · [[Atlas por capas#Muestreo|Muestreo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-sen-02 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una señal y sus muestras con escala. Intenta construir otra señal que produzca las mismas lecturas. Declara qué restricción permitiría distinguirlas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEN-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuántos niveles tiene un ADC ideal de ocho bits? ¿Qué paso da en un rango de 4 V con 256 intervalos iguales?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 256 códigos y 4/256 V por intervalo, unos 15,625 mV.

Practica en la terminal con `python3 estudio.py examen --tema own-sen-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Muestreo y cuantificación](https://es.wikipedia.org/wiki/Special:Search?search=Muestreo%20y%20cuantificaci%C3%B3n) · [[Def · Muestreo|Muestreo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Sampling theorem» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Muestreo
> {'id': 'muestreo', 'nombre': 'Muestreo', 'alias': ['sampling'], 'base': ['onda'], 'ayuda': ['funcion'], 'debajo': ['onda'], 'problema': '¿Qué información sobrevive al medir en instantes separados?', 'mecanismo': 'Una señal continua produce una sucesión. Distintas señales pueden coincidir en cada muestra.', 'prueba': '¿Qué ves al medir un seno puro en cada periodo empezando por cero?', 'contraste': 'Solo ceros. Las muestras también serían compatibles con silencio.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestreo'}
>
> Un coseno de 9 Hz muestreado a 10 Hz coincide en las muestras con uno de 1 Hz de fase cero.
>
> **Prueba** · Dibuja diez muestras y repite a 25 Hz.
>
> **Lectura de contraste** · The Scientist and Engineer's Guide to DSP, cap. 3. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Quantization noise». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SP](https://arxiv.org/list/eess.SP/recent) · [signal reconstruction](https://arxiv.org/search/?query=signal+reconstruction&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
