---
id: cs-nc-applications
tipo: unidad
titulo: Aplicaciones en red
orden: 2
procedencia: fuente
codigo: NC-Applications
correspondencias:
- CS2023 NC-Applications
relacionados:
- cs-pdc-communication
- cs-pdc-coordination
- cs-pdc-programs
- cs-sep-context
- cs-sep-sustainability
estado: sin-empezar
titulo_original: Networked Applications
---

# Aplicaciones en red

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Applications "Networked Applications" · **Título original:** Networked Applications

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Define the principles of naming, addressing, resource location. ^o01
2. Analyze the needs of specific networked application demands. ^o02
3. Describe the details of one application layer protocol. ^o03
4. Implement a simple client-server socket-based application. ^o04

## Temas

- Naming and address schemes (e.g., DNS, and Uniform Resource Identifiers) · *CS Core* ^t01
- Distributed application paradigms (e.g., client/server, peer-to-peer, cloud, edge, and fog) · *CS Core* ^t02
- Diversity of networked application demands (e.g., latency, bandwidth, and loss tolerance) · *CS Core* ^t03
- Coverage of application-layer protocols (e.g., HTTP) · *CS Core* ^t04
- Interactions with TCP, UDP, and Socket APIs · *CS Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Communication - Comunicación]]
- [[PDC-Coordination - Coordinación]]
- [[PDC-Programs - Programas paralelos y distribuidos]]
- [[SEP-Context - Contexto social]]
- [[SEP-Sustainability - Sostenibilidad]]

## Fuentes para investigar

- [[cerf-kahn-1974|A Protocol for Packet Network Intercommunication]] · acceso: restringido
- [[kurose-ross8|Computer Networking (RENTAL EDITION)]] · acceso: restringido
- [[peterson-davie|Computer Networks: A Systems Approach (6th Edition) - Computer Networks: A Systems Approach Version 6.2-dev documentation]] · acceso: abierto
- [[rfc8446|Internet Engineering Task Force (IETF) E. Rescorla Request for Comments: 8446 Mozilla Obsoletes: 5077 , 5246 , 6961 Augu]] · acceso: abierto
- [[rfc9000|RFC 9000: QUIC: A UDP-Based Multiplexed and Secure Transport]] · acceso: abierto
- [[rfc9293|RFC 9293: Transmission Control Protocol (TCP)]] · acceso: abierto
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[NC-Fundamentals - Fundamentos de redes]] · [[NC-Reliability - Soporte de fiabilidad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo acordar el significado de solicitudes y respuestas?

Dibuja método, ruta, estado y cuerpo. ¿Qué parte de una solicitud se conservaría al cambiar el transporte?

**Si te atascas** · [[Atlas por capas#HTTP|HTTP]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-applications --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Applications.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué pregunta responde DNS y cuál responde HTTP al abrir una página?

> [!tip]- Contrasta tu respuesta después de intentarlo
> DNS puede localizar la dirección asociada al nombre. HTTP expresa la solicitud del recurso y devuelve una respuesta.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-applications --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Aplicaciones en red](https://es.wikipedia.org/wiki/Special:Search?search=Aplicaciones%20en%20red) · Networked Applications · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Naming and address schemes (e.g., DNS, and Uniform Resource Identifiers)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'http', 'nombre': 'HTTP', 'alias': ['servidor HTTP', 'web', 'CRUD'], 'base': ['estado'], 'ayuda': ['red'], 'debajo': ['tcp', 'socket'], 'problema': '¿Cómo acordar el significado de solicitudes y respuestas?', 'mecanismo': 'Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP.', 'prueba': '¿Un código 404 prueba que falló la conexión TCP?', 'contraste': 'Es una respuesta HTTP recibida, incluso si procede de un intermediario.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=HTTP'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Interactions with TCP, UDP, and Socket APIs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
