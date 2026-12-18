---
id: cs-nc-singlehop
tipo: unidad
titulo: Comunicación de un salto
orden: 5
procedencia: fuente
codigo: NC-SingleHop
correspondencias:
- CS2023 NC-SingleHop
relacionados: []
estado: sin-empezar
titulo_original: Single Hop Communication
---

# Comunicación de un salto

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-SingleHop "Single Hop Communication" · **Título original:** Single Hop Communication

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe some basic aspects of modulation, bandwidth, and communication media. ^o01
2. Describe in detail a MAC protocol. ^o02
3. Demonstrate understanding of encoding and framing solution tradeoffs. ^o03
4. Describe details of the implementation of Ethernet. ^o04
5. Describe how switching works. ^o05
6. Describe one kind of a LAN topology. ^o06

## Temas

- Introduction to modulation, bandwidth, and communication media · *KA Core* ^t01
- Encoding and Framing · *KA Core* ^t02
- Medium Access Control (MAC) (e.g., random access and scheduled access) · *KA Core* ^t03
- Ethernet and WiFi · *KA Core* ^t04
- Switching (e.g., spanning trees, VLANS). · *KA Core* ^t05
- Local Area Network Topologies (e.g., data center, campus networks). · *KA Core* ^t06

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

[[Seminarios por área]] · [[NC-Routing - Encaminamiento y reenvío]] · [[NC-Security - Seguridad de redes]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo describir una perturbación que cambia en espacio y tiempo?

Distingue un error de transmisión de una colisión en el medio. ¿Qué observación local permitiría diferenciarlos?

**Si te atascas** · [[Atlas por capas#Onda|Onda]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-singlehop --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-SingleHop.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué sucede si dos estaciones transmiten a la vez por un medio compartido sin coordinación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las señales pueden interferir y obligar a retransmitir. Un reparto temporal evita esa coincidencia.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-singlehop --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Comunicación de un salto](https://es.wikipedia.org/wiki/Special:Search?search=Comunicaci%C3%B3n%20de%20un%20salto) · Single Hop Communication · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Introduction to modulation, bandwidth, and communication media» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'onda', 'nombre': 'Onda', 'alias': ['frecuencia', 'señal', 'ondas'], 'base': ['funcion', 'medida'], 'ayuda': [], 'debajo': ['funcion', 'medida'], 'problema': '¿Cómo describir una perturbación que cambia en espacio y tiempo?', 'mecanismo': 'Para una onda periódica viajera, un periodo desplaza el patrón una longitud de onda.', 'prueba': 'Si avanza a 10 m/s con frecuencia 2 Hz, ¿qué longitud tiene?', 'contraste': '5 m porque tarda medio segundo por ciclo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Onda'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Local Area Network Topologies (e.g., data center, campus networks).». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
