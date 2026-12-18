---
id: cs-dm-internals
tipo: unidad
titulo: Funcionamiento interno del SGBD
orden: 7
procedencia: fuente
codigo: DM-Internals
correspondencias:
- CS2023 DM-Internals
relacionados:
- cs-os-concurrency
- cs-os-memory
- cs-pdc-coordination
- cs-sf-resource
estado: sin-empezar
titulo_original: DBMS Internals
---

# Funcionamiento interno del SGBD

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Internals "DBMS Internals" · **Título original:** DBMS Internals

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe how a DBMS manages its Buffer Pool. ^o01
2. Describe the four properties for a correct transaction manager. ^o02
3. Outline the principle of serializability. ^o03

## Temas

- DB Buffer Management · *KA Core* ^t01
- Transaction Management · *KA Core* ^t02
- Concurrency Control · *KA Core* ^t03
- Recovery Manager · *KA Core* ^t04
- Concurrency Control · *Non-core* ^t05
- Recovery Manager · *Non-core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[OS-Concurrency - Concurrencia]]
- [[OS-Memory - Gestión de memoria]]
- [[PDC-Coordination - Coordinación]]
- [[SF-Resource - Gestión de recursos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Processing - Procesamiento de consultas]] · [[DM-NoSQL - Sistemas NoSQL]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo reducir el número de páginas en un camino de búsqueda?

Sigue una clave desde la raíz hasta una página. Cambia el tamaño disponible y predice cómo afecta al número de hijos.

**Si te atascas** · [[Atlas por capas#Árbol B|Árbol B]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-internals --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Internals.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuántas filas de 100 bytes caben en una página de 4096 bytes sin cabecera ni fragmentación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Caben 40 filas enteras y sobran 96 bytes. El espacio de gestión reduciría la capacidad.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-internals --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Funcionamiento interno del SGBD](https://es.wikipedia.org/wiki/Special:Search?search=Funcionamiento%20interno%20del%20SGBD) · DBMS Internals · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «DB Buffer Management» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'btree', 'nombre': 'Árbol B', 'alias': ['B-tree', 'B tree', 'BTree', 'árbol B+'], 'base': ['arbol', 'orden'], 'ayuda': ['pagina'], 'debajo': ['pagina', 'arbol'], 'problema': '¿Cómo reducir el número de páginas en un camino de búsqueda?', 'mecanismo': 'Cada nodo ordena claves y separa varios subárboles. Los árboles B mantienen las hojas a igual profundidad. Hay variantes en la ubicación de los registros.', 'prueba': '¿Un nodo interno con tres claves separadoras puede tener cuatro hijos?', 'contraste': 'Sí, separa cuatro intervalos. La política para claves iguales depende del diseño.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81rbol%20B'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Recovery Manager». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
