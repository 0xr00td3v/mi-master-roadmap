---
id: cs-os-faults
tipo: unidad
titulo: Tolerancia a fallos
orden: 11
procedencia: fuente
codigo: OS-Faults
correspondencias:
- CS2023 OS-Faults
relacionados:
- cs-ar-memory
- cs-sf-reliability
estado: sin-empezar
titulo_original: Fault tolerance
---

# Tolerancia a fallos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Sistemas operativos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área OS (Operating Systems), unidad OS-Faults "Fault tolerance" · **Título original:** Fault tolerance

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain how operating systems can facilitate fault tolerance, reliability, and availability. ^o01
2. Explain the range of methods for implementing fault tolerance in an operating system. ^o02
3. Explain how an operating system can continue functioning after a fault occurs. ^o03
4. Explain the performance and flexibility tradeoffs that impact using fault tolerance. ^o04
5. Describe operating systems fault tolerance issues and mechanisms in detail. ^o05

## Temas

- Reliable and available systems. · *KA Core* ^t01
- Software and hardware approaches to address tolerance (RAID). · *KA Core* ^t02
- Spatial and temporal redundancy. · *Non-core* ^t03
- Methods used to implement fault tolerance. · *Non-core* ^t04
- Error identification and correction mechanisms, checksums of volatile memory in RAM. · *Non-core* ^t05
- File system consistency check and recovery. · *Non-core* ^t06
- Journaling and log-structured file systems. · *Non-core* ^t07
- Use-cases for fault-tolerance (databases, safety-critical). · *Non-core* ^t08
- Examples of OS mechanisms for detection, recovery, restart to implement fault tolerance, use of these techniques for the OS s own services. · *Non-core* ^t09

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Memory - Jerarquía de memoria]]
- [[SF-Reliability - Fiabilidad del sistema]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[ostep|Operating Systems: Three Easy Pieces]] · acceso: abierto
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[OS-Virtualization - Virtualización]] · [[OS-SEP - Sociedad, ética y profesión en sistemas operativos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo permitir a varios programas usar la misma máquina sin que cada uno deba administrar los dispositivos de los demás? [[ritchie-thompson-1974|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Diseña una secuencia de guardar y confirmar. Interrumpe en cada paso y reconstruye el último estado verificable.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-os-faults --niveles 1`.

**Para estudiar un tema concreto** · Separa lo que ve el proceso de lo que administra el núcleo. Dibuja una transición con dos procesos y un solo recurso. ¿Qué propiedad garantiza el aislamiento? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "OS-Faults.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué ensayar la restauración si ya existe una copia de seguridad?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La copia podría estar incompleta o no ser recuperable. Una restauración aislada mide integridad y tiempo real de recuperación.

Practica en la terminal con `python3 estudio.py examen --tema cs-os-faults --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Tolerancia a fallos](https://es.wikipedia.org/wiki/Special:Search?search=Tolerancia%20a%20fallos) · Fault tolerance · [[Def · Paginación|Paginación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Reliable and available systems.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Paginación
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Con páginas de 16, 35=2×16+3. Si la página 2 usa el marco 5, resulta 83.
>
> **Prueba** · Cambia una sola entrada y demuestra qué direcciones dejan de ser contiguas.
>
> **Lectura de contraste** · OSTEP, cap. 18. **Práctica relacionada** · [[09 · Páginas y traducción]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Examples of OS mechanisms for detection, recovery, restart to implement fault tolerance, use of these techniques for the OS s own services.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.OS](https://arxiv.org/list/cs.OS/recent) · [virtual memory](https://arxiv.org/search/?query=virtual+memory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
