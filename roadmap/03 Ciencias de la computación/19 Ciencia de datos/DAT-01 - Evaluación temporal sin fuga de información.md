---
id: own-dat-01
tipo: unidad
titulo: Evaluación temporal sin fuga de información
orden: 1
procedencia: decision
codigo: DAT-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Evaluación temporal sin fuga de información

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias de la computación]] · **Área** · [[Ciencia de datos]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Instante de predicción ^t01
- Validación cronológica ^t02
- Línea base ingenua ^t03

## Pregunta de partida

Un pronóstico operativo solo puede usar los datos disponibles cuando se emite. Una tabla histórica suele contener columnas actualizadas después del evento. Si no distingues ambas fechas, un sistema puede aparentar que conoce el futuro.

## Modelo y límites

En una serie ordenada entrena con el pasado y evalúa el siguiente periodo. Para cada fecha conserva el conjunto de datos que habría estado disponible. Como referencia predice el último valor observado. El error absoluto medio suma las distancias absolutas y divide por el número de pronósticos.

## Laboratorio en papel y proyecto

Usa la serie 3, 5, 8, 6, 9, 12, 7, 8. Compara última observación y media de las tres anteriores sobre las mismas cinco fechas finales. Guarda una fila por pronóstico. Explica por qué cinco puntos no bastan para declarar un ganador universal.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Hyndman y Athanasopoulos, Forecasting Principles and Practice, §5.10](https://otexts.com/fpp3/tscv.html). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Ciencia de datos]]

**Entrada** · [[Probabilidad y estadística]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cuándo cabe trasladar un patrón de registros pasados a observaciones futuras? [[bishop-prml|Lectura de contexto]]

**Idea de base** · ¿A quién representan las mediciones?

Dibuja la frontera temporal exacta de un pronóstico. ¿Qué atributos existen en el archivo final pero aún no en ese instante?

**Si te atascas** · [[Atlas por capas#Muestra estadística|Muestra estadística]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-dat-01 --niveles 1`.

**Para estudiar un tema concreto** · Identifica la unidad observada y reconstruye cómo llegó a la tabla. Compara una medida agregada con su desglose. Busca una variable que cambie la interpretación. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DAT-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Si las observaciones son 4, 7, 7 y 10, ¿qué error absoluto medio logra predecir siempre el dato anterior?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Desde la segunda fecha los errores son 3, 0 y 3. Su media es 2. La primera fecha carece de antecedente.

Practica en la terminal con `python3 estudio.py examen --tema own-dat-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Evaluación temporal sin fuga de información](https://es.wikipedia.org/wiki/Special:Search?search=Evaluaci%C3%B3n%20temporal%20sin%20fuga%20de%20informaci%C3%B3n) · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Instante de predicción» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'datos', 'nombre': 'Muestra estadística', 'alias': ['estadística', 'datos', 'muestra'], 'base': ['conjunto', 'modelo'], 'ayuda': ['prob'], 'debajo': ['conjunto', 'evidencia'], 'problema': '¿A quién representan las mediciones?', 'mecanismo': 'Identifica población, regla de selección, unidad observada y valores ausentes antes de agregar.', 'prueba': '¿Más respuestas voluntarias eliminan el sesgo de selección?', 'contraste': 'Pueden reducir variación sin corregir quién participa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestra%20estad%C3%ADstica'}
>
> Una media centrada en el día de predicción puede incorporar el valor de mañana.
>
> **Prueba** · ¿Cómo redefinirías la media para calcularla antes de empezar el día?
>
> **Lectura de contraste** · Hyndman y Athanasopoulos, Forecasting Principles and Practice, §5.10. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Línea base ingenua». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ML](https://arxiv.org/list/stat.ML/recent) · [model selection](https://arxiv.org/search/?query=model+selection&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
