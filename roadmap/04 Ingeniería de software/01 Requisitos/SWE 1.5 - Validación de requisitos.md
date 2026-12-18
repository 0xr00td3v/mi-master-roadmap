---
id: swe-1-5
tipo: unidad
titulo: Validación de requisitos
orden: 5
procedencia: fuente
codigo: SWE 1.5
correspondencias:
- SWEBOK v4 1.5
relacionados: []
estado: sin-empezar
titulo_original: Requirements Validation
---

# Validación de requisitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Requisitos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 1 (Software Requirements Fundamentals), sección 1.5 "Requirements Validation" · **Título original:** Requirements Validation

## Temas

- Requirements Reviews ^t01
- Simulation and Execution ^t02
- Prototyping ^t03
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 1.4 - Especificación de requisitos]] · [[SWE 1.6 - Gestión de requisitos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué evidencia permitiría decidir si resolvimos el problema de quien lo sufre incluso antes de acordar la herramienta? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Diseña una situación donde se cumpla literalmente el documento pero falle la necesidad del usuario.

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-1-5 --niveles 1`.

**Para estudiar un tema concreto** · Transforma una frase ambigua en dos interpretaciones. Identifica quién decide y escribe una prueba de aceptación que produzca resultados distintos para cada una. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 1.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo validarías que la exportación sirve a quien edita con una hoja de cálculo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Pide importar un ejemplo con tildes, comas y campos vacíos en la herramienta real y comprobar la interpretación con el usuario.

Practica en la terminal con `python3 estudio.py examen --tema swe-1-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Validación de requisitos](https://es.wikipedia.org/wiki/Special:Search?search=Validaci%C3%B3n%20de%20requisitos) · Requirements Validation · [[Def · Criterio de aceptación|Criterio de aceptación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Requirements Reviews» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Criterio de aceptación
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> «Rápido» es ambiguo. «95 de 100 búsquedas locales terminan en 200 ms o menos» se puede medir.
>
> **Prueba** · Define volumen de datos y una prueba justo en el límite.
>
> **Lectura de contraste** · SWEBOK v4, cap. 1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Prototyping». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [requirements engineering](https://arxiv.org/search/?query=requirements+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
