---
id: cs-ar-sep
tipo: unidad
titulo: Sostenibilidad del hardware
orden: 9
procedencia: fuente
codigo: AR-SEP
correspondencias:
- CS2023 AR-SEP
relacionados: []
estado: sin-empezar
titulo_original: Sustainability Issues
---

# Sostenibilidad del hardware

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-SEP "Sustainability Issues" · **Título original:** Sustainability Issues

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Assess the environmental impacts of a given project s deployment (e.g., the energy consumption of CPUs and GPUs, contribution to e-waste, and effect of hardware virtualization in data centers). ^o01

## Temas

- Environmental impacts of implementation decisions · *Non-core* ^t01

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[patterson-hennessy-riscv|Computer Organization and Design RISC-V Edition: The Hardware Software Interface]] · acceso: restringido
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AR-Quantum - Arquitecturas cuánticas]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo llevar la cuenta de cambios físicos distintos?

Define la unidad funcional de una comparación de equipos. Separa energía de fabricación, uso y vida útil.

**Si te atascas** · [[Atlas por capas#Energía|Energía]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-sep --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-SEP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Fabricar un equipo cuesta 300 kg de CO₂ equivalente y usarlo ahorra 50 kg anuales. ¿Cuándo compensa?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Seis años en el modelo lineal, suponiendo ahorro constante y sin otros cambios de ciclo de vida.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-sep --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sostenibilidad del hardware](https://es.wikipedia.org/wiki/Special:Search?search=Sostenibilidad%20del%20hardware) · Sustainability Issues · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Environmental impacts of implementation decisions» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'energia', 'nombre': 'Energía', 'alias': ['trabajo mecánico'], 'base': ['medida', 'modelo'], 'ayuda': ['integral'], 'debajo': ['medida'], 'problema': '¿Cómo llevar la cuenta de cambios físicos distintos?', 'mecanismo': 'Elige el sistema y registra almacenamiento y transferencias. Una fuerza constante en la dirección del desplazamiento realiza trabajo igual a fuerza por distancia.', 'prueba': '¿Pierde energía total un péndulo ideal aislado al subir?', 'contraste': 'Disminuye la cinética y aumenta la potencial en el sistema péndulo y Tierra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Energ%C3%ADa'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Localidad espacial». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
