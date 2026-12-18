---
id: cs-sec-foundations
tipo: unidad
titulo: Seguridad fundamental
orden: 1
procedencia: fuente
codigo: SEC-Foundations
correspondencias:
- CS2023 SEC-Foundations
relacionados:
- cs-ai-introduction
- cs-ai-ml
- cs-ai-sep
- cs-ar-assembly
- cs-ar-representation
- cs-hci-design
- cs-hci-sep
- cs-os-principles
- cs-os-protection
- cs-os-purpose
- cs-sdf-practices
- cs-sep-security
- cs-spd-common
- cs-spd-embedded
estado: sin-empezar
titulo_original: Foundational Security
---

# Seguridad fundamental

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Foundations "Foundational Security" · **Título original:** Foundational Security

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Evaluate a system for possible attacks that can be launched by an adversary. ^o01
2. Design and develop approaches to protect a system from a set of identified threats. ^o02
3. Describe how harm to user privacy can be avoided. ^o03
4. Develop a system that incorporates various principles of security and privacy. ^o04
5. Compare the different access control models in terms of functionality and performance. ^o05
6. Show how an adversary could use machine learning algorithms to reduce the security of a system. ^o06
7. Show how a developer could improve the security of a system using machine learning algorithms. ^o07
8. Describe hardware (especially CPU) vulnerabilities that can impact software. ^o08

## Temas

- Developing a security mindset incorporating crosscutting concepts: confidentiality, integrity, availability, risk assessment, systems thinking, adversarial thinking, human-centered · *CS Core* ^t01
- Basic concepts of authentication and authorization/access control · *CS Core* ^t02
- Vulnerabilities, threats, attack surfaces, and attack vectors · *CS Core* ^t03
- Denial of Service (DoS) and Distributed Denial of Service (DDoS) · *CS Core* ^t04
- Principles and practices of protection, e.g., least privilege, open design, fail-safe defaults, defense in depth, and zero trust; and how they can be implemented (See also: OS-Principles, OS-Protection · *CS Core* ^t05
- Optimization considerations between security, privacy, performance, and other design goals · *CS Core* ^t06
- Impact of AI on security and privacy: using AI to bolster defenses as well as address increased adversarial capabilities due to AI · *CS Core* ^t07
- Access control models (e.g., discretionary, mandatory, role-based, and attribute-based) · *KA Core* ^t08
- Security controls · *KA Core* ^t09
- Concepts of trust and trustworthiness · *KA Core* ^t10
- Applications of a security mindset: web, cloud, and mobile devices · *KA Core* ^t11
- Protecting embedded and cyber-physical systems · *KA Core* ^t12
- Principles of usable security and human-centered computing · *KA Core* ^t13
- Security and trust in AI/machine learning systems, e.g., fit for purpose, ethical operating boundaries, authoritative knowledge sources, verified training data · *KA Core* ^t14
- Security risks in building and operating AI/machine learning systems (e.g., algorithm bias, knowledge corpus bias, training corpus bias, copyright violation) (See · *KA Core* ^t15
- Hardware considerations in security, e.g., principles of secure hardware, secure processor architectures, cryptographic acceleration, compartmentalization, software-hardware interaction · *KA Core* ^t16

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Introduction - Cuestiones fundamentales]]
- [[AI-ML - Aprendizaje automático]]
- [[AI-SEP - Aplicaciones e impacto social]]
- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[AR-Representation - Representación de datos a nivel de máquina]]
- [[HCI-Design - Diseño de sistemas interactivos]]
- [[HCI-SEP - Sociedad, ética y profesión en HCI]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[OS-Protection - Protección y seguridad]]
- [[OS-Purpose - Papel y propósito de los sistemas operativos]]
- [[SDF-Practices - Prácticas de desarrollo de software]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]
- [[SPD-Common - Aspectos comunes de las plataformas]]
- [[SPD-Embedded - Plataformas embebidas]]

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

[[Seminarios por área]] · [[SEC-Coding - Programación segura]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Cómo limitar el daño accidental?

Diferencia persona, credencial y permiso. ¿Cuál puede caducar sin cambiar las otras dos entidades?

**Si te atascas** · [[Atlas por capas#Mínimo privilegio|Mínimo privilegio]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-foundations --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-Foundations.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una copia de seguridad recupera datos tras un corte. ¿Qué propiedad protege principalmente?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Disponibilidad. Para proteger confidencialidad e integridad hacen falta controles adicionales.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-foundations --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Seguridad fundamental](https://es.wikipedia.org/wiki/Special:Search?search=Seguridad%20fundamental) · Foundational Security · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Developing a security mindset incorporating crosscutting concepts: confidentiality, integrity, availability, risk assessment, systems thinking, adversarial thinking, human-centered» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'priv', 'nombre': 'Mínimo privilegio', 'alias': ['seguridad', 'permisos'], 'base': ['contrato'], 'ayuda': ['valor'], 'debajo': ['contrato'], 'problema': '¿Cómo limitar el daño accidental?', 'mecanismo': 'Asigna a cada función solo los recursos, acciones y duración que necesita.', 'prueba': '¿Un visor de informes necesita modificar originales?', 'contraste': 'Si solo consulta, el permiso de escritura excede su tarea.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Hardware considerations in security, e.g., principles of secure hardware, secure processor architectures, cryptographic acceleration, compartmentalization, software-hardware interaction». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
