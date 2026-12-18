---
id: swe-9-4
tipo: unidad
titulo: Revisión y evaluación
orden: 4
procedencia: fuente
codigo: SWE 9.4
correspondencias:
- SWEBOK v4 9.4
relacionados: []
estado: sin-empezar
titulo_original: Review and Evaluation
---

# Revisión y evaluación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Gestión, procesos y modelos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 9 (Software Engineering Management), sección 9.4 "Review and Evaluation" · **Título original:** Review and Evaluation

## Temas

- Determining Satisfaction of Requirements ^t01
- Reviewing and Evaluating Performance ^t02

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[brooks-mmm|The Mythical Man-Month: Essays on Software Engineering]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 9.3 - Ejecución del proyecto]] · [[SWE 9.5 - Cierre]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué duplicar el equipo puede no reducir el tiempo de entrega a la mitad? [[brooks-mmm|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Compara el progreso anunciado con evidencia de entregas aceptadas. ¿Cómo distorsiona el indicador dividir las tareas?

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-9-4 --niveles 1`.

**Para estudiar un tema concreto** · Representa tres tareas con una dependencia y un recurso limitado. Estima plazos con y sin espera. Explica qué pierde el modelo al sumar horas individuales. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 9.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una entrega está al 90 % según su autor. ¿Qué evidencia pedirías?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Criterios de aceptación superados, demostración reproducible y riesgos o tareas concretas que faltan.

Practica en la terminal con `python3 estudio.py examen --tema swe-9-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Revisión y evaluación](https://es.wikipedia.org/wiki/Special:Search?search=Revisi%C3%B3n%20y%20evaluaci%C3%B3n) · Review and Evaluation · [[Def · Camino crítico|Camino crítico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Determining Satisfaction of Requirements» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Reviewing and Evaluating Performance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software process](https://arxiv.org/search/?query=software+process&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
