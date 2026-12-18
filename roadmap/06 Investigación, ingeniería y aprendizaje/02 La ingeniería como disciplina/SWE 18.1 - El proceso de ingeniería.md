---
id: swe-18-1
tipo: unidad
titulo: El proceso de ingeniería
orden: 1
procedencia: fuente
codigo: SWE 18.1
correspondencias:
- SWEBOK v4 18.1
relacionados: []
estado: sin-empezar
titulo_original: The Engineering Process
---

# El proceso de ingeniería

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[La ingeniería como disciplina]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.1 "The Engineering Process" · **Título original:** The Engineering Process

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Descomposición de necesidades en restricciones medibles ^t01
- Comparación de alternativas mediante un prototipo ^t02

## Fuentes para investigar

- [[dym-2005|Engineering Design Thinking, Teaching, and Learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.2 - Diseño en ingeniería]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo elegir entre soluciones funcionales cuando fiabilidad, coste y tiempo apuntan en direcciones distintas? [[dym-2005|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Distingue problema, restricciones y solución. Retira una restricción y explica qué alternativa antes inviable aparece.

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-1 --niveles 1`.

**Para estudiar un tema concreto** · Explicita objetivo, restricciones y margen de error. Compara dos diseños bajo la misma carga y muestra una condición en que cambie tu preferencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué pasos unen una necesidad de bajo consumo con la aceptación de un prototipo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Fijar presupuesto y condiciones, comparar alternativas, medir un prototipo y contrastar resultados con el umbral.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [El proceso de ingeniería](https://es.wikipedia.org/wiki/Special:Search?search=El%20proceso%20de%20ingenier%C3%ADa) · The Engineering Process · [[Def · Restricción de diseño|Restricción de diseño]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Descomposición de necesidades en restricciones medibles» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Restricción de diseño
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Un búfer de 512 bytes no cabe en un presupuesto libre de 384 aunque mejore la velocidad.
>
> **Prueba** · Diseña dos alternativas y justifica cuál conserva margen de memoria.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[04 · Punteros y reserva]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Comparación de alternativas mediante un prototipo». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems engineering](https://arxiv.org/search/?query=systems+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
