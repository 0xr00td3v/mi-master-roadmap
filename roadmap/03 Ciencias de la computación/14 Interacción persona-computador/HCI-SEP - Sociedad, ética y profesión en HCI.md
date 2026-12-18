---
id: cs-hci-sep
tipo: unidad
titulo: Sociedad, ética y profesión en HCI
orden: 6
procedencia: fuente
codigo: HCI-SEP
correspondencias:
- CS2023 HCI-SEP
relacionados:
- cs-hci-accountability
- cs-hci-design
- cs-hci-evaluation
- cs-hci-user
- cs-sec-foundations
- cs-sep-deia
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Society, Ethics, and the Profession
---

# Sociedad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Interacción persona-computador]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área HCI (Human-Computer Interaction), unidad HCI-SEP "Society, Ethics, and the Profession" · **Título original:** Society, Ethics, and the Profession

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Conduct a user-centered design process that is integrated into a project. ^o01
2. Identify and critique the potential impacts of a design on society and relevant communities to address such concerns as sustainability, inclusivity, safety, security, privacy, harm, and disparate impact. ^o02
3. Critique a recent example of a non-inclusive design choice, its societal implications, and propose potential design improvements. ^o03
4. Evaluating the design: Identify the implications and broader impacts of a given design. ^o04
5. Evaluate the privacy implications within a VR/AR/MR scenario. ^o05

## Temas

- Universal and user-centered design · *CS Core* ^t01
- Accountability · *CS Core* ^t02
- Accessibility and inclusive design · *CS Core* ^t03
- Evaluating the design · *CS Core* ^t04
- System design · *CS Core* ^t05
- Participatory and inclusive design processes · *KA Core* ^t06
- Evaluating the design: Implications and impacts of design: with respect to the environment, material, society, security, privacy, ethics, and broader impacts · *KA Core* ^t07
- VR/AR/MR scenarios · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-Accountability - Responsabilidad en el diseño]]
- [[HCI-Design - Diseño de sistemas interactivos]]
- [[HCI-Evaluation - Evaluación del diseño]]
- [[HCI-User - Comprender al usuario]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[norman-doet|The Design of Everyday Things]] · acceso: restringido
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HCI-Design - Diseño de sistemas interactivos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué debe percibir una persona para descubrir una acción y reconocer su resultado sin conocer la implementación? [[norman-doet|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Identifica a quienes quedaron fuera de una prueba de uso y limita la población a la que extrapolas.

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-hci-sep --niveles 1`.

**Para estudiar un tema concreto** · Define una tarea observable. Dibuja dos secuencias de interacción y prueba una sin color o sin ratón. Separa tu predicción de los datos que faltaría recoger con personas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HCI-SEP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué ofrecer rechazar y aceptar con visibilidad comparable?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Reduce presión inducida por el diseño y permite una elección informada. Comprueba que ambas acciones sean comprensibles.

Practica en la terminal con `python3 estudio.py examen --tema cs-hci-sep --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sociedad, ética y profesión en HCI](https://es.wikipedia.org/wiki/Special:Search?search=Sociedad%2C%20%C3%A9tica%20y%20profesi%C3%B3n%20en%20HCI) · Society, Ethics, and the Profession · [[Def · Accesibilidad|Accesibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Universal and user-centered design» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Accesibilidad
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Un aviso solo rojo pierde significado sin color. Añadir texto de error identifica la causa.
>
> **Prueba** · Recorre un formulario solo con teclado y anota el orden de foco.
>
> **Lectura de contraste** · WCAG 2.2, criterios 1.4.1 y 2.1.1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «VR/AR/MR scenarios». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [accessible interfaces](https://arxiv.org/search/?query=accessible+interfaces&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
