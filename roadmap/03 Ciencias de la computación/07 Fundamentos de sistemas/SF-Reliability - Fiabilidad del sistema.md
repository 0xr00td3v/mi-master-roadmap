---
id: cs-sf-reliability
tipo: unidad
titulo: Fiabilidad del sistema
orden: 6
procedencia: fuente
codigo: SF-Reliability
correspondencias:
- CS2023 SF-Reliability
relacionados:
- cs-ar-memory
- cs-dm-distributed
- cs-nc-reliability
- cs-os-faults
- cs-pdc-coordination
estado: sin-empezar
titulo_original: System Reliability
---

# Fiabilidad del sistema

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Reliability "System Reliability" · **Título original:** System Reliability

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Explain the distinction between program errors, system errors, and hardware faults (e.g., corrupted memory) and exceptions (e.g., attempt to divide by zero). ^o01
2. Articulate the distinction between detecting, handling, and recovering from faults and the methods for their implementation. ^o02
3. Describe the role of error correction codes in providing error checking and correction techniques in memories, storage, and networks. ^o03
4. Apply simple algorithms for exploiting redundant information for the purposes of data correction. ^o04
5. Compare different error detection and correction methods for their data overhead, implementation complexity, and relative execution time for encoding, detecting, and correcting errors. ^o05

## Temas

- Distinction between bugs, faults, and failures · *CS Core* ^t01
- Reliability vs availability · *CS Core* ^t02
- Reliability through redundancy · *CS Core* ^t03
- Other approaches to reliability (e.g., journaling) · *KA Core* ^t04

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Memory - Jerarquía de memoria]]
- [[DM-Distributed - Bases de datos distribuidas y nube]]
- [[NC-Reliability - Soporte de fiabilidad]]
- [[OS-Faults - Tolerancia a fallos]]
- [[PDC-Coordination - Coordinación]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Evaluation - Evaluación del rendimiento]] · [[SF-Security - Seguridad del sistema]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Cómo asignar peso a eventos inciertos?

Dibuja dos componentes redundantes. ¿Qué término de tu cálculo deja de valer si comparten alimentación?

**Si te atascas** · [[Atlas por capas#Probabilidad|Probabilidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-reliability --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Reliability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos componentes independientes en serie tienen disponibilidad 0,99 cada uno. ¿Cuál es la conjunta?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Ambos deben estar disponibles. El producto es 0,9801.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-reliability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fiabilidad del sistema](https://es.wikipedia.org/wiki/Special:Search?search=Fiabilidad%20del%20sistema) · System Reliability · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Distinction between bugs, faults, and failures» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'prob', 'nombre': 'Probabilidad', 'alias': ['probabilidades', 'azar'], 'base': ['conjunto', 'fraccion'], 'ayuda': ['modelo'], 'debajo': ['fraccion', 'conjunto'], 'problema': '¿Cómo asignar peso a eventos inciertos?', 'mecanismo': 'En un espacio finito distribuye masa no negativa de suma uno y suma los pesos de los resultados del evento.', 'prueba': '¿Cuándo vale contar favorables entre posibles?', 'contraste': 'Cuando todos los resultados elementales son equiprobables.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Other approaches to reliability (e.g., journaling)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
