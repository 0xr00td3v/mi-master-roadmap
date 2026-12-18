---
id: swe-1-4
tipo: unidad
titulo: Especificación de requisitos
orden: 4
procedencia: fuente
codigo: SWE 1.4
correspondencias:
- SWEBOK v4 1.4
relacionados: []
estado: sin-empezar
titulo_original: Requirements Specification
---

# Especificación de requisitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Requisitos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 1 (Software Requirements Fundamentals), sección 1.4 "Requirements Specification" · **Título original:** Requirements Specification

## Temas

- Unstructured Natural Language Requirements Specification ^t01
- Structured Natural Language Requirements Specification ^t02
- Acceptance Criteria-Based Requirements Specification ^t03
- Model-Based Requirements Specification ^t04
- Additional Attributes of Requirement ^t05
- Incremental and Comprehensive Requirements Specification ^t06
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 1.3 - Análisis de requisitos]] · [[SWE 1.5 - Validación de requisitos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué evidencia permitiría decidir si resolvimos el problema de quien lo sufre incluso antes de acordar la herramienta? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Convierte «siempre disponible» en una ventana temporal y una medida. ¿Qué exclusiones cambiarían la conclusión?

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-1-4 --niveles 1`.

**Para estudiar un tema concreto** · Transforma una frase ambigua en dos interpretaciones. Identifica quién decide y escribe una prueba de aceptación que produzca resultados distintos para cada una. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 1.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Reescribe «la búsqueda es rápida» como requisito medible.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Por ejemplo, en un equipo definido con mil notas, al menos 95 de 100 consultas del conjunto de referencia terminan en 200 ms o menos.

Practica en la terminal con `python3 estudio.py examen --tema swe-1-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Especificación de requisitos](https://es.wikipedia.org/wiki/Special:Search?search=Especificaci%C3%B3n%20de%20requisitos) · Requirements Specification · [[Def · Criterio de aceptación|Criterio de aceptación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Unstructured Natural Language Requirements Specification» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Criterio de aceptación
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> «Rápido» es ambiguo. «95 de 100 búsquedas locales terminan en 200 ms o menos» se puede medir.
>
> **Prueba** · Define volumen de datos y una prueba justo en el límite.
>
> **Lectura de contraste** · SWEBOK v4, cap. 1. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Incremental and Comprehensive Requirements Specification». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [requirements engineering](https://arxiv.org/search/?query=requirements+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
