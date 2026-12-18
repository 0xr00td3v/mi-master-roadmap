---
id: swe-2-4
tipo: unidad
titulo: Evaluación de arquitecturas
orden: 4
procedencia: fuente
codigo: SWE 2.4
correspondencias:
- SWEBOK v4 2.4
relacionados: []
estado: sin-empezar
titulo_original: Software Architecture Evaluation
---

# Evaluación de arquitecturas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 2 (Software Architecture), sección 2.4 "Software Architecture Evaluation" · **Título original:** Software Architecture Evaluation

## Temas

- Goodness in Architecture ^t01
- Reasoning about Architectures ^t02
- Architecture Reviews ^t03
- Architecture Metrics ^t04

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 2.3 - Proceso de arquitectura]] · [[SWE 3.1 - Fundamentos de diseño de software]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo repartir decisiones para que cambiar una de ellas exija revisar el menor número posible de componentes? [[parnas-1972|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Define un escenario de carga y fallo. Compara dos arquitecturas manteniendo idéntica la exigencia de recuperación.

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-2-4 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja dos componentes y su contrato. Predice qué partes cambiarían ante un requisito nuevo. Cambia un límite de responsabilidad y vuelve a contar dependencias. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 2.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un cambio mejora la latencia y duplica el coste. ¿Cómo justificar aceptarlo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Compara el resultado con escenarios prioritarios, límites presupuestarios y alternativas medidas bajo las mismas condiciones.

Practica en la terminal con `python3 estudio.py examen --tema swe-2-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Evaluación de arquitecturas](https://es.wikipedia.org/wiki/Special:Search?search=Evaluaci%C3%B3n%20de%20arquitecturas) · Software Architecture Evaluation · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Goodness in Architecture» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Acoplamiento
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> Si tres pantallas leen directamente un formato de disco, renombrar un campo puede romper las tres.
>
> **Prueba** · Introduce un adaptador y compara el número de consumidores afectados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 2–3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Architecture Metrics». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
