---
id: cs-dm-security
tipo: unidad
titulo: Seguridad y privacidad de datos
orden: 9
procedencia: fuente
codigo: DM-Security
correspondencias:
- CS2023 DM-Security
relacionados:
- cs-sec-coding
- cs-sec-crypto
- cs-sec-forensics
- cs-sec-foundations
- cs-sec-governance
- cs-sec-sep
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Data Security and Privacy
---

# Seguridad y privacidad de datos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gestión de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área DM (Data Management), unidad DM-Security "Data Security and Privacy" · **Título original:** Data Security and Privacy

## Temas

- Differences between data security and data privacy · *CS Core* ^t01
- Protecting data and database systems from attacks, including injection attacks such as SQL injection · *CS Core* ^t02
- Personally identifying information (PII) and its protection · *CS Core* ^t03
- Ethical considerations in ensuring the security and privacy of data · *CS Core* ^t04
- Need for, and different approaches to securing data at rest, in transit, and during processing · *KA Core* ^t05
- Database auditing and its role in digital forensics · *KA Core* ^t06
- Data inferencing and preventing attacks · *KA Core* ^t07
- Laws and regulations governing data security and data privacy · *KA Core* ^t08
- Typical risk factors and prevention measures for ensuring data integrity · *Non-core* ^t09
- Ransomware and prevention of data loss and destruction Illustrative · *Non-core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Coding - Programación segura]]
- [[SEC-Crypto - Criptografía]]
- [[SEC-Forensics - Informática forense]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEC-Governance - Gobernanza de la seguridad]]
- [[SEC-SEP - Sociedad, ética y profesión en seguridad]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[silberschatz-db7|Database System Concepts]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DM-NoSQL - Sistemas NoSQL]] · [[DM-Analytics - Analítica de datos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué problemas de mantenimiento surgen si cada consulta tiene que conocer el recorrido físico hasta sus datos? [[codd-1970|Lectura de contexto]]

**Idea de base** · ¿Cómo limitar el daño accidental?

Separa los campos necesarios para contar préstamos de los que identifican personas. ¿Qué puede omitirse en el informe?

**Si te atascas** · [[Atlas por capas#Mínimo privilegio|Mínimo privilegio]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-dm-security --niveles 1`.

**Para estudiar un tema concreto** · Crea tres registros, uno repetido o con un dato ausente. Define identidad y regla de consulta. Cambia el orden físico y verifica qué resultado debe permanecer igual. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DM-Security.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué retirar el nombre de una tabla de personas puede ser insuficiente para anonimizarla?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Combinaciones raras de edad, localidad y fecha aún pueden identificar a alguien. Evalúa la necesidad de cada atributo.

Practica en la terminal con `python3 estudio.py examen --tema cs-dm-security --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Seguridad y privacidad de datos](https://es.wikipedia.org/wiki/Special:Search?search=Seguridad%20y%20privacidad%20de%20datos) · Data Security and Privacy · [[Def · Índice|Índice]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Differences between data security and data privacy» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Índice
> {'id': 'priv', 'nombre': 'Mínimo privilegio', 'alias': ['seguridad', 'permisos'], 'base': ['contrato'], 'ayuda': ['valor'], 'debajo': ['contrato'], 'problema': '¿Cómo limitar el daño accidental?', 'mecanismo': 'Asigna a cada función solo los recursos, acciones y duración que necesita.', 'prueba': '¿Un visor de informes necesita modificar originales?', 'contraste': 'Si solo consulta, el permiso de escritura excede su tarea.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio'}
>
> Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Lectura de contraste** · SQLite Query Planner §1.3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Ransomware and prevention of data loss and destruction Illustrative». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DB](https://arxiv.org/list/cs.DB/recent) · [query optimization](https://arxiv.org/search/?query=query+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
