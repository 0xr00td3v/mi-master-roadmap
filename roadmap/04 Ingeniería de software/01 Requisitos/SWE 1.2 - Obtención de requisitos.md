---
id: swe-1-2
tipo: unidad
titulo: Obtención de requisitos
orden: 2
procedencia: fuente
codigo: SWE 1.2
correspondencias:
- SWEBOK v4 1.2
relacionados: []
estado: sin-empezar
titulo_original: Requirements Elicitation
---

# Obtención de requisitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Requisitos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 1 (Software Requirements Fundamentals), sección 1.2 "Requirements Elicitation" · **Título original:** Requirements Elicitation

## Temas

- Requirements Sources ^t01
- Common Requirements Elicitation Techniques ^t02
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 1.1 - Fundamentos de requisitos]] · [[SWE 1.3 - Análisis de requisitos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué evidencia permitiría decidir si resolvimos el problema de quien lo sufre incluso antes de acordar la herramienta? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué respalda una afirmación?

Compara una entrevista y una observación directa de la misma tarea. ¿Qué supuesto revisarías si discrepan?

**Si te atascas** · [[Atlas por capas#Evidencia|Evidencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-1-2 --niveles 1`.

**Para estudiar un tema concreto** · Transforma una frase ambigua en dos interpretaciones. Identifica quién decide y escribe una prueba de aceptación que produzca resultados distintos para cada una. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 1.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué pedirías a un docente que solicita una pantalla «más intuitiva»?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Que muestre una tarea real, los pasos donde se equivoca y cómo reconoce el éxito. Convierte la observación en criterio verificable.

Practica en la terminal con `python3 estudio.py examen --tema swe-1-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Obtención de requisitos](https://es.wikipedia.org/wiki/Special:Search?search=Obtenci%C3%B3n%20de%20requisitos) · Requirements Elicitation · [[Def · Criterio de aceptación|Criterio de aceptación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Requirements Sources» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Criterio de aceptación
> {'id': 'evidencia', 'nombre': 'Evidencia', 'alias': ['epistemología'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué respalda una afirmación?', 'mecanismo': 'Conserva procedencia, observación y paso inferencial por separado.', 'prueba': '¿Dos artículos que citan el mismo ensayo son dos ensayos?', 'contraste': 'Ambos dependen de una misma medición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Evidencia'}
>
> «Rápido» es ambiguo. «95 de 100 búsquedas locales terminan en 200 ms o menos» se puede medir.
>
> **Prueba** · Define volumen de datos y una prueba justo en el límite.
>
> **Lectura de contraste** · SWEBOK v4, cap. 1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Common Requirements Elicitation Techniques». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [requirements engineering](https://arxiv.org/search/?query=requirements+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
