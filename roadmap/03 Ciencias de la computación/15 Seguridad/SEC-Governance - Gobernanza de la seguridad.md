---
id: cs-sec-governance
tipo: unidad
titulo: Gobernanza de la seguridad
orden: 6
procedencia: fuente
codigo: SEC-Governance
correspondencias:
- CS2023 SEC-Governance
relacionados:
- cs-dm-security
estado: sin-empezar
titulo_original: Security Governance
---

# Gobernanza de la seguridad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Governance "Security Governance" · **Título original:** Security Governance

## Temas

- Protecting critical assets from threats · *KA Core* ^t01
- Security governance: organizational objectives and general risk assessment · *KA Core* ^t02
- Security management: achieve and maintain appropriate levels of confidentiality, integrity, availability, accountability, authenticity, and reliability · *KA Core* ^t03
- Security policy: organizational policies, issue-specific policies, system-specific policies · *KA Core* ^t04
- Approaches to identifying and mitigating risks to computing infrastructure · *KA Core* ^t05
- Data lifecycle management policies: data collection, backups, and retention; cloud storage and services; breach disclosure · *KA Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[DM-Security - Seguridad y privacidad de datos]]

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

[[Seminarios por área]] · [[SEC-Forensics - Informática forense]] · [[SEC-SEP - Sociedad, ética y profesión en seguridad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

¿Qué debe especificar una política de revisión de permisos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Alcance, responsable, frecuencia, evidencia y proceso para corregir permisos innecesarios.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-governance --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gobernanza de la seguridad](https://es.wikipedia.org/wiki/Special:Search?search=Gobernanza%20de%20la%20seguridad) · Security Governance · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Protecting critical assets from threats» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> Cada tarea debe recibir solo los permisos necesarios.
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Data lifecycle management policies: data collection, backups, and retention; cloud storage and services; breach disclosure». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
