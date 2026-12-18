---
id: cs-dm-core
tipo: unidad
titulo: Conceptos básicos de sistemas de bases de datos
orden: 2
procedencia: fuente
codigo: DM-Core
correspondencias:
- CS2023 DM-Core
relacionados:
- cs-pdc-algorithms
estado: sin-empezar
titulo_original: Core Database System Concepts
---

# Conceptos básicos de sistemas de bases de datos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Core "Core Database System Concepts" · **Título original:** Core Database System Concepts

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify at least four advantages that using a database system provides. ^o01
2. Enumerate the components of a (relational) database system. ^o02
3. Follow a query as it is processed by the components of a (relational) database system. ^o03
4. Defend the value of data independence. ^o04
5. Compose a simple select-project-join query in SQL. ^o05
6. Enumerate the four properties of a correct transaction manager. ^o06
7. Describe the advantages for eliminating duplicate repeated data. ^o07
8. Outline how MapReduce uses parallelism to process data efficiently. ^o08
9. Evaluate the differences between structured and semi/unstructured databases. ^o09

## Temas

- Purpose and advantages of database systems · *CS Core* ^t01
- Components of database systems · *CS Core* ^t02
- Design of core DBMS functions (e.g., query mechanisms, transaction management, buffer management, access methods) · *CS Core* ^t03
- Database architecture, data independence, and data abstraction · *CS Core* ^t04
- Transaction management · *CS Core* ^t05
- Normalization · *CS Core* ^t06
- Approaches for managing large volumes of data (e.g., NoSQL database systems, use of MapReduce) · *CS Core* ^t07
- How to support CRUD-only applications · *CS Core* ^t08
- Distributed databases/cloud-based systems · *CS Core* ^t09
- Structured, semi-structured, and unstructured data · *CS Core* ^t10
- Use of a declarative query language · *CS Core* ^t11
- Systems supporting structured and/or stream content · *KA Core* ^t12

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Data - Papel de los datos y ciclo de vida]] · [[DM-Modeling - Modelado de datos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo pedir datos sin fijar un procedimiento de búsqueda?

Separa esquema, datos e implementación. ¿Qué pregunta sobre un préstamo puedes responder sin conocer el archivo?

**Si te atascas** · [[Atlas por capas#SQL|SQL]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-core --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Core.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una transferencia descuenta saldo y falla antes de abonarlo. ¿Qué garantiza la atomicidad?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Que el conjunto se confirma entero o se revierte. El descuento aislado no debe persistir.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-core --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Conceptos básicos de sistemas de bases de datos](https://es.wikipedia.org/wiki/Special:Search?search=Conceptos%20b%C3%A1sicos%20de%20sistemas%20de%20bases%20de%20datos) · Core Database System Concepts · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Purpose and advantages of database systems» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Systems supporting structured and/or stream content». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
