---
id: cs-sec-crypto
tipo: unidad
titulo: Criptografía
orden: 3
procedencia: fuente
codigo: SEC-Crypto
correspondencias:
- CS2023 SEC-Crypto
relacionados:
- cs-al-foundational
- cs-dm-security
- cs-git-image
- cs-msf-discrete
- cs-msf-linear
- cs-nc-security
estado: sin-empezar
titulo_original: Cryptography
---

# Criptografía

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Crypto "Cryptography" · **Título original:** Cryptography

## Temas

- Differences between algorithmic, applied, and mathematical views of cryptography · *CS Core* ^t01
- Mathematical preliminaries: modular arithmetic, Euclidean algorithm, probabilistic independence, linear algebra basics, number theory, finite fields, complexity, asymptotic analysis (See also: MSF-Discrete · *CS Core* ^t02
- Basic cryptography: symmetric key and public key cryptography · *CS Core* ^t03
- Basic cryptographic building blocks, including symmetric encryption, asymmetric encryption, hashing, and message authentication · *CS Core* ^t04
- Classical cryptosystems, such as shift, substitution, transposition ciphers, code books, and machines · *CS Core* ^t05
- Kerckhoff s principle and use of vetted libraries · *CS Core* ^t06
- Usage of cryptography in real-world applications, e.g., electronic cash, secure channels between clients and servers, secure electronic mail, entity authentication, device pairing, steganography, and voting systems · *CS Core* ^t07
- Additional mathematics: primality, factoring, and elliptic curve cryptography · *KA Core* ^t08
- Private-key cryptosystems: substitution-permutation networks, linear cryptanalysis, differential cryptanalysis, DES, and AES · *KA Core* ^t09
- Public-key cryptosystems: Diffie-Hellman and RSA · *KA Core* ^t10
- Data integrity and authentication: hashing, and digital signatures · *KA Core* ^t11
- Cryptographic protocols: challenge-response authentication, zero-knowledge protocols, commitment, oblivious transfer, secure two- or multi-party computation, hash · *KA Core* ^t12
- Attacker capabilities: chosen-message attack (for signatures), birthday attacks, side channel attacks, and fault injection attacks · *KA Core* ^t13
- Quantum cryptography; Post Quantum/Quantum resistant cryptography · *KA Core* ^t14
- Blockchain and cryptocurrencies · *KA Core* ^t15

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[DM-Security - Seguridad y privacidad de datos]]
- [[GIT-Image - Procesamiento de imágenes]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]
- [[MSF-Linear - Álgebra lineal (CS2023)]]
- [[NC-Security - Seguridad de redes]]

## Fuentes para investigar

- [[rsa-1978|A method for obtaining digital signatures and public-key cryptosystems]] · acceso: restringido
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

[[Seminarios por área]] · [[SEC-Coding - Programación segura]] · [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Separa la promesa de confidencialidad de la de autenticidad. ¿Qué necesita verificar quien recibe un documento firmado?

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-crypto --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-Crypto.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Es equivalente guardar la huella pública de un archivo a autenticar al autor?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La huella sola permite comparar con una referencia fiable. La autoría requiere un mecanismo autenticado, como una firma verificada.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-crypto --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Criptografía](https://es.wikipedia.org/wiki/Special:Search?search=Criptograf%C3%ADa) · Cryptography · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Differences between algorithmic, applied, and mathematical views of cryptography» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Blockchain and cryptocurrencies». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
