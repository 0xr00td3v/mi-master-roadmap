---
id: cs-dm-querying
tipo: unidad
titulo: Construcción de consultas
orden: 5
procedencia: fuente
codigo: DM-Querying
correspondencias:
- CS2023 DM-Querying
relacionados: []
estado: sin-empezar
titulo_original: Query Construction
---

# Construcción de consultas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Querying "Query Construction" · **Título original:** Query Construction

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compose SQL queries that incorporate select, project, join, union, intersection, set difference, and set division. ^o01
2. Determine when a nested SQL query is correlated or not. ^o02
3. Iterate over data retrieved programmatically from a database via an SQL query. ^o03
4. Define, in SQL, a relation schema, including all integrity constraints and delete/update triggers. ^o04
5. Compose an SQL query to update a tuple in a relation. ^o05

## Temas

- SQL Query Formation · *CS Core* ^t01
- Relational Algebra · *KA Core* ^t02
- SQL · *KA Core* ^t03
- Relational Calculus · *Non-core* ^t04
- QBE and 4th-generation environments · *Non-core* ^t05
- Different ways to invoke non-procedural queries in conventional languages · *Non-core* ^t06
- Introduction to other major query languages (e.g., XPATH, SPARQL) · *Non-core* ^t07
- Stored procedures · *Non-core* ^t08

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Relational - Bases de datos relacionales]] · [[DM-Processing - Procesamiento de consultas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

¿Qué diferencia hay entre COUNT(*) y COUNT(columna) con tres filas y un nulo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La primera expresión cuenta tres filas y la segunda dos valores no nulos.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-querying --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Construcción de consultas](https://es.wikipedia.org/wiki/Special:Search?search=Construcci%C3%B3n%20de%20consultas) · Query Construction · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «SQL Query Formation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Stored procedures». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
