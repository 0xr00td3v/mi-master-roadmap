---
id: cs-dm-relational
tipo: unidad
titulo: Bases de datos relacionales
orden: 4
procedencia: fuente
codigo: DM-Relational
correspondencias:
- CS2023 DM-Relational
relacionados:
- cs-os-files
estado: sin-empezar
titulo_original: Relational Databases
---

# Bases de datos relacionales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Relational "Relational Databases" · **Título original:** Relational Databases

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the defining characteristics behind the relational data model. ^o01
2. Comment on the difference between a foreign key and a superkey. ^o02
3. Enumerate the different types of integrity constraints. ^o03
4. Compose a relational schema from a conceptual schema which contains 1:1, 1:n, and n:m relationships. ^o04
5. Map appropriate file structure to relations and indices. ^o05
6. Describe how functional dependency theory generalizes the notion of key. ^o06
7. Defend a given decomposition as lossless and or dependency preserving. ^o07
8. Detect which normal form a given decomposition yields. ^o08
9. Comment on reasons for denormalizing a relation. ^o09

## Temas

- Entity and referential integrity: Candidate key, superkeys · *CS Core* ^t01
- Relational database design · *CS Core* ^t02
- Mapping conceptual schema to a relational schema · *KA Core* ^t03
- Physical database design: file and storage structures · *KA Core* ^t04
- Introduction to Functional dependency theory · *KA Core* ^t05
- Normalization Theory · *KA Core* ^t06
- Functional dependency theory · *Non-core* ^t07
- Normalization theory · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[OS-Files - Sistemas de archivos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Modeling - Modelado de datos]] · [[DM-Querying - Construcción de consultas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Compara una relación matemática con el resultado de proyectar títulos repetidos en SQL. ¿Dónde hace falta DISTINCT?

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-relational --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Relational.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué evita una clave foránea desde pedido a cliente?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Impide referenciar un cliente inexistente cuando la restricción está activa y el valor no es nulo.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-relational --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Bases de datos relacionales](https://es.wikipedia.org/wiki/Special:Search?search=Bases%20de%20datos%20relacionales) · Relational Databases · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Entity and referential integrity: Candidate key, superkeys» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Normalization theory». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
