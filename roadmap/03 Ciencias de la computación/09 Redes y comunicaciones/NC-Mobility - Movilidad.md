---
id: cs-nc-mobility
tipo: unidad
titulo: Movilidad
orden: 7
procedencia: fuente
codigo: NC-Mobility
correspondencias:
- CS2023 NC-Mobility
relacionados: []
estado: sin-empezar
titulo_original: Mobility
---

# Movilidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Mobility "Mobility" · **Título original:** Mobility

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe some aspects of cellular communication such as registration ^o01
2. Describe how 802.11 supports mobile users ^o02
3. Describe practical uses of device-to-device communication, as well as multihop ^o03
4. Describe one type of mobile network such as ad hoc ^o04

## Temas

- Principles of cellular communication (e.g., 4G, 5G) · *KA Core* ^t01
- Principles of Wireless LANs (mainly 802.11) · *KA Core* ^t02
- Device to device communication (e.g., IoT communication) · *KA Core* ^t03
- Multi-hop wireless networks (e.g., ad hoc networks, opportunistic, delay tolerant) · *KA Core* ^t04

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

[[Seminarios por área]] · [[NC-Security - Seguridad de redes]] · [[NC-Emerging - Temas emergentes en redes]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo mover información entre nodos?

Mueve un dispositivo entre dos redes. Separa identidad, ubicación y continuidad de una conexión.

**Si te atascas** · [[Atlas por capas#Red de computadores|Red de computadores]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-mobility --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Mobility.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué cambiar de punto de acceso no siempre cambia la dirección IP?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El nuevo enlace puede seguir dentro de la misma subred. El cambio físico y el cambio de red IP son distintos.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-mobility --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Movilidad](https://es.wikipedia.org/wiki/Special:Search?search=Movilidad) · Mobility · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principles of cellular communication (e.g., 4G, 5G)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Multi-hop wireless networks (e.g., ad hoc networks, opportunistic, delay tolerant)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
