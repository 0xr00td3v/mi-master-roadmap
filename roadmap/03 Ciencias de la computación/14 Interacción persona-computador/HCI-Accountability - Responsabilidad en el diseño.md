---
id: cs-hci-accountability
tipo: unidad
titulo: Responsabilidad en el diseño
orden: 2
procedencia: fuente
codigo: HCI-Accountability
correspondencias:
- CS2023 HCI-Accountability
relacionados:
- cs-ai-sep
- cs-sec-foundations
- cs-sep-communication
- cs-sep-context
- cs-sep-deia
- cs-sep-security
- cs-sep-sustainability
estado: sin-empezar
titulo_original: Accountability and Responsibility in Design
---

# Responsabilidad en el diseño

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Interacción persona-computador]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área HCI (Human-Computer Interaction), unidad HCI-Accountability "Accountability and Responsibility in Design" · **Título original:** Accountability and Responsibility in Design

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify and critique the potential impacts of a design on society and relevant communities to address such concerns as sustainability, inclusivity, safety, security, privacy, harm, and disparate impact. ^o01
2. Identify the potential human factor elements in a design. ^o02
3. Identify and understand direct and indirect stakeholders. ^o03
4. Develop scenarios that consider the entire lifespan of a design, beyond the immediately planned uses that anticipate direct and indirect stakeholders. ^o04
5. Identify and critique the potential factors in a design that impact direct and indirect stakeholders and broader society (e.g., transparency, sustainability of the system, trust, artificial intelligence). ^o05
6. Assess the persuasive content of a design and its intent relative to user interests. ^o06
7. Critique the outcomes of a design given its intent. ^o07
8. Understand the impact of design decisions. ^o08

## Temas

- Design impact · *CS Core* ^t01
- Ethics in design methods and solutions · *CS Core* ^t02
- Requirements in design · *CS Core* ^t03
- Value-sensitive design · *KA Core* ^t04
- Persuasion through design · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-SEP - Aplicaciones e impacto social]]
- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Communication - Comunicación]]
- [[SEP-Context - Contexto social]]
- [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]
- [[SEP-Sustainability - Sostenibilidad]]

## Fuentes para investigar

- [[norman-doet|The Design of Everyday Things]] · acceso: restringido
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HCI-User - Comprender al usuario]] · [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué debe percibir una persona para descubrir una acción y reconocer su resultado sin conocer la implementación? [[norman-doet|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Dibuja dos recorridos para aceptar y retirar una preferencia. Cuenta pasos y justifica cualquier asimetría.

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-hci-accountability --niveles 1`.

**Para estudiar un tema concreto** · Define una tarea observable. Dibuja dos secuencias de interacción y prueba una sin color o sin ratón. Separa tu predicción de los datos que faltaría recoger con personas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HCI-Accountability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué incluir una vía para revisar una decisión automática?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Permite corregir errores, identificar responsables y conservar trazabilidad de cambios sin exponer datos innecesarios.

Practica en la terminal con `python3 estudio.py examen --tema cs-hci-accountability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Responsabilidad en el diseño](https://es.wikipedia.org/wiki/Special:Search?search=Responsabilidad%20en%20el%20dise%C3%B1o) · Accountability and Responsibility in Design · [[Def · Accesibilidad|Accesibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Design impact» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Persuasion through design». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [accessible interfaces](https://arxiv.org/search/?query=accessible+interfaces&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
