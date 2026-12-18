---
id: cs-spd-web
tipo: unidad
titulo: Plataformas web
orden: 2
procedencia: fuente
codigo: SPD-Web
correspondencias:
- CS2023 SPD-Web
relacionados:
- cs-dm-core
- cs-dm-nosql
- cs-dm-relational
- cs-hci-accessibility
- cs-sep-security
estado: sin-empezar
titulo_original: Web Platforms
---

# Plataformas web

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Plataformas especializadas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Web "Web Platforms" · **Título original:** Web Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Design and implement a web-based application using a microservice architecture design. ^o01
2. Describe the constraints, such as hosting, services, and scalability, related to web platforms. ^o02
3. Compare and contrast web programming with general-purpose programming. ^o03
4. Describe the differences between Software-as-a-Service (SaaS) and traditional software products. ^o04
5. Discuss how web standards impact software development. ^o05
6. Evaluate an existing web application against current web standards. ^o06

## Temas

- Web programming languages (e.g., HTML5, JavaScript, PHP, CSS) · *KA Core* ^t01
- Web platforms, frameworks, or meta-frameworks · *KA Core* ^t02
- Software as a Service (SaaS) · *KA Core* ^t03
- Web standards such as document object model, accessibility · *KA Core* ^t04
- Security and Privacy Considerations · *KA Core* ^t05
- Analyzing requirements for web applications · *Non-core* ^t06
- Computing services · *Non-core* ^t07
- Data management · *Non-core* ^t08
- Architecture · *Non-core* ^t09
- Storage solutions · *Non-core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[DM-Core - Conceptos básicos de sistemas de bases de datos]]
- [[DM-NoSQL - Sistemas NoSQL]]
- [[DM-Relational - Bases de datos relacionales]]
- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[mdn|MDN Web Docs]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Common - Aspectos comunes de las plataformas]] · [[SPD-Mobile - Plataformas móviles]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué puede prometer la misma interfaz cuando cambian la pantalla, la batería, el procesador y los métodos de entrada? [[cs2023|Lectura de contexto]]

**Idea de base** · ¿Cómo acordar el significado de solicitudes y respuestas?

Descompón abrir una página en resolución, transporte, solicitud y representación. ¿Qué cambia si el navegador reutiliza una respuesta?

**Si te atascas** · [[Atlas por capas#HTTP|HTTP]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-web --niveles 1`.

**Para estudiar un tema concreto** · Fija dos plataformas con restricciones distintas. Conserva una tarea y compara recursos, interfaces y supuestos. ¿Qué comportamiento exige una adaptación? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Web.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué separa la estructura, la presentación y el comportamiento en una página sencilla?

> [!tip]- Contrasta tu respuesta después de intentarlo
> HTML proporciona estructura, CSS presentación y JavaScript puede añadir interacción. Comprueba el contenido sin scripts.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-web --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas web](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20web) · Web Platforms · [[Def · Presupuesto de cuadro|Presupuesto de cuadro]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Web programming languages (e.g., HTML5, JavaScript, PHP, CSS)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Presupuesto de cuadro
> {'id': 'http', 'nombre': 'HTTP', 'alias': ['servidor HTTP', 'web', 'CRUD'], 'base': ['estado'], 'ayuda': ['red'], 'debajo': ['tcp', 'socket'], 'problema': '¿Cómo acordar el significado de solicitudes y respuestas?', 'mecanismo': 'Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP.', 'prueba': '¿Un código 404 prueba que falló la conexión TCP?', 'contraste': 'Es una respuesta HTTP recibida, incluso si procede de un intermediario.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=HTTP'}
>
> A 60 Hz hay unos 16,67 ms por cuadro. Trabajo secuencial de 19 ms excede el presupuesto.
>
> **Prueba** · Dibuja cinco cuadros y señala dónde reducirías latencia.
>
> **Lectura de contraste** · MDN, Animation performance and frame rate. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Storage solutions». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [hardware accelerators](https://arxiv.org/search/?query=hardware+accelerators&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
