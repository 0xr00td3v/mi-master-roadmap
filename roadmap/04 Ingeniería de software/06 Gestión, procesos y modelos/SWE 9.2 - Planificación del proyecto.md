---
id: swe-9-2
tipo: unidad
titulo: Planificación del proyecto
orden: 2
procedencia: fuente
codigo: SWE 9.2
correspondencias:
- SWEBOK v4 9.2
relacionados: []
estado: sin-empezar
titulo_original: Software Project Planning
---

# Planificación del proyecto

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Gestión, procesos y modelos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 9 (Software Engineering Management), sección 9.2 "Software Project Planning" · **Título original:** Software Project Planning

## Temas

- Process Planning ^t01
- Determine Deliverables ^t02
- Effort, Schedule, and Cost Estimation ^t03
- Resource Allocation ^t04
- Risk Management ^t05
- Quality Management ^t06
- Plan Management ^t07

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[brooks-mmm|The Mythical Man-Month: Essays on Software Engineering]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 9.1 - Inicio y definición del alcance]] · [[SWE 9.3 - Ejecución del proyecto]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué duplicar el equipo puede no reducir el tiempo de entrega a la mitad? [[brooks-mmm|Lectura de contexto]]

**Idea de base** · ¿Qué espera realmente un usuario?

Dibuja dos cadenas de tareas simultáneas. Acorta la menor y demuestra por qué la fecha final puede quedar igual.

**Si te atascas** · [[Atlas por capas#Latencia|Latencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-9-2 --niveles 1`.

**Para estudiar un tema concreto** · Representa tres tareas con una dependencia y un recurso limitado. Estima plazos con y sin espera. Explica qué pierde el modelo al sumar horas individuales. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 9.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos tareas de tres días requieren a la misma persona a jornada completa. ¿Pueden acabar en tres días solo porque son independientes?

> [!tip]- Contrasta tu respuesta después de intentarlo
> No con esa capacidad. La restricción de recurso exige seis jornadas o una reasignación.

Practica en la terminal con `python3 estudio.py examen --tema swe-9-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Planificación del proyecto](https://es.wikipedia.org/wiki/Special:Search?search=Planificaci%C3%B3n%20del%20proyecto) · Software Project Planning · [[Def · Camino crítico|Camino crítico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Process Planning» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Camino crítico
> {'id': 'tiempo', 'nombre': 'Latencia', 'alias': ['rendimiento', 'tiempo de respuesta'], 'base': ['medida'], 'ayuda': ['datos'], 'debajo': ['medida'], 'problema': '¿Qué espera realmente un usuario?', 'mecanismo': 'Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.', 'prueba': '¿Duplicar trabajadores reduce a la mitad cada espera?', 'contraste': 'Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Latencia'}
>
> Dos tareas paralelas de 3 y 5 días seguidas por una de 2 requieren al menos 7 días.
>
> **Prueba** · Dibuja el grafo y calcula qué reducción cambia la fecha final.
>
> **Lectura de contraste** · SWEBOK v4, caps. 9–11. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Plan Management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software process](https://arxiv.org/search/?query=software+process&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
