---
id: own-isys-01
tipo: unidad
titulo: Presupuestos de latencia y verificación
orden: 1
procedencia: decision
codigo: ISYS-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Presupuestos de latencia y verificación

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ingeniería de software]] · **Área** · [[Ingeniería de sistemas]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Límite del sistema ^t01
- Asignación de requisitos ^t02
- Prueba de aceptación ^t03

## Pregunta de partida

Un requisito de extremo a extremo suele repartirse entre equipos que observan solo una parte del recorrido. Para verificarlo hay que fijar el inicio, el final, la carga y cómo medimos un incumplimiento.

## Modelo y límites

En una cadena estrictamente secuencial los tiempos de una petición se suman. Si dos actividades independientes se solapan por completo, el tramo termina cuando acaba la más lenta. Sumar percentiles aislados de componentes no garantiza el mismo percentil de extremo a extremo.

## Laboratorio en papel y proyecto

Dibuja una captura de pantalla que tarda 20 ms, seguida de dos ramas de 45 y 60 ms y una composición final de 10 ms. Compara ejecución concurrente y en serie. Escribe una prueba de aceptación que incluya una carga y un umbral.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[NASA Systems Engineering Handbook, verificación y validación](https://www.nasa.gov/reference/systems-engineering-handbook/). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Ingeniería de sistemas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué puede fallar el conjunto aun si cada subsistema pasó su prueba local? [[ce2016|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Dibuja un tramo en paralelo seguido de uno en serie. ¿Cuándo debes tomar el máximo y cuándo sumar tiempos?

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-isys-01 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja fronteras e interfaces. Traza un requisito hasta su verificación y construye un ejemplo en que cada parte cumpla su contrato local y falle el conjunto. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "ISYS-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

El presupuesto es 100 ms. Dos partes secuenciales consumen 35 y 40 ms. ¿Cuánto queda para red y cola si reservas 10 ms de margen?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quedan 15 ms. El margen de 10 ms sigue intacto. Esta cuenta supone que no hay solapamiento.

Practica en la terminal con `python3 estudio.py examen --tema own-isys-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Presupuestos de latencia y verificación](https://es.wikipedia.org/wiki/Special:Search?search=Presupuestos%20de%20latencia%20y%20verificaci%C3%B3n) · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Límite del sistema» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Un registro del servidor puede omitir toda la espera en el cliente.
>
> **Prueba** · ¿Qué identificador enlaza eventos de una misma solicitud?
>
> **Lectura de contraste** · NASA Systems Engineering Handbook, verificación y validación. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Prueba de aceptación». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems modeling](https://arxiv.org/search/?query=systems+modeling&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
