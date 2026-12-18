---
id: swe-8-1
tipo: unidad
titulo: Gestión del proceso de configuración
orden: 12
procedencia: fuente
codigo: SWE 8.1
correspondencias:
- SWEBOK v4 8.1
relacionados: []
estado: sin-empezar
titulo_original: Management of the SCM Process
---

# Gestión del proceso de configuración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.1 "Management of the SCM Process" · **Título original:** Management of the SCM Process

## Temas

- Organizational Context for SCM ^t01
- Constraints and Guidance for the SCM Process ^t02
- SCM Plan ^t03
- Monitoring of Software Configuration Management 1.5.1. SCM Measures and Measurement 1.5.2. In-Process Audits of SCM ^t04

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 7.5 - Herramientas de mantenimiento]] · [[SWE 8.2 - Identificación de la configuración]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Qué debe definir un plan de gestión de configuración antes de la primera entrega?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Elementos bajo control, responsables, identificación de versiones, revisión y forma de reconstruir una entrega.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión del proceso de configuración](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20del%20proceso%20de%20configuraci%C3%B3n) · Management of the SCM Process · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Organizational Context for SCM» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Monitoring of Software Configuration Management 1.5.1. SCM Measures and Measurement 1.5.2. In-Process Audits of SCM». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
