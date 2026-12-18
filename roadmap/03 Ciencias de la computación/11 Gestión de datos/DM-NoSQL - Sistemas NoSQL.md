---
id: cs-dm-nosql
tipo: unidad
titulo: Sistemas NoSQL
orden: 8
procedencia: fuente
codigo: DM-NoSQL
correspondencias:
- CS2023 DM-NoSQL
relacionados:
- cs-pdc-communication
- cs-spd-web
estado: sin-empezar
titulo_original: NoSQL Systems
---

# Sistemas NoSQL

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-NoSQL "NoSQL Systems" · **Título original:** NoSQL Systems

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Develop a use case for the use of NoSQL over RDBMS. ^o01
2. Describe the defining characteristics behind Key-Value and Document-based data models. ^o02

## Temas

- Why NoSQL? (e.g., Impedance mismatch between Application [CRUD] and RDBMS) · *KA Core* ^t01
- Key-Value and Document data model · *KA Core* ^t02
- Storage systems (e.g., Key-Value systems, Data Lakes) · *Non-core* ^t03
- Distribution Models (Sharding and Replication) · *Non-core* ^t04
- Graph Databases · *Non-core* ^t05
- Consistency Models (Update and Read, Quorum consistency, CAP theorem) · *Non-core* ^t06
- Processing model (e.g., Map-Reduce, multi-stage map-reduce, incremental map-reduce) · *Non-core* ^t07
- Case Studies: Cloud storage system (e.g., S3); Graph databases; When not to use NoSQL · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Communication - Comunicación]]
- [[SPD-Web - Plataformas web]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Internals - Funcionamiento interno del SGBD]] · [[DM-Security - Seguridad y privacidad de datos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Dibuja el mismo préstamo como documento y como pares clave-valor. ¿Qué lectura simplificas y qué actualización duplicas?

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-nosql --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-NoSQL.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuándo facilita las lecturas almacenar un pedido y sus líneas en un solo documento?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cuando se consultan juntos y su tamaño es acotado. Una línea compartida y mutable introduce costes de consistencia.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-nosql --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sistemas NoSQL](https://es.wikipedia.org/wiki/Special:Search?search=Sistemas%20NoSQL) · NoSQL Systems · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Why NoSQL? (e.g., Impedance mismatch between Application CRUD and RDBMS)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Case Studies: Cloud storage system (e.g., S3); Graph databases; When not to use NoSQL». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
