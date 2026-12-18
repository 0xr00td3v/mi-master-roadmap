---
id: cs-nc-reliability
tipo: unidad
titulo: Soporte de fiabilidad
orden: 3
procedencia: fuente
codigo: NC-Reliability
correspondencias:
- CS2023 NC-Reliability
relacionados:
- cs-sf-reliability
estado: sin-empezar
titulo_original: Reliability Support
---

# Soporte de fiabilidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Reliability "Reliability Support" · **Título original:** Reliability Support

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the operation of reliable delivery protocols. ^o01
2. List the factors that affect the performance of reliable delivery protocols. ^o02
3. Describe some TCP reliability design issues. ^o03
4. Design and implement a simple reliable protocol. ^o04

## Temas

- Unreliable delivery (e.g., UDP) · *KA Core* ^t01
- Principles of reliability (e.g., delivery without loss, duplication, or out of order) · *KA Core* ^t02
- Error control (e.g., retransmission, error correction) · *KA Core* ^t03
- Flow control (e.g., stop and wait, window based) · *KA Core* ^t04
- Congestion control (e.g., implicit and explicit congestion notification) · *KA Core* ^t05
- TCP and performance issues (e.g., Tahoe, Reno, Vegas, Cubic) · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SF-Reliability - Fiabilidad del sistema]]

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

[[Seminarios por área]] · [[NC-Applications - Aplicaciones en red]] · [[NC-Routing - Encaminamiento y reenvío]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo entregar un flujo ordenado pese a pérdidas?

Desordena cuatro segmentos en papel. ¿Qué información permite reordenar y cómo distinguirías un duplicado?

**Si te atascas** · [[Atlas por capas#TCP|TCP]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-reliability --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Reliability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Si se pierde el acuse de un mensaje entregado, ¿por qué puede llegar un duplicado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El emisor puede retransmitir al vencer el plazo. La identidad del mensaje permite reconocer la repetición.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-reliability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Soporte de fiabilidad](https://es.wikipedia.org/wiki/Special:Search?search=Soporte%20de%20fiabilidad) · Reliability Support · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Unreliable delivery (e.g., UDP)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'tcp', 'nombre': 'TCP', 'alias': ['protocolo TCP'], 'base': ['red'], 'ayuda': ['estado'], 'debajo': ['red'], 'problema': '¿Cómo entregar un flujo ordenado pese a pérdidas?', 'mecanismo': 'Usa números de secuencia, confirmaciones y retransmisiones, entre otros mecanismos. Puede informar un fallo si se pierde la conexión.', 'prueba': '¿Cada envío coincide con una lectura?', 'contraste': 'El receptor puede leer fragmentos o varios envíos juntos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=TCP'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «TCP and performance issues (e.g., Tahoe, Reno, Vegas, Cubic)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
