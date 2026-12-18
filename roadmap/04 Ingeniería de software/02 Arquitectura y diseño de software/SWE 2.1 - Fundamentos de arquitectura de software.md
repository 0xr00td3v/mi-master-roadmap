---
id: swe-2-1
tipo: unidad
titulo: Fundamentos de arquitectura de software
orden: 1
procedencia: fuente
codigo: SWE 2.1
correspondencias:
- SWEBOK v4 2.1
relacionados: []
estado: sin-empezar
titulo_original: Software Architecture Fundamentals
---

# Fundamentos de arquitectura de software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 2 (Software Architecture), sección 2.1 "Software Architecture Fundamentals" · **Título original:** Software Architecture Fundamentals

## Temas

- The Senses of "Architecture" ^t01
- Stakeholders and Concerns ^t02
- Uses of Architecture ^t03

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 2.2 - Descripción de arquitecturas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

¿Por qué separar persistencia y presentación en el planificador?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Permite cambiar de JSON a otra representación sin modificar la vista si se conserva el contrato de acceso.

Practica en la terminal con `python3 estudio.py examen --tema swe-2-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de arquitectura de software](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20arquitectura%20de%20software) · Software Architecture Fundamentals · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «The Senses of "Architecture"» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Uses of Architecture». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
