---
id: cs-dm-modeling
tipo: unidad
titulo: Modelado de datos
orden: 3
procedencia: fuente
codigo: DM-Modeling
correspondencias:
- CS2023 DM-Modeling
relacionados:
- cs-fpl-oop
- cs-msf-discrete
- cs-spd-interactive
estado: sin-empezar
titulo_original: Data Modeling
---

# Modelado de datos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Modeling "Data Modeling" · **Título original:** Data Modeling

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the components of the relational data model. ^o01
2. Model 1:1, 1:n, and n:m relationships using the relational data model. ^o02
3. Describe the components of the E-R (or some other non-relational) data model. ^o03
4. Model a given environment using a conceptual data model. ^o04
5. Model a given environment using the document-based or key-value store-based data model. ^o05

## Temas

- Data modeling · *CS Core* ^t01
- Relational data model · *CS Core* ^t02
- Conceptual models (e.g., entity-relationship, UML diagrams) · *KA Core* ^t03
- Semi-structured data models (expressed using DTD, XML, or JSON Schema, for example) · *KA Core* ^t04
- Spreadsheet models · *Non-core* ^t05
- Object-oriented models · *Non-core* ^t06
- New features in SQL · *Non-core* ^t07
- Specialized Data Modeling topics · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-OOP - Programación orientada a objetos]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]
- [[SPD-Interactive - Plataformas de computación interactiva]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Core - Conceptos básicos de sistemas de bases de datos]] · [[DM-Relational - Bases de datos relacionales]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Representa una relación muchos a muchos con dos conjuntos de tarjetas. ¿Qué información desaparece al guardar solo un nombre?

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-modeling --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Modeling.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo representarías alumnos que cursan varias materias con varios alumnos cada una?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Crea una entidad de matrícula con referencias a alumno y materia, incluyendo periodo si hay repeticiones.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-modeling --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelado de datos](https://es.wikipedia.org/wiki/Special:Search?search=Modelado%20de%20datos) · Data Modeling · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Data modeling» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Specialized Data Modeling topics». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
