---
id: swe-6-3
tipo: unidad
titulo: Entrega en operaciones
orden: 3
procedencia: fuente
codigo: SWE 6.3
correspondencias:
- SWEBOK v4 6.3
relacionados: []
estado: sin-empezar
titulo_original: Software Engineering Operations Delivery
---

# Entrega en operaciones

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 6 (Software Engineering Operations), sección 6.3 "Software Engineering Operations Delivery" · **Título original:** Software Engineering Operations Delivery

## Temas

- Operational Testing, Verification, and Acceptance ^t01
- Deployment/Release Engineering ^t02
- Rollback and Data Migration ^t03
- Change Management ^t04
- Problem Management ^t05

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 6.2 - Planificación de operaciones]] · [[SWE 6.4 - Control de operaciones]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Qué ventaja ofrece desplegar primero a un grupo pequeño?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Permite comparar indicadores y detener la expansión si hay regresiones. Define antes umbrales y procedimiento de reversión.

Practica en la terminal con `python3 estudio.py examen --tema swe-6-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Entrega en operaciones](https://es.wikipedia.org/wiki/Special:Search?search=Entrega%20en%20operaciones) · Software Engineering Operations Delivery · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Operational Testing, Verification, and Acceptance» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Problem Management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
