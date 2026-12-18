---
id: cs-nc-fundamentals
tipo: unidad
titulo: Fundamentos de redes
orden: 1
procedencia: fuente
codigo: NC-Fundamentals
correspondencias:
- CS2023 NC-Fundamentals
relacionados:
- cs-sep-context
- cs-sep-privacy
- cs-sf-foundations
estado: sin-empezar
titulo_original: Fundamentals
---

# Fundamentos de redes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Fundamentals "Fundamentals" · **Título original:** Fundamentals

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Articulate the organization of the internet. ^o01
2. List and define the appropriate network terminology. ^o02
3. Describe the layered structure of a typical networked architecture. ^o03
4. Identify the different types of complexity in a network (edges, core, etc.). ^o04

## Temas

- Importance of networking in contemporary computing, and associated challenges. · *CS Core* ^t01
- Organization of the internet (e.g., users, Internet Service Providers, autonomous systems, content providers, content delivery networks) · *CS Core* ^t02
- Switching techniques (e.g., circuit and packet) · *CS Core* ^t03
- Layers and their roles (application, transport, network, datalink, and physical) · *CS Core* ^t04
- Layering principles (e.g., encapsulation and hourglass model) · *CS Core* ^t05
- Network elements (e.g., routers, switches, hubs, access points, and hosts) · *CS Core* ^t06
- Basic queueing concepts (e.g., relationship with latency, congestion, service levels, etc.) · *CS Core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEP-Context - Contexto social]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SF-Foundations - Conceptos básicos de sistemas]]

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

[[Seminarios por área]] · [[NC-Applications - Aplicaciones en red]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo mover información entre nodos?

Separa un mensaje de sus representaciones en aplicación, transporte y enlace. ¿Qué cabecera deja de tener sentido tras cada salto?

**Si te atascas** · [[Atlas por capas#Red de computadores|Red de computadores]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-fundamentals --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Fundamentals.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuánto tarda en serializarse una trama de 1500 bytes a 100 Mbit/s sin otros costes?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Son 12000 bits divididos por 100 millones por segundo, 120 microsegundos.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-fundamentals --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de redes](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20redes) · Fundamentals · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Importance of networking in contemporary computing, and associated challenges.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'red', 'nombre': 'Red de computadores', 'alias': ['redes', 'internet', 'paquete'], 'base': ['estado'], 'ayuda': ['onda'], 'debajo': ['bit', 'onda'], 'problema': '¿Cómo mover información entre nodos?', 'mecanismo': 'Los protocolos definen representación y entrega en cada tramo. Distingue la ruta lógica del medio físico.', 'prueba': '¿Dos paquetes del mismo origen requieren la misma ruta?', 'contraste': 'La red puede cambiar de ruta durante el envío.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Red%20de%20computadores'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Basic queueing concepts (e.g., relationship with latency, congestion, service levels, etc.)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
