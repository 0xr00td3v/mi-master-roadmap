---
id: swe-8-5
tipo: unidad
titulo: Auditoría de la configuración
orden: 16
procedencia: fuente
codigo: SWE 8.5
correspondencias:
- SWEBOK v4 8.5
relacionados: []
estado: sin-empezar
titulo_original: Software Configuration Auditing
---

# Auditoría de la configuración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.5 "Software Configuration Auditing" · **Título original:** Software Configuration Auditing

## Temas

- Software Functional Configuration Audit ^t01
- Software Physical Configuration Audit ^t02
- In-Process Audits of a Software Baseline ^t03

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 8.4 - Contabilidad del estado de la configuración]] · [[SWE 8.6 - Gestión de versiones y entrega]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

Un binario tiene la etiqueta correcta. ¿Qué comprobarías en una auditoría de configuración?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Contrasta su origen, dependencias, configuración de compilación y evidencia de construcción con la línea base aprobada.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Auditoría de la configuración](https://es.wikipedia.org/wiki/Special:Search?search=Auditor%C3%ADa%20de%20la%20configuraci%C3%B3n) · Software Configuration Auditing · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Software Functional Configuration Audit» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> Versionar configuración y dependencias facilita reconstruir una ejecución.
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «In-Process Audits of a Software Baseline». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
