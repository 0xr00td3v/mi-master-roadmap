---
id: cs-nc-emerging
tipo: unidad
titulo: Temas emergentes en redes
orden: 8
procedencia: fuente
codigo: NC-Emerging
correspondencias:
- CS2023 NC-Emerging
relacionados: []
estado: sin-empezar
titulo_original: Emerging Topics
---

# Temas emergentes en redes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Redes y comunicaciones]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área NC (Networking and Communication), unidad NC-Emerging "Emerging Topics" · **Título original:** Emerging Topics

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the value of advances in middleboxes in networks. ^o01
2. Describe the importance of Software Defined Networks. ^o02
3. Describe some of the added value achieved by using Quantum Networking. ^o03

## Temas

- Middleboxes (e.g., advances in usage of AI, intent-based networking, filtering, deep packet inspection, load balancing, NAT, CDN) · *KA Core* ^t01
- Network Virtualization (e.g., SDN, Data Center Networks) · *KA Core* ^t02
- Quantum Networking (e.g., Intro to the domain, teleportation, security, Quantum Internet) · *KA Core* ^t03
- Satellite, mmWave, Visible Light · *KA Core* ^t04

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

[[Seminarios por área]] · [[NC-Mobility - Movilidad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo comunicar dos redes cuyas reglas internas y medios de transporte no coinciden? [[cerf-kahn-1974|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Elige una mejora de red anunciada. Diseña una comparación a igual distancia y tráfico y explica qué resultado la refutaría.

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-nc-emerging --niveles 1`.

**Para estudiar un tema concreto** · Dibuja emisor y receptor con relojes separados. Traza una entrega, una demora y una pérdida. Distingue lo que sabe cada extremo de lo que observa un tercero. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "NC-Emerging.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué compararías al decidir entre computación en el borde y en la nube?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Mide latencia completa, tráfico, privacidad y coste con la misma tarea, incluyendo los tiempos de transferencia.

Practica en la terminal con `python3 estudio.py examen --tema cs-nc-emerging --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Temas emergentes en redes](https://es.wikipedia.org/wiki/Special:Search?search=Temas%20emergentes%20en%20redes) · Emerging Topics · [[Def · Latencia|Latencia]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Middleboxes (e.g., advances in usage of AI, intent-based networking, filtering, deep packet inspection, load balancing, NAT, CDN)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Latencia
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Lectura de contraste** · Kurose y Ross, Computer Networking §1.4. **Práctica relacionada** · [[08 · Procesos y shell]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Satellite, mmWave, Visible Light». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.NI](https://arxiv.org/list/cs.NI/recent) · [congestion control](https://arxiv.org/search/?query=congestion+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
