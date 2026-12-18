---
id: own-cog-01
tipo: unidad
titulo: Recuerdo diferido y calibración de confianza
orden: 1
procedencia: decision
codigo: COG-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Recuerdo diferido y calibración de confianza

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias naturales y cognitivas]] · **Área** · [[Ciencias cognitivas]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Predicción de recuerdo ^t01
- Prueba diferida ^t02
- Calibración ^t03

## Pregunta de partida

Durante la lectura, reconocer una respuesta puede dar sensación de dominio. La investigación sobre el efecto de prueba distingue el rendimiento en el momento de estudiar del recuerdo posterior sin apoyo.

## Modelo y límites

Antes de una prueba anota una probabilidad para cada respuesta. Codifica acierto como uno y fallo como cero. La puntuación de Brier binaria es la media de las diferencias al cuadrado entre probabilidades y resultados. Un valor menor indica mejores predicciones en ese conjunto. También depende de la dificultad.

## Laboratorio en papel y proyecto

Elige ocho preguntas comparables y anota tu confianza hoy. Mañana contesta sin apuntes y calcula la puntuación. Compara con predecir siempre 0,5. Describe cómo afectó la selección de preguntas y evita generalizar a otras personas.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Dunlosky y colaboradores, Improving Students’ Learning With Effective Learning Techniques, práctica de recuperación](https://doi.org/10.1177/1529100612453266). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Ciencias cognitivas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué datos distinguen la sensación de saber de la capacidad de recuperar una respuesta sin ayuda? [[dunlosky-2013|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir familiaridad de recuerdo independiente?

Distingue acertar de anticipar que acertarás. Construye dos series con igual acierto y diferente error de confianza.

**Si te atascas** · [[Atlas por capas#Recuperación activa|Recuperación activa]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-cog-01 --niveles 1`.

**Para estudiar un tema concreto** · Define el proceso mental propuesto y la tarea observable. Formula una predicción rival basada en atención o familiaridad y diseña una comparación que las distinga. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "COG-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Predijiste 0,8 y 0,6 para dos preguntas. Acertaste la primera y fallaste la segunda. ¿Qué puntuación de Brier obtienes?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Los errores cuadrados son 0,04 y 0,36. La media es 0,20. Las dos observaciones no bastan para evaluar calibración general.

Practica en la terminal con `python3 estudio.py examen --tema own-cog-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Recuerdo diferido y calibración de confianza](https://es.wikipedia.org/wiki/Special:Search?search=Recuerdo%20diferido%20y%20calibraci%C3%B3n%20de%20confianza) · [[Def · Recuperación activa|Recuperación activa]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Predicción de recuerdo» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Recuperación activa
> {'id': 'recuerdo', 'nombre': 'Recuperación activa', 'alias': ['aprendizaje', 'memoria humana'], 'base': ['evidencia'], 'ayuda': ['experimento'], 'debajo': ['experimento'], 'problema': '¿Cómo distinguir familiaridad de recuerdo independiente?', 'mecanismo': 'Intenta producir la respuesta antes de mirar, contrasta el error y cambia el contexto en otro momento.', 'prueba': '¿Reconocer una solución demuestra que puedes producirla?', 'contraste': 'Se requiere otra prueba sin verla.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Recuperaci%C3%B3n%20activa'}
>
> Reconocer la fórmula de memoria virtual no demuestra que puedas reconstruirla en una hoja vacía.
>
> **Prueba** · ¿Cómo distinguirías recuerdo de reconocimiento en tu prueba?
>
> **Lectura de contraste** · Dunlosky y colaboradores, Improving Students’ Learning With Effective Learning Techniques, práctica de recuperación. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Calibración». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [q-bio.NC](https://arxiv.org/list/q-bio.NC/recent) · [perception models](https://arxiv.org/search/?query=perception+models&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
