---
id: swe-18-2
tipo: unidad
titulo: Diseño en ingeniería
orden: 2
procedencia: fuente
codigo: SWE 18.2
correspondencias:
- SWEBOK v4 18.2
relacionados: []
estado: sin-empezar
titulo_original: Engineering Design
---

# Diseño en ingeniería

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[La ingeniería como disciplina]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.2 "Engineering Design" · **Título original:** Engineering Design

## Temas

- Engineering Design in Engineering Education ^t01
- Design as a Problem-Solving Activity ^t02

## Fuentes para investigar

- [[dym-2005|Engineering Design Thinking, Teaching, and Learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.1 - El proceso de ingeniería]] · [[SWE 18.3 - Abstracción y encapsulación]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo elegir entre soluciones funcionales cuando fiabilidad, coste y tiempo apuntan en direcciones distintas? [[dym-2005|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Traduce una preferencia ambigua en un criterio observable. Encuentra una solución que cumpla la letra y falle en intención.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-2 --niveles 1`.

**Para estudiar un tema concreto** · Explicita objetivo, restricciones y margen de error. Compara dos diseños bajo la misma carga y muestra una condición en que cambie tu preferencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos diseños satisfacen el límite de memoria. ¿Qué otra dimensión usarías para elegir y por qué?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Por ejemplo tiempo máximo de respuesta si hay plazos. Compáralos bajo las mismas entradas y explicita tu prioridad.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Diseño en ingeniería](https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20en%20ingenier%C3%ADa) · Engineering Design · [[Def · Restricción de diseño|Restricción de diseño]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Engineering Design in Engineering Education» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Restricción de diseño
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Un búfer de 512 bytes no cabe en un presupuesto libre de 384 aunque mejore la velocidad.
>
> **Prueba** · Diseña dos alternativas y justifica cuál conserva margen de memoria.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[04 · Punteros y reserva]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Design as a Problem-Solving Activity». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems engineering](https://arxiv.org/search/?query=systems+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
