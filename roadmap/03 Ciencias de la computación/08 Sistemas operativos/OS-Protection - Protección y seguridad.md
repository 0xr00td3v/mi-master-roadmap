---
id: cs-os-protection
tipo: unidad
titulo: Protección y seguridad
orden: 4
procedencia: fuente
codigo: OS-Protection
correspondencias:
- CS2023 OS-Protection
relacionados:
- cs-sec-crypto
- cs-sec-foundations
- cs-sec-governance
- cs-sf-reliability
estado: sin-empezar
titulo_original: Protection and Safety
---

# Protección y seguridad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Protection "Protection and Safety" · **Título original:** Protection and Safety

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand the requirement for protection and security mechanisms in operating systems. ^o01
2. List and describe the attack vectors that leverage OS vulnerabilities. ^o02
3. Understand the mechanisms available in an OS to control access to resources. ^o03
4. Summarize the features and limitations of an operating system that impact protection and security. ^o04

## Temas

- Overview of operating system security mechanisms · *CS Core* ^t01
- Attacks and antagonism (scheduling, etc.) · *CS Core* ^t02
- Review of major vulnerabilities in real operating systems · *CS Core* ^t03
- Operating systems mitigation strategies such as backups · *CS Core* ^t04
- Policy/mechanism separation · *KA Core* ^t05
- Security methods and devices Example concepts: Rings of protection (history from Multics to virtualized x86) x86_64 rings -1 and -2 (hypervisor and ME/PSP) · *KA Core* ^t06
- Protection, access control, and authentication · *KA Core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Crypto - Criptografía]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEC-Governance - Gobernanza de la seguridad]]
- [[SF-Reliability - Fiabilidad del sistema]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 53: [Intro Security](https://pages.cs.wisc.edu/~remzi/OSTEP/security-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 54: [Authentication](https://pages.cs.wisc.edu/~remzi/OSTEP/security-authentication.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 55: [Access Control](https://pages.cs.wisc.edu/~remzi/OSTEP/security-access.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Concurrency - Concurrencia]] · [[OS-Scheduling - Planificación]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo limitar el daño accidental?

Construye una matriz de permisos para lector y bibliotecario. Justifica cada casilla con una tarea observable.

**Si te atascas** · [[Atlas por capas#Mínimo privilegio|Mínimo privilegio]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-protection --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Protection.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un archivo solo permite lectura a un rol. ¿Qué dos pruebas mínimas requiere el contrato?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Comprueba lectura correcta y rechazo de escritura con ese rol, verificando que el contenido permanece igual.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-protection --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Protección y seguridad](https://es.wikipedia.org/wiki/Special:Search?search=Protecci%C3%B3n%20y%20seguridad) · Protection and Safety · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Overview of operating system security mechanisms» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'priv', 'nombre': 'Mínimo privilegio', 'alias': ['seguridad', 'permisos'], 'base': ['contrato'], 'ayuda': ['valor'], 'debajo': ['contrato'], 'problema': '¿Cómo limitar el daño accidental?', 'mecanismo': 'Asigna a cada función solo los recursos, acciones y duración que necesita.', 'prueba': '¿Un visor de informes necesita modificar originales?', 'contraste': 'Si solo consulta, el permiso de escritura excede su tarea.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Protection, access control, and authentication». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
