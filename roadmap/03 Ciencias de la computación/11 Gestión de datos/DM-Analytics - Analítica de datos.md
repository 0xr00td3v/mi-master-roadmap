---
id: cs-dm-analytics
tipo: unidad
titulo: Analítica de datos
orden: 10
procedencia: fuente
codigo: DM-Analytics
correspondencias:
- CS2023 DM-Analytics
relacionados:
- cs-ai-ml
- cs-ai-sep
- cs-git-visualization
- cs-sec-foundations
- cs-sec-governance
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Data Analytics
---

# Analítica de datos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Analytics "Data Analytics" · **Título original:** Data Analytics

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe several data exploration approaches, including visualization, to understanding unfamiliar datasets. ^o01
2. Apply several data exploration approaches to understanding unfamiliar datasets. ^o02
3. Describe basic machine learning/data mining algorithms and when they are appropriate for use. ^o03
4. Apply several machine learning/data mining algorithms. ^o04
5. Describe legal and ethical considerations in acquiring, using, and modifying datasets. ^o05
6. Describe issues of fairness and bias in data collection and usage. ^o06

## Temas

- Exploratory data techniques (motivation, representation, descriptive statistics, visualizations) · *KA Core* ^t01
- Data science lifecycle: business understanding, data understanding, data preparation, modeling, evaluation, deployment, and user acceptance · *KA Core* ^t02
- Data mining and machine learning algorithms: e.g., classification, clustering, association, regression · *KA Core* ^t03
- Data acquisition and governance · *KA Core* ^t04
- Data security and privacy considerations · *KA Core* ^t05
- Data fairness and bias · *KA Core* ^t06
- Data visualization techniques and their use in data analytics · *KA Core* ^t07
- Entity Resolution · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-ML - Aprendizaje automático]]
- [[AI-SEP - Aplicaciones e impacto social]]
- [[GIT-Visualization - Visualización]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEC-Governance - Gobernanza de la seguridad]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-Security - Seguridad y privacidad de datos]] · [[DM-Distributed - Bases de datos distribuidas y nube]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo representar una parte sin depender del tamaño del corte?

Reconstruye una media global a partir de sumas y recuentos. ¿Qué error cometes si promedias grupos desiguales?

**Si te atascas** · [[Atlas por capas#Fracción|Fracción]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-analytics --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Analytics.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una tienda vende 1 artículo a 100 y otra 9 a 10. ¿Qué precio medio por artículo se obtuvo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Los ingresos suman 190 para 10 artículos. El promedio ponderado es 19, no 55.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-analytics --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Analítica de datos](https://es.wikipedia.org/wiki/Special:Search?search=Anal%C3%ADtica%20de%20datos) · Data Analytics · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Exploratory data techniques (motivation, representation, descriptive statistics, visualizations)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'fraccion', 'nombre': 'Fracción', 'alias': ['racional', 'fracciones', 'proporciones'], 'base': ['numero', 'division'], 'ayuda': ['entero'], 'debajo': ['division'], 'problema': '¿Cómo representar una parte sin depender del tamaño del corte?', 'mecanismo': 'El denominador positivo fija partes iguales de la unidad y el numerador cuántas tomas. Multiplicar ambos por el mismo entero positivo preserva la razón.', 'prueba': '¿Es un medio siempre mayor que un tercio en cantidad física?', 'contraste': 'Solo si comparas partes de la misma unidad o conoces sus tamaños.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fracci%C3%B3n'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Entity Resolution». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
