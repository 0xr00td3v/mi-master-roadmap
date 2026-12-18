---
id: own-bioinf-01
tipo: unidad
titulo: Interpretación de una matriz de datos agregados
orden: 1
procedencia: decision
codigo: BIOINF-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Interpretación de una matriz de datos agregados

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias de la computación]] · **Área** · [[Bioinformática y biología computacional]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Denominador común ^t01
- Frecuencias relativas ^t02
- Sesgo de composición ^t03

## Pregunta de partida

Las tablas agregadas de colecciones científicas pueden reunir observaciones tomadas con esfuerzos muy distintos. Antes de interpretar una figura de biodiversidad conviene separar lo que indica la tabla de lo que ignoramos sobre la población.

## Modelo y límites

Una columna muestra el número de registros de cada clase en un archivo. Divide cada cantidad por el total de su columna para comparar composiciones. Como las proporciones suman uno, un cambio en otra fila puede alterar la fracción de una clase cuyo recuento permanece fijo.

## Laboratorio en papel y proyecto

Dibuja dos barras apiladas de los recuentos ficticios (3,4,3) y (3,14,3). Repite con porcentajes. Redacta dos pies de figura que indiquen tamaños y límites de interpretación. Señala una conclusión que no se pueda extraer.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[OpenStax, Introductory Statistics 2e, frecuencias y tablas](https://openstax.org/details/books/introductory-statistics-2e). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Bioinformática y biología computacional]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comparar colecciones agregadas cuando sus criterios de registro y su tamaño son distintos? [[openstax-introstats2e|Lectura de contexto]]

**Idea de base** · ¿Cómo representar una parte sin depender del tamaño del corte?

Reconstruye dos columnas de observaciones agregadas con igual proporción y tamaños distintos. ¿Qué afirmación no se puede deducir de esos porcentajes?

**Si te atascas** · [[Atlas por capas#Fracción|Fracción]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-bioinf-01 --niveles 1`.

**Para estudiar un tema concreto** · Trabaja con una tabla ficticia de recuentos agregados. Distingue lo medido del tratamiento estadístico. Compara denominadores y explica qué interpretación excede los datos. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "BIOINF-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos catálogos incluyen 12 registros de una clase. Sus totales son 60 y 120. ¿Qué puedes afirmar?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La representación pasa de 20 % a 10 %. El recuento es igual. Estos datos solos no permiten inferir un cambio poblacional.

Practica en la terminal con `python3 estudio.py examen --tema own-bioinf-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Interpretación de una matriz de datos agregados](https://es.wikipedia.org/wiki/Special:Search?search=Interpretaci%C3%B3n%20de%20una%20matriz%20de%20datos%20agregados) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Denominador común» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'fraccion', 'nombre': 'Fracción', 'alias': ['racional', 'fracciones', 'proporciones'], 'base': ['numero', 'division'], 'ayuda': ['entero'], 'debajo': ['division'], 'problema': '¿Cómo representar una parte sin depender del tamaño del corte?', 'mecanismo': 'El denominador positivo fija partes iguales de la unidad y el numerador cuántas tomas. Multiplicar ambos por el mismo entero positivo preserva la razón.', 'prueba': '¿Es un medio siempre mayor que un tercio en cantidad física?', 'contraste': 'Solo si comparas partes de la misma unidad o conoces sus tamaños.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fracci%C3%B3n'}
>
> Un cero en una tabla puede indicar ausencia de registros, sin probar ausencia real.
>
> **Prueba** · ¿Qué metadatos de observación necesitarías para comparar las colecciones?
>
> **Lectura de contraste** · OpenStax, Introductory Statistics 2e, frecuencias y tablas. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Sesgo de composición». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [q-bio.QM](https://arxiv.org/list/q-bio.QM/recent) · [statistical visualization](https://arxiv.org/search/?query=statistical+visualization&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
