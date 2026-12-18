---
id: swe-8-4
tipo: unidad
titulo: Contabilidad del estado de la configuración
orden: 15
procedencia: fuente
codigo: SWE 8.4
correspondencias:
- SWEBOK v4 8.4
relacionados: []
estado: sin-empezar
titulo_original: Software Configuration Status Accounting
---

# Contabilidad del estado de la configuración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.4 "Software Configuration Status Accounting" · **Título original:** Software Configuration Status Accounting

## Temas

- Software Configuration Status Information ^t01
- Software Configuration Status Reporting ^t02

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 8.3 - Control de cambios]] · [[SWE 8.5 - Auditoría de la configuración]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Cómo responder qué correcciones incluye una entrega?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Relaciona solicitudes aprobadas, commits incorporados, estado de pruebas y versión publicada.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Contabilidad del estado de la configuración](https://es.wikipedia.org/wiki/Special:Search?search=Contabilidad%20del%20estado%20de%20la%20configuraci%C3%B3n) · Software Configuration Status Accounting · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Software Configuration Status Information» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Software Configuration Status Reporting». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
