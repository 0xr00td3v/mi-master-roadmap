---
id: cs-sec-engineering
tipo: unidad
titulo: Análisis, diseño e ingeniería de seguridad
orden: 4
procedencia: fuente
codigo: SEC-Engineering
correspondencias:
- CS2023 SEC-Engineering
relacionados:
- cs-fpl-analysis
- cs-nc-security
- cs-os-protection
- cs-pdc-evaluation
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Security Analysis, Design, and Engineering
---

# Análisis

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Engineering "Security Analysis, Design, and Engineering" · **Título original:** Security Analysis, Design, and Engineering

## Temas

- Security engineering goals: building systems that remain dependable despite errors, accidents, or malicious adversaries (See also: SE-Construction, SE-Validation · *CS Core* ^t01
- Privacy engineering goals: building systems that design, implement, and deploy privacy features and controls · *CS Core* ^t02
- Problem analysis and situational analysis to address system security · *CS Core* ^t03
- Engineering tradeoff analysis based on time, cost, risk tolerance, risk acceptance, return on investment, and so on · *CS Core* ^t04
- Security design and engineering, including functional requirements, security subsystems, information protection, security testing, security assessment, and evaluation (See also: PDC-Evaluation · *KA Core* ^t05
- Security analysis, covering security requirements analysis; security controls analysis; threat analysis; and vulnerability analysis · *KA Core* ^t06
- Security attack domains and attack surfaces, e.g., communications and networking, hardware, physical, social engineering, software, and supply chain · *KA Core* ^t07
- Security attack modes, techniques, and tactics, e.g., authentication abuse; brute force; buffer manipulation; code injection; content insertion; denial of service; eavesdropping; function bypass; impersonation · *KA Core* ^t08
- Attestation of software products with respect to their specification and adaptiveness · *KA Core* ^t09
- Design and development of cyber-physical systems · *KA Core* ^t10
- Considerations for trustworthy computing, e.g., tamper resistant packaging, trusted boot, trusted kernel, hardware root of trust, software signing and verification · *KA Core* ^t11

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Analysis - Análisis de programas y analizadores]]
- [[NC-Security - Seguridad de redes]]
- [[OS-Protection - Protección y seguridad]]
- [[PDC-Evaluation - Evaluación]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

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

[[Seminarios por área]] · [[SEC-Crypto - Criptografía]] · [[SEC-Forensics - Informática forense]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Relaciona cada activo con un responsable y un control preventivo. ¿Qué riesgo residual requiere una decisión explícita?

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-engineering --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-Engineering.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué límite de confianza separarías entre una aplicación y un archivo importado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El contenido externo requiere validación de formato y límites antes de incorporarlo al estado interno.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-engineering --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis, diseño e ingeniería de seguridad](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%2C%20dise%C3%B1o%20e%20ingenier%C3%ADa%20de%20seguridad) · Security Analysis, Design, and Engineering · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security engineering goals: building systems that remain dependable despite errors, accidents, or malicious adversaries (See also: SE-Construction, SE-Validation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Considerations for trustworthy computing, e.g., tamper resistant packaging, trusted boot, trusted kernel, hardware root of trust, software signing and verification». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
