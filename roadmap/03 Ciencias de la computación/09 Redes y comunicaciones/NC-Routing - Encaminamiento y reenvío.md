---
id: cs-nc-routing
tipo: unidad
titulo: Encaminamiento y reenvío
orden: 4
procedencia: fuente
codigo: NC-Routing
correspondencias:
- CS2023 NC-Routing
relacionados: []
estado: sin-empezar
titulo_original: Routing and Forwarding
---

# Encaminamiento y reenvío

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Routing "Routing and Forwarding" · **Título original:** Routing and Forwarding

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe various routing paradigms and hierarchies. ^o01
2. Describe how packets are forwarded in an IP network. ^o02
3. Describe how the Internet tackles scalability challenges. . ^o03

## Temas

- Routing paradigms and hierarchy (e.g., intra/inter domain, centralized and decentralized, source routing, virtual circuits, QoS) · *KA Core* ^t01
- Forwarding methods (e.g., forwarding tables and matching algorithms) · *KA Core* ^t02
- IP and Scalability issues (e.g., NAT, CIDR, BGP, different versions of IP) · *KA Core* ^t03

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

[[Seminarios por área]] · [[NC-Reliability - Soporte de fiabilidad]] · [[NC-SingleHop - Comunicación de un salto]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo mover información entre nodos?

Separa construir una tabla de rutas de consultarla por paquete. Cambia el coste de un enlace y actualiza las decisiones.

**Si te atascas** · [[Atlas por capas#Red de computadores|Red de computadores]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-routing --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Routing.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Hay caminos A–B–D de coste 2+3 y A–C–D de coste 1+5. ¿Qué siguiente salto minimiza coste?

> [!tip]- Contrasta tu respuesta después de intentarlo
> B, porque el total es 5 frente a 6. Elegir solo el primer tramo más barato falla.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-routing --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Encaminamiento y reenvío](https://es.wikipedia.org/wiki/Special:Search?search=Encaminamiento%20y%20reenv%C3%ADo) · Routing and Forwarding · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Routing paradigms and hierarchy (e.g., intra/inter domain, centralized and decentralized, source routing, virtual circuits, QoS)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «IP and Scalability issues (e.g., NAT, CIDR, BGP, different versions of IP)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
