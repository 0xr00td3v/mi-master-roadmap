---
id: cs-hci-design
tipo: unidad
titulo: Diseño de sistemas interactivos
orden: 5
procedencia: fuente
codigo: HCI-Design
correspondencias:
- CS2023 HCI-Design
relacionados:
- cs-git-immersion
- cs-git-interaction
- cs-git-visualization
- cs-sec-foundations
- cs-sep-communication
- cs-sep-deia
- cs-spd-game
estado: sin-empezar
titulo_original: System Design �
---

# Diseño de sistemas interactivos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Interacción persona-computador]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área HCI (Human-Computer Interaction), unidad HCI-Design "System Design �" · **Título original:** System Design �

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Propose system designs tailored to a specified appropriate mode of interaction. ^o01
2. Follow an iterative design and development process that incorporates the following: ^o02
3. Explain the impact of changing constraints and design tradeoffs (e.g., hardware, user, security.) on system design. ^o03
4. Evaluate architectural design approaches in the context of project goals. ^o04
5. Identify synchronization challenges as part of the user experience in distributed environments. ^o05
6. Evaluate and compare the privacy implications behind different input techniques for a given scenario. ^o06
7. Explain the rationale behind a UI design based on visual design principles. ^o07
8. Evaluate the privacy implications within a VR/AR/MR scenario ^o08

## Temas

- Prototyping techniques and tools · *CS Core* ^t01
- Design patterns · *CS Core* ^t02
- Design constraints · *CS Core* ^t03
- Design patterns and guidelines · *KA Core* ^t04
- Design processes · *KA Core* ^t05
- Interaction techniques · *KA Core* ^t06
- Visual UI design · *KA Core* ^t07
- Immersive environments · *Non-core* ^t08
- 3D printing and fabrication · *Non-core* ^t09
- Asynchronous interaction models · *Non-core* ^t10
- Creativity support tools · *Non-core* ^t11
- Voice UI designs · *Non-core* ^t12

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[GIT-Immersion - Inmersión]]
- [[GIT-Interaction - Interacción]]
- [[GIT-Visualization - Visualización]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Communication - Comunicación]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SPD-Game - Plataformas de videojuegos]]

## Fuentes para investigar

- [[norman-doet|The Design of Everyday Things]] · acceso: restringido
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HCI-Evaluation - Evaluación del diseño]] · [[HCI-SEP - Sociedad, ética y profesión en HCI]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué debe percibir una persona para descubrir una acción y reconocer su resultado sin conocer la implementación? [[norman-doet|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Especifica los estados de guardar, cancelar y deshacer. ¿Qué dato debe conservarse para revertir la última acción?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-hci-design --niveles 1`.

**Para estudiar un tema concreto** · Define una tarea observable. Dibuja dos secuencias de interacción y prueba una sin color o sin ratón. Separa tu predicción de los datos que faltaría recoger con personas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HCI-Design.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué permite evaluar un prototipo de papel de una pantalla de búsqueda?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La secuencia, etiquetas y comprensión de acciones. No reproduce con fidelidad el tiempo del servidor.

Practica en la terminal con `python3 estudio.py examen --tema cs-hci-design --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Diseño de sistemas interactivos](https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20sistemas%20interactivos) · System Design � · [[Def · Accesibilidad|Accesibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Prototyping techniques and tools» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Accesibilidad
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Un aviso solo rojo pierde significado sin color. Añadir texto de error identifica la causa.
>
> **Prueba** · Recorre un formulario solo con teclado y anota el orden de foco.
>
> **Lectura de contraste** · WCAG 2.2, criterios 1.4.1 y 2.1.1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Voice UI designs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [accessible interfaces](https://arxiv.org/search/?query=accessible+interfaces&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
