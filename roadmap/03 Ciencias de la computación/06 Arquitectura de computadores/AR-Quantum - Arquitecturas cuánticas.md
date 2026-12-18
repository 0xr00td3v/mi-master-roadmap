---
id: cs-ar-quantum
tipo: unidad
titulo: Arquitecturas cuánticas
orden: 8
procedencia: fuente
codigo: AR-Quantum
correspondencias:
- CS2023 AR-Quantum
relacionados:
- cs-al-foundational
- cs-al-models
- cs-spd-interactive
estado: sin-empezar
titulo_original: Quantum Architectures
---

# Arquitecturas cuánticas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Quantum "Quantum Architectures" · **Título original:** Quantum Architectures

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss how a quantum object produced as a particle propagates like a wave and is detected as a particle with a probability distribution corresponding to the wave. ^o01
2. Discuss the quantum-level nature that is inherently probabilistic. ^o02
3. Express your view on entanglement that can be used to create non-classical correlations, but there is no way to use quantum entanglement to send messages faster than the speed of light. ^o03
4. Describe quantum parallelism and the role of constructive vs destructive interference in quantum algorithms given the probabilistic nature of measurement(s). ^o04
5. Analyze a code snippet providing the role of quantum Fourier transform (QFT) in Shor s algorithm. ^o05
6. Write a program to implement Shor s algorithm in a simulator, highlighting the classical components and aspects of Shor s algorithm. ^o06
7. Enumerate the specifics of each qubit modality (e.g., trapped ion, superconducting, silicon spin, photonic, quantum dot, neutral atom, topological, color center, electron-on-helium). ^o07
8. Contrast AQC with the gate model of quantum computation and the problems each is better suited to solve. ^o08

## Temas

- Principles · *KA Core* ^t01
- Axioms of QM: superposition principle, measurement axiom, unitary evolution · *KA Core* ^t02
- Single qubit gates for the circuit model of quantum computation: X, Z, H · *KA Core* ^t03
- Two qubit gates and tensor products, working with matrices · *KA Core* ^t04
- The No-Cloning Theorem. The Quantum Teleportation protocol · *KA Core* ^t05
- Algorithms · *KA Core* ^t06
- Implementation aspects · *KA Core* ^t07
- Emerging Applications · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[SPD-Interactive - Plataformas de computación interactiva]]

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

[[Seminarios por área]] · [[AR-Security - Arquitecturas de procesador seguras]] · [[AR-SEP - Sostenibilidad del hardware]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cómo reunir cantidades que se combinan linealmente?

Distingue amplitud, probabilidad y resultado de una medida. Cambia una fase relativa y predice qué base la detecta.

**Si te atascas** · [[Atlas por capas#Vector|Vector]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-quantum --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Quantum.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un qubit se prepara con amplitudes reales 3/5 y 4/5. ¿Qué probabilidades se observan en esa base?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Los cuadrados son 9/25 y 16/25. Suman uno y cada medición produce un solo resultado.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-quantum --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Arquitecturas cuánticas](https://es.wikipedia.org/wiki/Special:Search?search=Arquitecturas%20cu%C3%A1nticas) · Quantum Architectures · [[Def · Localidad espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principles» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'vector', 'nombre': 'Vector', 'alias': ['vectores', 'álgebra lineal'], 'base': ['suma'], 'ayuda': ['algebra'], 'debajo': ['suma'], 'problema': '¿Cómo reunir cantidades que se combinan linealmente?', 'mecanismo': 'En el plano suma pares por componentes y escala ambas con el mismo número. Una base permite asignar coordenadas.', 'prueba': '¿Cambiar la base cambia el desplazamiento físico?', 'contraste': 'Cambia los números que lo representan, manteniendo el vector.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Vector'}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Emerging Applications». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
