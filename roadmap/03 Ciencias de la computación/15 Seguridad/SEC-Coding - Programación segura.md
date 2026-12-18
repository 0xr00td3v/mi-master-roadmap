---
id: cs-sec-coding
tipo: unidad
titulo: Programación segura
orden: 2
procedencia: fuente
codigo: SEC-Coding
correspondencias:
- CS2023 SEC-Coding
relacionados:
- cs-ar-assembly
- cs-fpl-analysis
- cs-fpl-parallel
- cs-fpl-systems
- cs-fpl-translation
- cs-fpl-types
- cs-os-protection
- cs-pdc-evaluation
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Secure Coding
---

# Programación segura

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Coding "Secure Coding" · **Título original:** Secure Coding

## Temas

- Common vulnerabilities and weaknesses · *CS Core* ^t01
- SQL injection and other injection attacks · *CS Core* ^t02
- Cross-site scripting techniques and mitigations · *CS Core* ^t03
- Input validation and data sanitization · *CS Core* ^t04
- Type safety and type-safe languages · *CS Core* ^t05
- Buffer overflows, stack smashing, and integer overflows · *CS Core* ^t06
- Security issues due to race conditions · *CS Core* ^t07
- Principles of noninterference and nondeducibility · *KA Core* ^t08
- Preventing information flow attacks · *KA Core* ^t09
- Offensive security techniques as a defense · *KA Core* ^t10
- AI-assisted malware detection techniques · *KA Core* ^t11
- Ransomware: creation, prevention, and mitigation · *KA Core* ^t12
- Secure use of third-party components · *KA Core* ^t13
- Malware: varieties, creation, reverse engineering, and defense against them · *KA Core* ^t14
- Assurance: testing (including fuzzing and penetration testing), verification, and validation · *KA Core* ^t15
- Static and dynamic analyses · *KA Core* ^t16
- Secure compilers and secure code generation · *KA Core* ^t17

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]
- [[FPL-Analysis - Análisis de programas y analizadores]]
- [[FPL-Parallel - Programación paralela y distribuida]]
- [[FPL-Systems - Modelo de ejecución y de memoria]]
- [[FPL-Translation - Traducción y ejecución de lenguajes]]
- [[FPL-Types - Sistemas de tipos]]
- [[OS-Protection - Protección y seguridad]]
- [[PDC-Evaluation - Evaluación]]
- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]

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

[[Seminarios por área]] · [[SEC-Foundations - Seguridad fundamental]] · [[SEC-Crypto - Criptografía]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Dibuja las fronteras de entrada y las condiciones de aceptación de un formulario. Define una prueba de rechazo inocua.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-coding --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-Coding.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuántos caracteres útiles admite un búfer de ocho bytes para una cadena C de caracteres de un byte?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Como máximo siete, reservando uno para el terminador. Comprueba la longitud antes de escribir.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-coding --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación segura](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20segura) · Secure Coding · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Common vulnerabilities and weaknesses» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Secure compilers and secure code generation». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
