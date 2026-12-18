---
id: cs-pdc-communication
tipo: unidad
titulo: Comunicación
orden: 2
procedencia: fuente
codigo: PDC-Communication
correspondencias:
- CS2023 PDC-Communication
relacionados:
- cs-ar-io
- cs-nc-fundamentals
estado: sin-empezar
titulo_original: Communication
---

# Comunicación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Computación paralela y distribuida]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área PDC (Parallel and Distributed Computing), unidad PDC-Communication "Communication" · **Título original:** Communication

## Temas

- Media · *CS Core* ^t01
- Channels · *CS Core* ^t02
- Memory · *CS Core* ^t03
- Data Stores · *CS Core* ^t04
- One or more of the following properties and extensions · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-IO - Interfaces y comunicación]]
- [[NC-Fundamentals - Fundamentos de redes]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Operating Systems: Three Easy Pieces*, cap. 48: [Distributed Systems](https://pages.cs.wisc.edu/~remzi/OSTEP/dist-intro.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 49: [Network File System (NFS)](https://pages.cs.wisc.edu/~remzi/OSTEP/dist-nfs.pdf)
- *Operating Systems: Three Easy Pieces*, cap. 50: [Andrew File System (AFS)](https://pages.cs.wisc.edu/~remzi/OSTEP/dist-afs.pdf)

## Fuentes para investigar

- [[ddia|Designing Data-Intensive Applications: The Big Ideas Behind Reliable, Scalable, and Maintainable Systems]] · acceso: restringido
- [[dean-ghemawat-2008|MapReduce: simplified data processing on large clusters]] · acceso: restringido
- [[lamport-1978|Time, clocks, and the ordering of events in a distributed system]] · acceso: restringido
- [[lamport-1998|The part-time parliament]] · acceso: restringido
- [[raft-2014|Raft Consensus Algorithm]] · acceso: abierto
- [[van-steen-ds|DISTRIBUTED-SYSTEMS.NET - Maarten van Steen]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[PDC-Programs - Programas paralelos y distribuidos]] · [[PDC-Coordination - Coordinación]]

**Entrada** · [[Sistemas operativos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué significa afirmar que un evento sucedió antes que otro cuando los observadores carecen de un reloj compartido fiable? [[lamport-1978|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Divide el coste de un mensaje en preparación, propagación y transmisión. ¿Qué componente depende del tamaño?

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-pdc-communication --niveles 1`.

**Para estudiar un tema concreto** · Escribe qué eventos deben preceder a otros. Construye dos órdenes compatibles y compara el resultado. Declara qué garantía exige coordinación adicional. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "PDC-Communication.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Enviar diez mensajes cuesta 2 ms fijos por envío más 1 ms por dato. ¿Qué ahorra agrupar diez datos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Separados cuestan 30 ms. Juntos 12 ms. Se ahorran 18 ms si la parte variable es lineal.

Practica en la terminal con `python3 estudio.py examen --tema cs-pdc-communication --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Comunicación](https://es.wikipedia.org/wiki/Special:Search?search=Comunicaci%C3%B3n) · Communication · [[Def · Exclusión mutua|Exclusión mutua]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Media» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Exclusión mutua
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.
>
> **Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.
>
> **Lectura de contraste** · OSTEP, cap. 28. **Práctica relacionada** · [[10 · Concurrencia y tareas]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «One or more of the following properties and extensions». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DC](https://arxiv.org/list/cs.DC/recent) · [consensus protocols](https://arxiv.org/search/?query=consensus+protocols&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
