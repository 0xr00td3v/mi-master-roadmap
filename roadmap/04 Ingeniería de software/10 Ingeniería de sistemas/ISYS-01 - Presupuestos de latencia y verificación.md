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

### Prueba sin apuntes

El presupuesto es 100 ms. Dos partes secuenciales consumen 35 y 40 ms. ¿Cuánto queda para red y cola si reservas 10 ms de margen?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quedan 15 ms. El margen de 10 ms sigue intacto. Esta cuenta supone que no hay solapamiento.

Practica en la terminal con `python3 estudio.py examen --tema own-isys-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Presupuestos de latencia y verificación](https://es.wikipedia.org/wiki/Special:Search?search=Presupuestos%20de%20latencia%20y%20verificaci%C3%B3n) · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Límite del sistema» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> El alcance de una medición depende de sus dos marcas de tiempo.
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
