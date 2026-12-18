---
id: cs-nc-security
tipo: unidad
titulo: Seguridad de redes
orden: 6
procedencia: fuente
codigo: NC-Security
correspondencias:
- CS2023 NC-Security
relacionados:
- cs-sec-engineering
- cs-sec-foundations
- cs-sep-security
estado: sin-empezar
titulo_original: Network Security
---

# Seguridad de redes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Security "Network Security" · **Título original:** Network Security

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe some of the threat models of network security. ^o01
2. Describe specific network-based countermeasures. ^o02
3. Analyze various aspects of network security from a case study. ^o03

## Temas

- General intro about security (Threats, vulnerabilities, and countermeasures) · *KA Core* ^t01
- Network specific threats and attack types (e.g., denial of service, spoofing, sniffing and traffic redirection, attacker-in-the-middle, message integrity attacks, routing attacks, ransomware, and traffic analysis) (See · *KA Core* ^t02
- Countermeasures (: SEC-Foundations, SEC-Crypto, SEC-Engineering) · *KA Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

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

[[Seminarios por área]] · [[NC-SingleHop - Comunicación de un salto]] · [[NC-Mobility - Movilidad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo limitar el daño accidental?

Distingue confidencialidad, integridad y autenticidad para una comunicación legítima. ¿Cuál acredita una identidad verificada?

**Si te atascas** · [[Atlas por capas#Mínimo privilegio|Mínimo privilegio]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-security --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Security.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué se pierde al omitir la validación del certificado de un servidor?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Se pierde la garantía de identidad del extremo. El cifrado por sí solo no autentica al destinatario esperado.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-security --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Seguridad de redes](https://es.wikipedia.org/wiki/Special:Search?search=Seguridad%20de%20redes) · Network Security · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «General intro about security (Threats, vulnerabilities, and countermeasures)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'priv', 'nombre': 'Mínimo privilegio', 'alias': ['seguridad', 'permisos'], 'base': ['contrato'], 'ayuda': ['valor'], 'debajo': ['contrato'], 'problema': '¿Cómo limitar el daño accidental?', 'mecanismo': 'Asigna a cada función solo los recursos, acciones y duración que necesita.', 'prueba': '¿Un visor de informes necesita modificar originales?', 'contraste': 'Si solo consulta, el permiso de escritura excede su tarea.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Countermeasures (: SEC-Foundations, SEC-Crypto, SEC-Engineering)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
