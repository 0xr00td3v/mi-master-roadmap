---
id: cs-sec-forensics
tipo: unidad
titulo: Informática forense
orden: 5
procedencia: fuente
codigo: SEC-Forensics
correspondencias:
- CS2023 SEC-Forensics
relacionados:
- cs-nc-security
- cs-sep-privacy
- cs-sep-security
- cs-spd-mobile
- cs-spd-web
estado: sin-empezar
titulo_original: Digital Forensics
---

# Informática forense

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Seguridad]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEC (Security), unidad SEC-Forensics "Digital Forensics" · **Título original:** Digital Forensics

## Temas

- Basic principles and methodologies for digital forensics · *KA Core* ^t01
- System design for forensics · *KA Core* ^t02
- Forensics in different situations: operating systems, file systems, application forensics, web forensics, network forensics, mobile device forensics, use of database auditing · *KA Core* ^t03
- Attacks on forensics and preventing such attacks · *KA Core* ^t04
- Incident handling processes · *KA Core* ^t05
- Rules of evidence general concepts and differences between jurisdictions · *KA Core* ^t06
- Legal issues: digital evidence protection and management, chains of custody, reporting, serving as an expert witness · *KA Core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[NC-Security - Seguridad de redes]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]
- [[SPD-Mobile - Plataformas móviles]]
- [[SPD-Web - Plataformas web]]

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

[[Seminarios por área]] · [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]] · [[SEC-Governance - Gobernanza de la seguridad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo limitar qué puede hacer una identidad autorizada cuando cambia el recurso o el contexto de uso? [[sp800-207|Lectura de contexto]]

**Idea de base** · ¿Qué respalda una afirmación?

Distingue una observación original de su copia de trabajo. ¿Qué registros de procedencia necesita un auditor?

**Si te atascas** · [[Atlas por capas#Evidencia|Evidencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sec-forensics --niveles 1`.

**Para estudiar un tema concreto** · Describe un activo ficticio y quién puede actuar sobre él. Dibuja la frontera de confianza y comprueba en papel qué permiso mínimo satisface la tarea y cuál sobra. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEC-Forensics.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En un ejercicio con archivos ficticios, ¿por qué registrar la huella antes y después de copiar?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Ayuda a comprobar que la copia coincide con el original. Registra también fechas y responsable de custodia.

Practica en la terminal con `python3 estudio.py examen --tema cs-sec-forensics --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Informática forense](https://es.wikipedia.org/wiki/Special:Search?search=Inform%C3%A1tica%20forense) · Digital Forensics · [[Def · Mínimo privilegio|Mínimo privilegio]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic principles and methodologies for digital forensics» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Mínimo privilegio
> {'id': 'evidencia', 'nombre': 'Evidencia', 'alias': ['epistemología'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué respalda una afirmación?', 'mecanismo': 'Conserva procedencia, observación y paso inferencial por separado.', 'prueba': '¿Dos artículos que citan el mismo ensayo son dos ensayos?', 'contraste': 'Ambos dependen de una misma medición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Evidencia'}
>
> Un visor de informes necesita leer los informes pero no modificarlos.
>
> **Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.
>
> **Lectura de contraste** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Legal issues: digital evidence protection and management, chains of custody, reporting, serving as an expert witness». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CR](https://arxiv.org/list/cs.CR/recent) · [access control](https://arxiv.org/search/?query=access+control&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
