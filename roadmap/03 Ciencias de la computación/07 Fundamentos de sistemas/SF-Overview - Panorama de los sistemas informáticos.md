---
id: cs-sf-overview
tipo: unidad
titulo: Panorama de los sistemas informáticos
orden: 1
procedencia: fuente
codigo: SF-Overview
correspondencias:
- CS2023 SF-Overview
relacionados:
- cs-ar-logic
- cs-ar-organization
- cs-os-purpose
- cs-pdc-programs
estado: sin-empezar
titulo_original: Overview of Computer Systems
---

# Panorama de los sistemas informáticos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Overview "Overview of Computer Systems" · **Título original:** Overview of Computer Systems

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the basic building blocks of computers and their role in the historical development of computer architecture. ^o01
2. Design a simple logic circuit using the fundamental building blocks of logic design to solve a simple problem (e.g., adder). ^o02
3. Describe how computing systems are constructed of layers upon layers, based on separation of concerns, with well-defined interfaces, hiding details of low layers from the higher layers. ^o03
4. Describe that hardware, OS, VM, and application are additional layers of interpretation/processing. ^o04
5. Describe the mechanisms of how errors are detected, signaled back, and handled through the layers. ^o05
6. Construct a simple program (e.g., a TCP client/server) using methods of layering, error detection and recovery, and reflection of error status across layers. ^o06
7. Identify bugs in a layered program by using tools for program tracing, single stepping, and debugging. ^o07
8. Understand the concept of strong vs weak scaling, i.e., how performance is affected by the scale of the problem vs the scale of resources to solve the problem. This can be motivated by simple, real-world examples. ^o08

## Temas

- Basic building blocks and components of a computer (gates, flip-flops, registers, interconnections; datapath + control + memory) · *CS Core* ^t01
- Hardware as a computational paradigm: Fundamental logic building blocks; Logic expressions, minimization, sum of product forms · *CS Core* ^t02
- Programming abstractions, interfaces, use of libraries · *CS Core* ^t03
- Distinction and interaction between application and OS services, remote procedure call · *CS Core* ^t04
- Basic concept of pipelining, overlapped processing stages · *CS Core* ^t05
- Basic concept of scaling: performance vs problem size · *CS Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Logic - Lógica digital y sistemas digitales]]
- [[AR-Organization - Organización funcional]]
- [[OS-Purpose - Papel y propósito de los sistemas operativos]]
- [[PDC-Programs - Programas paralelos y distribuidos]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Foundations - Conceptos básicos de sistemas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Cómo compartir recursos entre programas?

Traza una tecla hasta una aplicación. ¿En qué límites cambia la representación de la información?

**Si te atascas** · [[Atlas por capas#Sistema operativo|Sistema operativo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-overview --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Overview.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Describe el viaje de un carácter desde una aplicación hasta un archivo.

> [!tip]- Contrasta tu respuesta después de intentarlo
> La biblioteca puede almacenarlo en un búfer, el núcleo procesa la escritura y el almacenamiento puede completarse después. Escribir no garantiza persistencia inmediata.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-overview --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Panorama de los sistemas informáticos](https://es.wikipedia.org/wiki/Special:Search?search=Panorama%20de%20los%20sistemas%20inform%C3%A1ticos) · Overview of Computer Systems · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic building blocks and components of a computer (gates, flip-flops, registers, interconnections; datapath + control + memory)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'so', 'nombre': 'Sistema operativo', 'alias': ['linux', 'kernel', 'núcleo', 'sistemas operativos'], 'base': ['estado'], 'ayuda': ['cpu', 'memoria'], 'debajo': ['cpu', 'memoria'], 'problema': '¿Cómo compartir recursos entre programas?', 'mecanismo': 'El núcleo arbitra operaciones protegidas y aplica políticas de planificación y acceso a recursos.', 'prueba': '¿Cien procesos requieren cien núcleos físicos?', 'contraste': 'Pueden alternarse en el tiempo sobre menos núcleos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Sistema%20operativo'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Basic concept of scaling: performance vs problem size». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
