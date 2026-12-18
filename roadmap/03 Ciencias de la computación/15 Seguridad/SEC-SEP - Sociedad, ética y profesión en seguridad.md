---
id: cs-sec-sep
tipo: unidad
titulo: Sociedad, ética y profesión en seguridad
orden: 7
procedencia: fuente
codigo: SEC-SEP
correspondencias:
- CS2023 SEC-SEP
relacionados:
- cs-ai-introduction
- cs-ai-ml
- cs-sep-context
- cs-sep-privacy
- cs-sep-security
- cs-sf-design
- cs-sf-security
estado: sin-empezar
titulo_original: Society, Ethics, and the Profession
---

# Sociedad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-SEP "Society, Ethics, and the Profession" · **Título original:** Society, Ethics, and the Profession

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Calculate the impact of a breakdown in security of a given system. ^o01
2. Construct a system that conforms to security laws. ^o02
3. Apply a set of privacy regulations to design a system that protects privacy. ^o03
4. Evaluate the legal ramifications of a system not corresponding to applicable laws and regulations. ^o04
5. Construct a system that is designed to avoid harm to user privacy. ^o05

## Temas

- Principles and practices of privacy · *CS Core* ^t01
- Societal impacts on breakdowns in security and privacy · *CS Core* ^t02
- Applicability of laws and regulations on security and privacy · *CS Core* ^t03
- Professional ethical considerations when designing secure systems and maintaining privacy; ethical hacking · *CS Core* ^t04
- Security by design · *CS Core* ^t05
- Privacy by design and privacy engineering · *CS Core* ^t06
- Security and privacy implications of malicious AI/machine learning actors, e.g., identifying deep fakes · *CS Core* ^t07
- Societal impacts of Internet of Things (IoT) devices and other emerging technologies on security and privacy · *CS Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Introduction - Cuestiones fundamentales]]
- [[AI-ML - Aprendizaje automático]]
- [[SEP-Context - Contexto social]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]
- [[SF-Design - Diseño de sistemas]]
- [[SF-Security - Seguridad del sistema]]

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
- [[boneh-shoup|A Graduate Course in Applied Cryptography]] · acceso: abierto
- [[csec2017|Cybersecurity Curricula 2017: Curriculum Guidelines for Post-Secondary Degree Programs in Cybersecurity]] · acceso: abierto
- [[diffie-hellman-1976|New directions in cryptography]] · acceso: restringido
- [[fips203|Module-lattice-based key-encapsulation mechanism standard]] · acceso: abierto
- [[rfc8446|Internet Engineering Task Force (IETF) E. Rescorla Request for Comments: 8446 Mozilla Obsoletes: 5077 , 5246 , 6961 Augu]] · acceso: abierto
- [[sp800-207|Zero Trust Architecture]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEC-Governance - Gobernanza de la seguridad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Delimita consentimiento y alcance de una revisión técnica. ¿Cuándo conviene detenerse y consultar al responsable?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-sep --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-SEP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué deberías hacer si una revisión autorizada descubre datos personales que no necesitas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Detén la exposición, evita copiarlos y sigue el canal interno de notificación y minimización.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-sep --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sociedad, ética y profesión en seguridad](https://es.wikipedia.org/wiki/Special:Search?search=Sociedad%2C%20%C3%A9tica%20y%20profesi%C3%B3n%20en%20seguridad) · Society, Ethics, and the Profession · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principles and practices of privacy» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Societal impacts of Internet of Things (IoT) devices and other emerging technologies on security and privacy». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
