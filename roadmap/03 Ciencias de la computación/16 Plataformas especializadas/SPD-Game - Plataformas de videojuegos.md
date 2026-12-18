---
id: cs-spd-game
tipo: unidad
titulo: Plataformas de videojuegos
orden: 4
procedencia: fuente
codigo: SPD-Game
correspondencias:
- CS2023 SPD-Game
relacionados:
- cs-ai-sep
- cs-al-foundational
- cs-ar-heterogeneity
- cs-ar-logic
- cs-git-fundamentals
- cs-git-interaction
- cs-git-rendering
- cs-hci-design
- cs-hci-user
- cs-msf-discrete
- cs-sdf-practices
estado: sin-empezar
titulo_original: Game Platforms
---

# Plataformas de videojuegos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Plataformas especializadas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Game "Game Platforms" · **Título original:** Game Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Recall the characteristics of common general-purpose graphics processing architectures. ^o01
2. Identify the key stages of the immediate-mode rendering pipeline. ^o02
3. Describe the key constraints a specific game platform will likely impose on developers. ^o03
4. Explain how eSports are streamed to large audiences over the internet. ^o04
5. Translate complex mathematical functions into performant source code. ^o05
6. Use an industry-standard graphics API to render a 3D model in a virtual scene. ^o06
7. Modify a shader to change a visual effect according to stated requirements. ^o07
8. Implement a game for a particular platform according to the specification. ^o08
9. Optimize a function for processing collision detection in a simulated environment. ^o09
10. Assess a game's run-time and memory performance using an industry-standard tool and development environment. ^o10
11. Compare the interfaces of different game platforms, highlighting their respective implications for human-computer interaction. ^o11
12. Recommend an appropriate set of development tools and techniques for implementing a game of a particular genre for a given platform. ^o12

## Temas

- Historical and contemporary platforms for games · *KA Core* ^t01
- Real-time Simulation and Rendering Systems · *KA Core* ^t02
- Game Development Tools and Techniques · *KA Core* ^t03
- Game Engines · *KA Core* ^t04
- Game Design · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-SEP - Aplicaciones e impacto social]]
- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[AR-Heterogeneity - Arquitecturas heterogéneas]]
- [[AR-Logic - Lógica digital y sistemas digitales]]
- [[GIT-Fundamentals - Conceptos fundamentales]]
- [[GIT-Interaction - Interacción]]
- [[GIT-Rendering - Renderizado aplicado]]
- [[HCI-Design - Diseño de sistemas interactivos]]
- [[HCI-User - Comprender al usuario]]
- [[MSF-Discrete - Matemáticas discretas (CS2023)]]
- [[SDF-Practices - Prácticas de desarrollo de software]]

## Fuentes para investigar

- [[mdn|MDN Web Docs]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Mobile - Plataformas móviles]] · [[SPD-Interactive - Plataformas de computación interactiva]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué puede prometer la misma interfaz cuando cambian la pantalla, la batería, el procesador y los métodos de entrada? [[cs2023|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Deduce el presupuesto de tiempo por imagen a 60 Hz. Distingue tasa media y regularidad de presentación.

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-game --niveles 1`.

**Para estudiar un tema concreto** · Fija dos plataformas con restricciones distintas. Conserva una tarea y compara recursos, interfaces y supuestos. ¿Qué comportamiento exige una adaptación? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Game.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un objeto avanza un píxel por cuadro. ¿Qué cambia al pasar de 30 a 60 cuadros por segundo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Se duplica la velocidad por segundo. Integra velocidad por tiempo transcurrido para independizarla del refresco.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-game --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas de videojuegos](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20de%20videojuegos) · Game Platforms · [[Def · Presupuesto de cuadro|Presupuesto de cuadro]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Historical and contemporary platforms for games» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Presupuesto de cuadro
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> A 60 Hz hay unos 16,67 ms por cuadro. Trabajo secuencial de 19 ms excede el presupuesto.
>
> **Prueba** · Dibuja cinco cuadros y señala dónde reducirías latencia.
>
> **Lectura de contraste** · MDN, Animation performance and frame rate. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Game Design». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [hardware accelerators](https://arxiv.org/search/?query=hardware+accelerators&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
