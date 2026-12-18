---
id: cs-hci-evaluation
tipo: unidad
titulo: Evaluación del diseño
orden: 4
procedencia: fuente
codigo: HCI-Evaluation
correspondencias:
- CS2023 HCI-Evaluation
relacionados:
- cs-sec-foundations
- cs-sep-privacy
- cs-sep-security
estado: sin-empezar
titulo_original: Evaluating the Design
---

# Evaluación del diseño

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Interacción persona-computador]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área HCI (Human-Computer Interaction), unidad HCI-Evaluation "Evaluating the Design" · **Título original:** Evaluating the Design

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss the differences between formative and summative assessment and their role in evaluating design ^o01
2. Select appropriate formative or summative evaluation methods at different points throughout the development of a design. ^o02
3. Discuss the benefits of using both qualitative and quantitative methods for evaluation. ^o03
4. Evaluate the implications and broader impacts of a given design. ^o04
5. Plan a usability evaluation for a given user interface, and justify its study goals, hypothesis design, and study design. ^o05
6. Conduct a usability evaluation of a given user interface and draw defensible conclusions given the study design. ^o06
7. Select and run appropriate statistical tests on provided study data to test for significance in the results. ^o07
8. Pre-register a study design, with planned statistical tests. ^o08

## Temas

- Methods for evaluation with users · *CS Core* ^t01
- Methods for evaluation with users · *KA Core* ^t02
- Study planning · *KA Core* ^t03
- Implications and impacts of design with respect to the environment, material, society, security, privacy, ethics, and broader impacts. · *KA Core* ^t04
- Techniques and tools for quantitative analysis · *Non-core* ^t05
- Data management · *Non-core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Foundations - Seguridad fundamental]]
- [[SEP-Privacy - Privacidad y libertades civiles]]
- [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]]

## Fuentes para investigar

- [[norman-doet|The Design of Everyday Things]] · acceso: restringido
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HCI-Accessibility - Accesibilidad y diseño inclusivo]] · [[HCI-Design - Diseño de sistemas interactivos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué debe percibir una persona para descubrir una acción y reconocer su resultado sin conocer la implementación? [[norman-doet|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Define éxito antes de probar una interfaz. ¿Qué diferencia hay entre acabar deprisa y alcanzar el objetivo correcto?

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-hci-evaluation --niveles 1`.

**Para estudiar un tema concreto** · Define una tarea observable. Dibuja dos secuencias de interacción y prueba una sin color o sin ratón. Separa tu predicción de los datos que faltaría recoger con personas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HCI-Evaluation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Cinco de ocho personas terminan una tarea. ¿Cuál es la tasa observada y qué no puedes concluir?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Es 62,5 %. Sin revisar selección y tamaño de muestra no se puede generalizar a toda la población.

Practica en la terminal con `python3 estudio.py examen --tema cs-hci-evaluation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Evaluación del diseño](https://es.wikipedia.org/wiki/Special:Search?search=Evaluaci%C3%B3n%20del%20dise%C3%B1o) · Evaluating the Design · [[Def · Accesibilidad|Accesibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Methods for evaluation with users» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Accesibilidad
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> Un aviso solo rojo pierde significado sin color. Añadir texto de error identifica la causa.
>
> **Prueba** · Recorre un formulario solo con teclado y anota el orden de foco.
>
> **Lectura de contraste** · WCAG 2.2, criterios 1.4.1 y 2.1.1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Data management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [accessible interfaces](https://arxiv.org/search/?query=accessible+interfaces&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
