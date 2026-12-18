---
id: cs-dm-data
tipo: unidad
titulo: Papel de los datos y ciclo de vida
orden: 1
procedencia: fuente
codigo: DM-Data
correspondencias:
- CS2023 DM-Data
relacionados:
- cs-sec-foundations
- cs-sep-context
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: The Role of Data and the Data Life Cycle
---

# Papel de los datos y ciclo de vida

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Data "The Role of Data and the Data Life Cycle" · **Título original:** The Role of Data and the Data Life Cycle

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify the five stages of the Data Life Cycle. ^o01

## Temas

- The Data Life Cycle: Creation-Processing-Review/Reporting-Retention/Retrieval-Destruction (See also: SEP-Context, SEP-Ethical-Analysis, SEP-Professional-Ethics · *CS Core* ^t01

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Context - Contexto social]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Core - Conceptos básicos de sistemas de bases de datos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Qué dos cosas estamos tratando como la misma?

Sigue una fila desde la captura al borrado. Identifica qué copias siguen permitiendo reconstruirla.

**Si te atascas** · [[Atlas por capas#Objeto|Objeto]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-data --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Data.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Si corriges un dato de origen, ¿qué informes debes revisar?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sigue las dependencias desde la fuente hacia transformaciones, agregados y salidas materializadas. Registra la versión corregida.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-data --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Papel de los datos y ciclo de vida](https://es.wikipedia.org/wiki/Special:Search?search=Papel%20de%20los%20datos%20y%20ciclo%20de%20vida) · The Role of Data and the Data Life Cycle · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «The Data Life Cycle: Creation-Processing-Review/Reporting-Retention/Retrieval-Destruction (See also: SEP-Context, SEP-Ethical-Analysis, SEP-Professional-Ethics» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'objeto', 'nombre': 'Objeto', 'alias': ['identidad', 'ontología', 'objeto de estudio'], 'base': [], 'ayuda': [], 'debajo': [], 'problema': '¿Qué dos cosas estamos tratando como la misma?', 'mecanismo': 'Fija qué propiedades importan para la pregunta y qué cambios conservan la identidad.', 'prueba': '¿Dos copias de una foto son una o dos?', 'contraste': 'Pueden ser dos archivos con el mismo contenido. Explicita el criterio.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Objeto'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Índice». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
