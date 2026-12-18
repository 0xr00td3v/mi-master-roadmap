---
id: cs-dm-processing
tipo: unidad
titulo: Procesamiento de consultas
orden: 6
procedencia: fuente
codigo: DM-Processing
correspondencias:
- CS2023 DM-Processing
relacionados:
- cs-al-complexity
- cs-al-foundational
- cs-os-files
- cs-pdc-algorithms
- cs-sec-foundations
- cs-sep-sustainability
- cs-sf-performance
estado: sin-empezar
titulo_original: Query Processing
---

# Procesamiento de consultas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Processing "Query Processing" · **Título original:** Query Processing

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the purpose and organization of both B+ tree and hash index structures. ^o01
2. Compose an SQL command to create an index (any kind). ^o02
3. Specify the steps for the various query operator algorithms: external sorting, projection with duplicate elimination, sort-merge join, hash-join, block nested-loop join. ^o03
4. Derive the run-time (in I/O requests) for each of the above algorithms. ^o04
5. Transform a query in relational algebra to its equivalent appropriate for a left-deep, pipelined execution. ^o05
6. Compute selectivity estimates for a given selection and/or join operation. ^o06
7. Describe how to modify an index structure to facilitate an index-only operation for a given relation. ^o07
8. For a given scenario decide on which indices to support for the efficient execution of a set of queries. ^o08
9. Describe how DBMSs leverage parallelism to speed up query processing by dividing the work across multiple processors or nodes. ^o09

## Temas

- Page structures · *KA Core* ^t01
- Index structures · *KA Core* ^t02
- File structures · *KA Core* ^t03
- Algorithms for query operators · *KA Core* ^t04
- Query transformations · *KA Core* ^t05
- Query optimization · *KA Core* ^t06
- Parallel Query Processing (e.g., parallel scan, parallel join, parallel aggregation) · *KA Core* ^t07
- Database tuning/performance · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Complexity - Complejidad]]
- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[OS-Files - Sistemas de archivos]]
- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Sustainability - Sostenibilidad]]
- [[SF-Performance - Rendimiento del sistema]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Querying - Construcción de consultas]] · [[DM-Internals - Funcionamiento interno del SGBD]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo elegir entre recorridos que calculan el mismo resultado?

Descompón una consulta en operaciones lógicas y dos maneras de ejecutarlas. ¿Qué tendría que observar para distinguir los planes?

**Si te atascas** · [[Atlas por capas#Plan de consulta|Plan de consulta]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-processing --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Processing.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una consulta que devuelve casi todas las filas podría ignorar un índice?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Recorrer la tabla de forma secuencial puede costar menos que buscar casi todas las filas mediante accesos adicionales.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-processing --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Procesamiento de consultas](https://es.wikipedia.org/wiki/Special:Search?search=Procesamiento%20de%20consultas) · Query Processing · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Page structures» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'plan', 'nombre': 'Plan de consulta', 'alias': ['optimizador', 'query planner'], 'base': ['relacion'], 'ayuda': ['indice'], 'debajo': ['indice', 'pagina'], 'problema': '¿Cómo elegir entre recorridos que calculan el mismo resultado?', 'mecanismo': 'El planificador estima costes para elegir operaciones, órdenes de combinación y posibles índices.', 'prueba': '¿EXPLAIN QUERY PLAN mide el tiempo real?', 'contraste': 'Describe una estrategia. Medir tiempo requiere ejecutar bajo condiciones controladas.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Plan%20de%20consulta'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Database tuning/performance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
