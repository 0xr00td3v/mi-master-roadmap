---
id: cs-os-purpose
tipo: unidad
titulo: Papel y propósito de los sistemas operativos
orden: 1
procedencia: fuente
codigo: OS-Purpose
correspondencias:
- CS2023 OS-Purpose
relacionados:
- cs-fpl-scripting
- cs-sec-engineering
estado: sin-empezar
titulo_original: Role and Purpose of Operating Systems
---

# Papel y propósito de los sistemas operativos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Purpose "Role and Purpose of Operating Systems" · **Título original:** Role and Purpose of Operating Systems

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Understand the objectives and functions of modern operating systems. ^o01
2. Evaluate the design issues in different usage scenarios (e.g., real time OS, mobile, server). ^o02
3. Understand the functions of a contemporary operating system with respect to convenience, efficiency, and the ability to evolve. ^o03
4. Understand how evolution and stability are desirable and mutually antagonistic in operating systems function. ^o04

## Temas

- Operating systems mediate between general purpose hardware and application-specific software. · *CS Core* ^t01
- Universal operating system functions (e.g., process, user and device interfaces, persistence of data) · *CS Core* ^t02
- Extended and/or specialized operating system functions (e.g., embedded systems, server types such as file, web, multimedia, boot loaders and boot security) · *CS Core* ^t03
- Design issues (e.g., efficiency, robustness, flexibility, portability, security, compatibility, power, safety, tradeoffs between error checking and performance, flexibility and performance, and · *CS Core* ^t04
- Influences of security, networking, multimedia, parallel and distributed computing · *CS Core* ^t05
- Overarching concern of security/protection: Neglecting to consider security at every layer creates an opportunity to inappropriately access resources. Example concepts · *CS Core* ^t06
- Exposure of operating systems functions in shells and systems programming. · *CS Core* ^t07

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Scripting - Programación de scripts de shell]]
- [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 2: [Introduction](https://pages.cs.wisc.edu/~remzi/OSTEP/intro.pdf)

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Principles - Principios de los sistemas operativos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo compartir recursos entre programas?

Imagina dos programas que pretenden usar el mismo dispositivo. ¿Qué conflicto obliga a introducir arbitraje?

**Si te atascas** · [[Atlas por capas#Sistema operativo|Sistema operativo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-purpose --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Purpose.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué abstrae el sistema operativo al ofrecer un archivo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Presenta datos con nombre y operaciones de acceso sin exigir que cada aplicación gestione bloques físicos y controladores.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-purpose --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Papel y propósito de los sistemas operativos](https://es.wikipedia.org/wiki/Special:Search?search=Papel%20y%20prop%C3%B3sito%20de%20los%20sistemas%20operativos) · Role and Purpose of Operating Systems · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Operating systems mediate between general purpose hardware and application-specific software.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'so', 'nombre': 'Sistema operativo', 'alias': ['linux', 'kernel', 'núcleo', 'sistemas operativos'], 'base': ['estado'], 'ayuda': ['cpu', 'memoria'], 'debajo': ['cpu', 'memoria'], 'problema': '¿Cómo compartir recursos entre programas?', 'mecanismo': 'El núcleo arbitra operaciones protegidas y aplica políticas de planificación y acceso a recursos.', 'prueba': '¿Cien procesos requieren cien núcleos físicos?', 'contraste': 'Pueden alternarse en el tiempo sobre menos núcleos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Sistema%20operativo'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Exposure of operating systems functions in shells and systems programming.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
