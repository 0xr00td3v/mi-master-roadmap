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

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo pedir datos sin fijar un procedimiento de búsqueda?

Traza un filtro sobre filas con valor desconocido. ¿Qué diferencia hay entre una comparación falsa y una indeterminada?

**Si te atascas** · [[Atlas por capas#SQL|SQL]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-querying --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Querying.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia hay entre COUNT(*) y COUNT(columna) con tres filas y un nulo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La primera expresión cuenta tres filas y la segunda dos valores no nulos.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-querying --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Construcción de consultas](https://es.wikipedia.org/wiki/Special:Search?search=Construcci%C3%B3n%20de%20consultas) · Query Construction · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «SQL Query Formation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'sql', 'nombre': 'SQL', 'alias': ['SQLite', 'bases de datos', 'base de datos', 'consulta SQL'], 'base': ['relacion', 'logica'], 'ayuda': ['conjunto'], 'debajo': ['plan', 'relacion'], 'problema': '¿Cómo pedir datos sin fijar un procedimiento de búsqueda?', 'mecanismo': 'Una consulta declara columnas, fuentes y condiciones. En SQLite se traduce a un programa de máquina virtual que ejecuta el plan escogido.', 'prueba': '¿Añadir un índice cambia el conjunto de identificadores en un filtro determinista sobre los mismos datos?', 'contraste': 'Los identificadores deben coincidir. Sin ORDER BY puede cambiar el orden observado.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=SQL'}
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
