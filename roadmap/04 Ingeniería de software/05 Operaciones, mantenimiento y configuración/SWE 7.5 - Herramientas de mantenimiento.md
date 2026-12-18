---
id: swe-7-5
tipo: unidad
titulo: Herramientas de mantenimiento
orden: 11
procedencia: fuente
codigo: SWE 7.5
correspondencias:
- SWEBOK v4 7.5
relacionados: []
estado: sin-empezar
titulo_original: Software Maintenance Tools
---

# Herramientas de mantenimiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 7 (Software Maintenance), sección 7.5 "Software Maintenance Tools" · **Título original:** Software Maintenance Tools

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Análisis de impacto mediante el grafo de dependencias ^t01
- Comparación de versiones para localizar una regresión ^t02

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 7.4 - Técnicas de mantenimiento]] · [[SWE 8.1 - Gestión del proceso de configuración]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir lo que se dijo entonces de una lectura posterior?

Reconstruye una decisión mediante historial y pruebas. ¿Por qué la última persona en editar una línea quizá no tomó la decisión?

**Si te atascas** · [[Atlas por capas#Fuente primaria|Fuente primaria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-7-5 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 7.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Sabes que una versión antigua funciona y la actual falla. ¿Qué requiere usar una búsqueda binaria en el historial?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Un criterio reproducible para clasificar revisiones intermedias y un intervalo adecuado. Los fallos intermitentes dificultan localizar la transición.

Practica en la terminal con `python3 estudio.py examen --tema swe-7-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de mantenimiento](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20mantenimiento) · Software Maintenance Tools · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Análisis de impacto mediante el grafo de dependencias» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'historica', 'nombre': 'Fuente primaria', 'alias': ['historia', 'fuentes primarias'], 'base': ['evidencia'], 'ayuda': [], 'debajo': ['evidencia'], 'problema': '¿Cómo distinguir lo que se dijo entonces de una lectura posterior?', 'mecanismo': 'Identifica fecha, autoría, destinatario y contexto. Una fuente es primaria respecto a una pregunta concreta.', 'prueba': '¿Una patente demuestra adopción comercial?', 'contraste': 'Documenta una reivindicación registrada. La adopción requiere otra evidencia.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fuente%20primaria'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Comparación de versiones para localizar una regresión». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
