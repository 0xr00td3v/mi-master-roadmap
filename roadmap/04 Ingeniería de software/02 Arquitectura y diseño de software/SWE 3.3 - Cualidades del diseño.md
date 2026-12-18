---
id: swe-3-3
tipo: unidad
titulo: Cualidades del diseño
orden: 7
procedencia: fuente
codigo: SWE 3.3
correspondencias:
- SWEBOK v4 3.3
relacionados: []
estado: sin-empezar
titulo_original: Software Design Qualities
---

# Cualidades del diseño

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 3 (Software Design), sección 3.3 "Software Design Qualities" · **Título original:** Software Design Qualities

## Temas

- Concurrency ^t01
- Control and Event Handling ^t02
- Data Persistence ^t03
- Distribution of Components ^t04
- Errors and Exception Handling, Fault Tolerance ^t05
- Integration and Interoperability ^t06
- Assurance, Security, and Safety ^t07
- Variability ^t08

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 3.2 - Procesos de diseño]] · [[SWE 3.4 - Registro de diseños]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

**Vocabulario** · [Cualidades del diseño](https://es.wikipedia.org/wiki/Special:Search?search=Cualidades%20del%20dise%C3%B1o) · Software Design Qualities · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Concurrency» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Acoplamiento
> Cambios que se propagan entre componentes revelan dependencias.
>
> Si tres pantallas leen directamente un formato de disco, renombrar un campo puede romper las tres.
>
> **Prueba** · Introduce un adaptador y compara el número de consumidores afectados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 2–3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Variability». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
