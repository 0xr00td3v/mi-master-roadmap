---
id: cs-sep-history
tipo: unidad
titulo: Historia de la computación (CS2023)
orden: 1
procedencia: fuente
codigo: SEP-History
correspondencias:
- CS2023 SEP-History
relacionados: []
estado: sin-empezar
titulo_original: Computing History
---

# Historia de la computación (CS2023)

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Historia de la computación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-History "Computing History" · **Título original:** Computing History

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand the relevance and impact of computing history on recent events, present context, and possible future outcomes, from more than one cultural perspective. ^o01
2. Discuss how perspectives held today have been shaped by history, and that alternative perspectives exist (e.g., fears of AI replacing human workers vs AI augmenting human work, various views on Moore s Law). ^o02
3. Identify formative and consequential trends in the history of the computing field. ^o03
4. Identify the contributions of pioneering individuals or organizations (research labs, computer companies, government offices) in the computing field. ^o04
5. Discuss the historical context for important moments in history of computing, such as the move from vacuum tubes to transistors (TRADIC), early seminal operating systems (e.g., OS 360), Xerox PARC and the first Apple computer with a GUI, the creation of specific programming language ^o05
6. Compare daily life before and after the advent of milestone developments (e.g., personal computers or the internet). ^o06

## Temas

- The history of computing: hardware, software, and human/organizational. · *CS Core* ^t01
- The role of history in the present including within different social contexts, and the relevance of this history on the future. · *CS Core* ^t02
- Age I (Pre-digital): Ancient analog computing (Stonehenge, Antikythera mechanism, Salisbury Cathedral clock, etc.), human-calculated number tables, Euclid, Lovelace, Babbage, G del, Church · *KA Core* ^t03
- Age II (Early modern computing): ENIAC, UNIVAC, Bombes (Bletchley Park and codebreakers), computer companies (e.g., IBM), mainframes, etc. · *KA Core* ^t04
- Age III (PC era): PCs, modern computer hardware and software, Moore s Law · *KA Core* ^t05
- Age IV (Internet): Networking, internet architecture, browsers and their evolution, standards, born-on-the-internet companies, and services (e.g., Google, Amazon, Microsoft, etc.), distributed computing · *KA Core* ^t06
- Age V (Mobile & Cloud): Mobile computing and smartphones, cloud computing and models thereof (e.g., SaaS), remote servers, security and privacy, social media · *KA Core* ^t07
- Age VI (AI): Decision making systems, recommender systems, generative AI and other machine learning driven tools and technologies · *KA Core* ^t08

## Fuentes para investigar

- [[chm-timeline|Welcome – Timeline of Computer History – Computer History Museum]] · acceso: abierto
- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[ewd-archive|E.W.Dijkstra Archive: Home page]] · acceso: abierto
- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[shannon-1948|A Mathematical Theory of Communication]] · acceso: restringido
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
- [[turing-1936|On Computable Numbers, with an Application to the Entscheidungsproblem]] · acceso: restringido
- [[vaswani-2017|Attention Is All You Need]] · acceso: abierto
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HIS-01 - Fundamentos teóricos (1936-1950)]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué distingue proponer una idea, construirla, difundirla y convertirla en una práctica común? [[chm-timeline|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir lo que se dijo entonces de una lectura posterior?

Elige una invención y distingue idea, demostración, producción y adopción. Localiza qué fecha respalda cada fuente.

**Si te atascas** · [[Atlas por capas#Fuente primaria|Fuente primaria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-history --niveles 1`.

**Para estudiar un tema concreto** · Localiza una fuente de época y una retrospectiva. Distingue concebir, construir y difundir. ¿Qué fecha o prioridad quedaría en duda si retiraras una fuente? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-History.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué conviene comparar una máquina histórica con las restricciones de su época?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El coste, la memoria y las necesidades disponibles condicionaban el diseño. Evita atribuirle objetivos posteriores sin evidencia.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-history --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Historia de la computación (CS2023)](https://es.wikipedia.org/wiki/Special:Search?search=Historia%20de%20la%20computaci%C3%B3n%20%28CS2023%29) · Computing History · [[Def · Fuente primaria|Fuente primaria]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «The history of computing: hardware, software, and human/organizational.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Fuente primaria
> {'id': 'historica', 'nombre': 'Fuente primaria', 'alias': ['historia', 'fuentes primarias'], 'base': ['evidencia'], 'ayuda': [], 'debajo': ['evidencia'], 'problema': '¿Cómo distinguir lo que se dijo entonces de una lectura posterior?', 'mecanismo': 'Identifica fecha, autoría, destinatario y contexto. Una fuente es primaria respecto a una pregunta concreta.', 'prueba': '¿Una patente demuestra adopción comercial?', 'contraste': 'Documenta una reivindicación registrada. La adopción requiere otra evidencia.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fuente%20primaria'}
>
> El artículo de UNIX de 1974 describe decisiones de su época. No documenta por sí solo el Linux actual.
>
> **Prueba** · Contrasta una llamada histórica con la documentación actual y fecha ambas fuentes.
>
> **Lectura de contraste** · Ritchie y Thompson, The UNIX Time-Sharing System, 1974. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Age VI (AI): Decision making systems, recommender systems, generative AI and other machine learning driven tools and technologies». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GL](https://arxiv.org/list/cs.GL/recent) · [history of computing](https://arxiv.org/search/?query=history+of+computing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
