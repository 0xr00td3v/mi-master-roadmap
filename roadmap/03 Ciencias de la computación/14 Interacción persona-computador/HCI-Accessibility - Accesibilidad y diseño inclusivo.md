---
id: cs-hci-accessibility
tipo: unidad
titulo: Accesibilidad y diseño inclusivo
orden: 3
procedencia: fuente
codigo: HCI-Accessibility
correspondencias:
- CS2023 HCI-Accessibility
relacionados:
- cs-ai-agents
- cs-ai-robotics
- cs-sep-deia
- cs-sep-security
- cs-spd-web
estado: sin-empezar
titulo_original: Accessibility and Inclusive Design
---

# Accesibilidad y diseño inclusivo

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Interacción persona-computador]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área HCI (Human-Computer Interaction), unidad HCI-Accessibility "Accessibility and Inclusive Design" · **Título original:** Accessibility and Inclusive Design

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify accessibility challenges faced by people with different disabilities and specify the associated accessible and assistive technologies that address them. (See also: AI-Agents, AI-Robotics) ^o01
2. Identify appropriate inclusive design approaches, such as universal design and ability-based design. ^o02
3. Identify and demonstrate understanding of software accessibility guidelines. ^o03
4. Demonstrate recognition of laws and regulations applicable to accessible design. ^o04
5. Apply inclusive frameworks to design, such as universal design and usability and ability-based design, and demonstrate accessible design of visual, voice-based, and touch-based UIs. ^o05
6. Demonstrate understanding of laws and regulations applicable to accessible design. ^o06
7. Demonstrate understanding of what is appropriate and inappropriate high level of skill during interaction with individuals from diverse populations. ^o07
8. Analyze web pages and mobile apps for current standards of accessibility. ^o08
9. Biases towards disability, race, and gender have historically, either intentionally or unintentionally, informed technology design. a. Find examples. b. Consider how those experiences (learnings?) might inform design. ^o09
10. Conceptualize user experience research to identify user needs and generate design insights. ^o10

## Temas

- Background · *CS Core* ^t01
- Techniques · *CS Core* ^t02
- Technologies · *CS Core* ^t03
- IDFs (Inclusive Design Frameworks) · *CS Core* ^t04
- Universal design · *CS Core* ^t05
- Background · *KA Core* ^t06
- Techniques · *KA Core* ^t07
- Technologies · *KA Core* ^t08
- Inclusive Design Frameworks · *KA Core* ^t09
- Background · *Non-core* ^t10
- Technologies: the Return On Investment (ROI) of inclusion · *Non-core* ^t11
- Inclusive Design Frameworks: user-sensitive inclusive design · *Non-core* ^t12
- Critical approaches to HCI (e.g., inclusivity) · *Non-core* ^t13

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Agents - Agentes y sistemas cognitivos]]
- [[AI-Robotics - Robótica]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]
- [[SPD-Web - Plataformas web]]

## Fuentes para investigar

- [[norman-doet|The Design of Everyday Things]] · acceso: restringido
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HCI-Accountability - Responsabilidad en el diseño]] · [[HCI-Evaluation - Evaluación del diseño]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué debe percibir una persona para descubrir una acción y reconocer su resultado sin conocer la implementación? [[norman-doet|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Reconstruye el orden de foco de un formulario en papel. ¿Qué información se pierde sin color o sin ratón?

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-hci-accessibility --niveles 1`.

**Para estudiar un tema concreto** · Define una tarea observable. Dibuja dos secuencias de interacción y prueba una sin color o sin ratón. Separa tu predicción de los datos que faltaría recoger con personas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HCI-Accessibility.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo verificar que un diálogo se puede cerrar sin ratón?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Recórrelo con teclado, identifica el foco, activa el cierre y comprueba que el foco vuelva a un lugar útil.

Practica en la terminal con `python3 estudio.py examen --tema cs-hci-accessibility --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Accesibilidad y diseño inclusivo](https://es.wikipedia.org/wiki/Special:Search?search=Accesibilidad%20y%20dise%C3%B1o%20inclusivo) · Accessibility and Inclusive Design · [[Def · Accesibilidad|Accesibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Background» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Accesibilidad
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Un aviso solo rojo pierde significado sin color. Añadir texto de error identifica la causa.
>
> **Prueba** · Recorre un formulario solo con teclado y anota el orden de foco.
>
> **Lectura de contraste** · WCAG 2.2, criterios 1.4.1 y 2.1.1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Critical approaches to HCI (e.g., inclusivity)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [accessible interfaces](https://arxiv.org/search/?query=accessible+interfaces&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
