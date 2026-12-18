---
id: cs-dm-unstructured
tipo: unidad
titulo: Datos semiestructurados y no estructurados
orden: 12
procedencia: fuente
codigo: DM-Unstructured
correspondencias:
- CS2023 DM-Unstructured
relacionados: []
estado: sin-empezar
titulo_original: Semi-structured and Unstructured Databases
---

# Datos semiestructurados y no estructurados

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Unstructured "Semi-structured and Unstructured Databases" · **Título original:** Semi-structured and Unstructured Databases

## Temas

- Vectorized unstructured data (text, video, audio, etc.) and vector storage · *Non-core* ^t01
- Semi-structured databases (e.g., JSON) · *Non-core* ^t02

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Distributed - Bases de datos distribuidas y nube]] · [[DM-SEP - Sociedad, ética y profesión en datos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

En JSON, ¿equivale un atributo ausente a uno presente con valor null?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Son estados distintos. Define en el esquema si significan desconocido, borrado o falta de envío.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-unstructured --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Datos semiestructurados y no estructurados](https://es.wikipedia.org/wiki/Special:Search?search=Datos%20semiestructurados%20y%20no%20estructurados) · Semi-structured and Unstructured Databases · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Vectorized unstructured data (text, video, audio, etc.) and vector storage» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> Una estructura auxiliar acelera ciertas consultas a cambio de espacio y mantenimiento.
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Semi-structured databases (e.g., JSON)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
