---
id: own-emb-02
tipo: unidad
titulo: Sistemas operativos de tiempo real
orden: 4
procedencia: sintesis
codigo: EMB-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Sistemas operativos de tiempo real

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Sistemas embebidos y tiempo real]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-ESY

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Real-time scheduling (rate monotonic, EDF) ^t01
- Priority inversion ^t02
- Determinism and worst-case execution time ^t03

## Fuentes para investigar

- [[white-embedded|Making Embedded Systems: Design Patterns for Great Software]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[EMB-01 - Microcontroladores y periféricos]]

**Entrada** · [[Arquitectura de computadores]]

**Vocabulario** · [Sistemas operativos de tiempo real](https://es.wikipedia.org/wiki/Special:Search?search=Sistemas%20operativos%20de%20tiempo%20real) · [[Def · Plazo de ejecución|Plazo de ejecución]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Real-time scheduling (rate monotonic, EDF)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Plazo de ejecución
> En tiempo real importa terminar dentro del plazo.
>
> Un ciclo de 10 ms con 3 ms de lectura y 6 de cálculo deja 1 ms para salida.
>
> **Prueba** · Simula un retardo adicional de 2 ms y registra plazos perdidos.
>
> **Lectura de contraste** · FreeRTOS Kernel Book, Task Management. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Determinism and worst-case execution time». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
