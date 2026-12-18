---
id: cs-spd-interactive
tipo: unidad
titulo: Plataformas de computación interactiva
orden: 5
procedencia: fuente
codigo: SPD-Interactive
correspondencias:
- CS2023 SPD-Interactive
relacionados:
- cs-ar-quantum
- cs-dm-querying
- cs-git-image
- cs-git-visualization
estado: sin-empezar
titulo_original: Interactive Computing Platforms
---

# Plataformas de computación interactiva

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Plataformas especializadas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Interactive "Interactive Computing Platforms" · **Título original:** Interactive Computing Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Analyze large datasets interactively. ^o01
2. Create a backing track for a musical performance, such as live coding. ^o02
3. Create compelling computational notebooks that construct a narrative for a given journalistic goal/story. ^o03
4. Implement interactive code that uses a dataset and generates exploratory graphics. ^o04
5. Create a program that performs a task using LLM systems. ^o05
6. Contrast a program developed by an AI platform and by a human. ^o06
7. Implement a system that interacts with a human without using a screen. ^o07
8. Contextualize the attributes of different data analysis styles, such as interactive vs engineered pipeline. ^o08
9. Write a program using a notebook computing platform (e.g., searching, sorting, or graph manipulation). ^o09
10. Demonstrate a quantum gate outcome using a quantum platform. ^o10

## Temas

- Data Analysis Platforms · *Non-core* ^t01
- Prompt programming · *Non-core* ^t02
- Quantum Platforms · *Non-core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Quantum - Arquitecturas cuánticas]]
- [[DM-Querying - Construcción de consultas]]
- [[GIT-Image - Procesamiento de imágenes]]
- [[GIT-Visualization - Visualización]]

## Fuentes para investigar

- [[mdn|MDN Web Docs]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Game - Plataformas de videojuegos]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué puede prometer la misma interfaz cuando cambian la pantalla, la batería, el procesador y los métodos de entrada? [[cs2023|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Dibuja la dependencia entre dos celdas de un cuaderno interactivo. Reinicia mentalmente y reconstruye el orden correcto.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-interactive --niveles 1`.

**Para estudiar un tema concreto** · Fija dos plataformas con restricciones distintas. Conserva una tarea y compara recursos, interfaces y supuestos. ¿Qué comportamiento exige una adaptación? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Interactive.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una operación larga congela un bucle de eventos de un solo hilo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Mientras no devuelve el control, se acumulan eventos. Divide el trabajo o ejecútalo en segundo plano y actualiza la interfaz de forma segura.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-interactive --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas de computación interactiva](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20de%20computaci%C3%B3n%20interactiva) · Interactive Computing Platforms · [[Def · Presupuesto de cuadro|Presupuesto de cuadro]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Data Analysis Platforms» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Presupuesto de cuadro
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> A 60 Hz hay unos 16,67 ms por cuadro. Trabajo secuencial de 19 ms excede el presupuesto.
>
> **Prueba** · Dibuja cinco cuadros y señala dónde reducirías latencia.
>
> **Lectura de contraste** · MDN, Animation performance and frame rate. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Quantum Platforms». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [hardware accelerators](https://arxiv.org/search/?query=hardware+accelerators&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
