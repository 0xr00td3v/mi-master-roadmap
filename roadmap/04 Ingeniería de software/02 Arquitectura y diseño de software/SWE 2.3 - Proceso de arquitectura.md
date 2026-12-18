---
id: swe-2-3
tipo: unidad
titulo: Proceso de arquitectura
orden: 3
procedencia: fuente
codigo: SWE 2.3
correspondencias:
- SWEBOK v4 2.3
relacionados: []
estado: sin-empezar
titulo_original: Software Architecture Process
---

# Proceso de arquitectura

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 2 (Software Architecture), sección 2.3 "Software Architecture Process" · **Título original:** Software Architecture Process

## Temas

- Architecture in Context 3.1.1. Relation of Architecture to Design ^t01
- Architectural Design 3.2.1. Architecture Analysis 3.2.2. Architecture Synthesis 3.2.3. Architecture Evaluation ^t02
- Architecture Practices, Methods, and Tactics ^t03
- Architecting in the Large ^t04

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 2.2 - Descripción de arquitecturas]] · [[SWE 2.4 - Evaluación de arquitecturas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Prueba sin apuntes

Antes de dividir un servicio, ¿qué incertidumbre resolverías con un prototipo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Mide si el componente requiere escala independiente y cuánto cuestan las llamadas adicionales a igual carga.

Practica en la terminal con `python3 estudio.py examen --tema swe-2-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Proceso de arquitectura](https://es.wikipedia.org/wiki/Special:Search?search=Proceso%20de%20arquitectura) · Software Architecture Process · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Architecture in Context 3.1.1. Relation of Architecture to Design» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Architecting in the Large». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
