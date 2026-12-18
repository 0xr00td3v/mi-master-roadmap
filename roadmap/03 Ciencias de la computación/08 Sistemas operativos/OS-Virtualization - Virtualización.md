---
id: cs-os-virtualization
tipo: unidad
titulo: Virtualización
orden: 10
procedencia: fuente
codigo: OS-Virtualization
correspondencias:
- CS2023 OS-Virtualization
relacionados:
- cs-sec-engineering
- cs-sf-performance
estado: sin-empezar
titulo_original: Virtualization
---

# Virtualización

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Virtualization "Virtualization" · **Título original:** Virtualization

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain how hardware architecture provides support and efficiencies for virtualization. ^o01
2. Explain the difference between emulation and isolation. ^o02
3. Evaluate virtualization tradeoffs. ^o03
4. Explain hypervisors and the need for them in conjunction with different types of hypervisors. ^o04

## Temas

- Using virtualization and isolation to achieve protection and predictable performance. · *KA Core* ^t01
- Advanced paging and virtual memory. · *KA Core* ^t02
- Virtual file systems and virtual devices. · *KA Core* ^t03
- Containers and their comparison to virtual machines. · *KA Core* ^t04
- Thrashing (e.g., Popek and Goldberg requirements for recursively virtualizable systems). · *KA Core* ^t05
- Types of virtualizations (including hardware/software, OS, server, service, network). · *Non-core* ^t06
- Portable virtualization; emulation vs isolation. · *Non-core* ^t07
- Cost of virtualization. · *Non-core* ^t08
- Virtual machines and container escapes, dangers from a security perspective. · *Non-core* ^t09
- Hypervisors- hardware virtual machine extensions, hosts with kernel support, QEMU KVM · *Non-core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]
- [[SF-Performance - Rendimiento del sistema]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Files - Sistemas de archivos]] · [[OS-Faults - Tolerancia a fallos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Cómo compartir recursos entre programas?

Distingue recurso virtual de recurso físico. Busca una señal de contención que atraviese la abstracción.

**Si te atascas** · [[Atlas por capas#Sistema operativo|Sistema operativo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-virtualization --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Virtualization.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia de aislamiento hay entre dos máquinas virtuales completas y dos contenedores convencionales?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las máquinas virtuales pueden ejecutar núcleos invitados distintos. Los contenedores del mismo anfitrión comparten su núcleo.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-virtualization --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Virtualización](https://es.wikipedia.org/wiki/Special:Search?search=Virtualizaci%C3%B3n) · Virtualization · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Using virtualization and isolation to achieve protection and predictable performance.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Hypervisors- hardware virtual machine extensions, hosts with kernel support, QEMU KVM». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
