---
id: swe-1-1
tipo: unidad
titulo: Fundamentos de requisitos
orden: 1
procedencia: fuente
codigo: SWE 1.1
correspondencias:
- SWEBOK v4 1.1
relacionados: []
estado: sin-empezar
titulo_original: Software Requirements Fundamentals
---

# Fundamentos de requisitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Requisitos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 1 (Software Requirements Fundamentals), sección 1.1 "Software Requirements Fundamentals" · **Título original:** Software Requirements Fundamentals

## Temas

- Definition of a Software Requirement ^t01
- Categories of Software Requirements ^t02
- Software Product Requirements and Software Project Requirements ^t03
- Functional Requirements ^t04
- Nonfunctional Requirements ^t05
- Technology Constraints ^t06
- Quality of Service Constraints ^t07
- Why Categorize Requirements This Way? ^t08
- System Requirements and Software Requirements ^t09
- Derived Requirements ^t10
- Software Requirements Activities ^t11
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 1.2 - Obtención de requisitos]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué evidencia permitiría decidir si resolvimos el problema de quien lo sufre incluso antes de acordar la herramienta? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Separa una necesidad del mecanismo propuesto para satisfacerla. Imagina dos diseños que permitan la misma prueba final.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-1-1 --niveles 1`.

**Para estudiar un tema concreto** · Transforma una frase ambigua en dos interpretaciones. Identifica quién decide y escribe una prueba de aceptación que produzca resultados distintos para cada una. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 1.1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Distingue «exportar notas» de «exportar 500 notas en menos de cinco segundos».

> [!tip]- Contrasta tu respuesta después de intentarlo
> El primero describe una función. El segundo añade una condición medible de rendimiento que necesita un entorno definido.

Practica en la terminal con `python3 estudio.py examen --tema swe-1-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de requisitos](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20requisitos) · Software Requirements Fundamentals · [[Def · Criterio de aceptación|Criterio de aceptación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Definition of a Software Requirement» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Software Requirements Activities». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [requirements engineering](https://arxiv.org/search/?query=requirements+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
