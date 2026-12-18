---
id: swe-1-3
tipo: unidad
titulo: Análisis de requisitos
orden: 3
procedencia: fuente
codigo: SWE 1.3
correspondencias:
- SWEBOK v4 1.3
relacionados: []
estado: sin-empezar
titulo_original: Requirements Analysis
---

# Análisis de requisitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Requisitos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 1 (Software Requirements Fundamentals), sección 1.3 "Requirements Analysis" · **Título original:** Requirements Analysis

## Temas

- Basic Requirements Analysis ^t01
- Economics of Quality of Service Constraints ^t02
- Formal Analysis ^t03
- Addressing Conflict in Requirements ^t04
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 1.2 - Obtención de requisitos]] · [[SWE 1.4 - Especificación de requisitos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué evidencia permitiría decidir si resolvimos el problema de quien lo sufre incluso antes de acordar la herramienta? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué podría ser verdadero o falso?

Traduce dos restricciones a predicados. Encuentra una entrada que cumpla ambas o explica por qué son incompatibles.

**Si te atascas** · [[Atlas por capas#Proposición|Proposición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-1-3 --niveles 1`.

**Para estudiar un tema concreto** · Transforma una frase ambigua en dos interpretaciones. Identifica quién decide y escribe una prueba de aceptación que produzca resultados distintos para cada una. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 1.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un requisito pide borrar todos los datos y otro conservar auditorías durante un año. ¿Cómo analizar el conflicto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Identifica qué campos y obligaciones cubre cada requisito, negocia alcance y documenta excepciones y responsables.

Practica en la terminal con `python3 estudio.py examen --tema swe-1-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis de requisitos](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20de%20requisitos) · Requirements Analysis · [[Def · Criterio de aceptación|Criterio de aceptación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic Requirements Analysis» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Criterio de aceptación
> {'id': 'logica', 'nombre': 'Proposición', 'alias': ['lógica', 'proposiciones'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué podría ser verdadero o falso?', 'mecanismo': 'Fija una interpretación y las condiciones de verdad. En lógica clásica hay dos valores.', 'prueba': '¿Es «abre la puerta» una proposición?', 'contraste': 'Es una orden. «La puerta está abierta» admite una evaluación en un contexto.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Proposici%C3%B3n'}
>
> «Rápido» es ambiguo. «95 de 100 búsquedas locales terminan en 200 ms o menos» se puede medir.
>
> **Prueba** · Define volumen de datos y una prueba justo en el límite.
>
> **Lectura de contraste** · SWEBOK v4, cap. 1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Addressing Conflict in Requirements». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [requirements engineering](https://arxiv.org/search/?query=requirements+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
