---
id: swe-9-6
tipo: unidad
titulo: Medición en ingeniería de software
orden: 6
procedencia: fuente
codigo: SWE 9.6
correspondencias:
- SWEBOK v4 9.6
relacionados: []
estado: sin-empezar
titulo_original: Software Engineering Measurement
---

# Medición en ingeniería de software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Gestión, procesos y modelos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 9 (Software Engineering Management), sección 9.6 "Software Engineering Measurement" · **Título original:** Software Engineering Measurement

## Temas

- Establish and Sustain Measurement Commitment ^t01
- Plan the Measurement Process ^t02
- Perform the Measurement Process ^t03
- Evaluate Measurement ^t04

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[brooks-mmm|The Mythical Man-Month: Essays on Software Engineering]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 9.5 - Cierre]] · [[SWE 9.7 - Herramientas de gestión]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué duplicar el equipo puede no reducir el tiempo de entrega a la mitad? [[brooks-mmm|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Define unidad, escala y propósito de una métrica. ¿Tiene sentido duplicar una puntuación ordinal y hablar de doble calidad?

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-9-6 --niveles 1`.

**Para estudiar un tema concreto** · Representa tres tareas con una dependencia y un recurso limitado. Estima plazos con y sin espera. Explica qué pierde el modelo al sumar horas individuales. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 9.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuál es el tiempo de ciclo si una tarea comienza el día 2 a las 9 y termina el día 5 a las 9 sin excluir fines de semana?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 72 horas de calendario. El esfuerzo efectivo de trabajo puede ser distinto.

Practica en la terminal con `python3 estudio.py examen --tema swe-9-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Medición en ingeniería de software](https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n%20en%20ingenier%C3%ADa%20de%20software) · Software Engineering Measurement · [[Def · Camino crítico|Camino crítico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Establish and Sustain Measurement Commitment» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Camino crítico
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Dos tareas paralelas de 3 y 5 días seguidas por una de 2 requieren al menos 7 días.
>
> **Prueba** · Dibuja el grafo y calcula qué reducción cambia la fecha final.
>
> **Lectura de contraste** · SWEBOK v4, caps. 9–11. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Evaluate Measurement». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software process](https://arxiv.org/search/?query=software+process&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
