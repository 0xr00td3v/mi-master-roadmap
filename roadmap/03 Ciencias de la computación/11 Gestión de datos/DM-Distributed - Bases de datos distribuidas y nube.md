---
id: cs-dm-distributed
tipo: unidad
titulo: Bases de datos distribuidas y nube
orden: 11
procedencia: fuente
codigo: DM-Distributed
correspondencias:
- CS2023 DM-Distributed
relacionados:
- cs-nc-fundamentals
- cs-pdc-algorithms
- cs-pdc-coordination
- cs-pdc-programs
- cs-sf-foundations
estado: sin-empezar
titulo_original: Distributed Databases/Cloud Computing
---

# Bases de datos distribuidas y nube

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Distributed "Distributed Databases/Cloud Computing" · **Título original:** Distributed Databases/Cloud Computing

## Temas

- Distributed DBMS · *Non-core* ^t01
- Parallel DBMS · *Non-core* ^t02

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[NC-Fundamentals - Fundamentos de redes]]
- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]
- [[PDC-Coordination - Coordinación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SF-Foundations - Conceptos básicos de sistemas]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Analytics - Analítica de datos]] · [[DM-Unstructured - Datos semiestructurados y no estructurados]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Dibuja dos réplicas y retrasa una escritura. ¿Qué lecturas serían compatibles con cada garantía de consistencia?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-distributed --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Distributed.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una lectura desde una réplica devuelve el valor anterior tras escribir. ¿Qué garantía falta?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Falta lectura de las propias escrituras para esa sesión. La propagación asíncrona puede explicar el retraso.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-distributed --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Bases de datos distribuidas y nube](https://es.wikipedia.org/wiki/Special:Search?search=Bases%20de%20datos%20distribuidas%20y%20nube) · Distributed Databases/Cloud Computing · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Distributed DBMS» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Parallel DBMS». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
