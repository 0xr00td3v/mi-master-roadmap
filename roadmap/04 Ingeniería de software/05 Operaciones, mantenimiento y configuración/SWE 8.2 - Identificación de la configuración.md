---
id: swe-8-2
tipo: unidad
titulo: Identificación de la configuración
orden: 13
procedencia: fuente
codigo: SWE 8.2
correspondencias:
- SWEBOK v4 8.2
relacionados: []
estado: sin-empezar
titulo_original: Software Configuration Identification
---

# Identificación de la configuración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.2 "Software Configuration Identification" · **Título original:** Software Configuration Identification

## Temas

- Identifying Items to Be Controlled 2.1.1. Software Configuration 2.1.2. Software Configuration Item ^t01
- Configuration Item Identifiers and Attributes ^t02
- Baseline Identification ^t03
- Baseline Attributes ^t04
- Relationships Scheme Definition ^t05
- Software Libraries ^t06

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 8.1 - Gestión del proceso de configuración]] · [[SWE 8.3 - Control de cambios]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿Qué dos cosas estamos tratando como la misma?

Compara dos compilaciones del mismo código con dependencias distintas. ¿Qué identifica un artefacto reproducible?

**Si te atascas** · [[Atlas por capas#Objeto|Objeto]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-8-2 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 8.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué el nombre final.zip identifica mal un producto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Es reutilizable y ambiguo. Registra versión, commit, procedencia y una huella de integridad.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Identificación de la configuración](https://es.wikipedia.org/wiki/Special:Search?search=Identificaci%C3%B3n%20de%20la%20configuraci%C3%B3n) · Software Configuration Identification · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Identifying Items to Be Controlled 2.1.1. Software Configuration 2.1.2. Software Configuration Item» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'objeto', 'nombre': 'Objeto', 'alias': ['identidad', 'ontología', 'objeto de estudio'], 'base': [], 'ayuda': [], 'debajo': [], 'problema': '¿Qué dos cosas estamos tratando como la misma?', 'mecanismo': 'Fija qué propiedades importan para la pregunta y qué cambios conservan la identidad.', 'prueba': '¿Dos copias de una foto son una o dos?', 'contraste': 'Pueden ser dos archivos con el mismo contenido. Explicita el criterio.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Objeto'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Software Libraries». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
