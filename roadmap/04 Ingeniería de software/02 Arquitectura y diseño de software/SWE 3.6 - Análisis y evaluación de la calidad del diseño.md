---
id: swe-3-6
tipo: unidad
titulo: Análisis y evaluación de la calidad del diseño
orden: 10
procedencia: fuente
codigo: SWE 3.6
correspondencias:
- SWEBOK v4 3.6
relacionados: []
estado: sin-empezar
titulo_original: Software Design Quality Analysis and Evaluation
---

# Análisis y evaluación de la calidad del diseño

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 3 (Software Design), sección 3.6 "Software Design Quality Analysis and Evaluation" · **Título original:** Software Design Quality Analysis and Evaluation

## Temas

- Design Reviews and Audits ^t01
- Quality Attributes ^t02
- Quality Analysis and Evaluation Techniques ^t03
- Measures and Metrics ^t04
- Verification, Validation, and Certification ^t05

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 3.5 - Estrategias y métodos de diseño]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

¿Cómo medirías si una separación de módulos mejoró la mantenibilidad?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Aplica cambios equivalentes y compara módulos tocados, esfuerzo, pruebas necesarias y regresiones, indicando los posibles sesgos.

Practica en la terminal con `python3 estudio.py examen --tema swe-3-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis y evaluación de la calidad del diseño](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20y%20evaluaci%C3%B3n%20de%20la%20calidad%20del%20dise%C3%B1o) · Software Design Quality Analysis and Evaluation · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Design Reviews and Audits» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Acoplamiento
> Cambios que se propagan entre componentes revelan dependencias.
>
> Si tres pantallas leen directamente un formato de disco, renombrar un campo puede romper las tres.
>
> **Prueba** · Introduce un adaptador y compara el número de consumidores afectados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 2–3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Verification, Validation, and Certification». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
