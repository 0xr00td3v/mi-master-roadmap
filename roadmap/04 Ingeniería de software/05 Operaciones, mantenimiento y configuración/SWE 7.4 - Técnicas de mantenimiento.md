---
id: swe-7-4
tipo: unidad
titulo: Técnicas de mantenimiento
orden: 10
procedencia: fuente
codigo: SWE 7.4
correspondencias:
- SWEBOK v4 7.4
relacionados: []
estado: sin-empezar
titulo_original: Software Maintenance Techniques
---

# Técnicas de mantenimiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 7 (Software Maintenance), sección 7.4 "Software Maintenance Techniques" · **Título original:** Software Maintenance Techniques

## Temas

- Program Comprehension ^t01
- Software Reengineering ^t02
- Reverse Engineering ^t03
- Continuous Integration, Delivery, Testing, and Deployment ^t04
- Visualizing Maintenance ^t05

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 7.3 - Procesos de mantenimiento]] · [[SWE 7.5 - Herramientas de mantenimiento]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿Qué sigue siendo cierto tras cada paso?

Antes de refactorizar enumera comportamientos que deben permanecer iguales, incluidos los errores visibles.

**Si te atascas** · [[Atlas por capas#Invariante|Invariante]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-7-4 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 7.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo distinguir una refactorización de un cambio funcional?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La primera preserva el comportamiento externo acordado. Compara entradas y salidas antes y después.

Practica en la terminal con `python3 estudio.py examen --tema swe-7-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Técnicas de mantenimiento](https://es.wikipedia.org/wiki/Special:Search?search=T%C3%A9cnicas%20de%20mantenimiento) · Software Maintenance Techniques · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Program Comprehension» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'invariante', 'nombre': 'Invariante', 'alias': ['invariante de bucle'], 'base': ['prueba', 'algoritmo'], 'ayuda': [], 'debajo': ['prueba'], 'problema': '¿Qué sigue siendo cierto tras cada paso?', 'mecanismo': 'Establece la propiedad inicial y comprueba su conservación. Añade una razón separada para terminar.', 'prueba': '¿Mantener x positivo demuestra que el bucle terminará?', 'contraste': 'No. Repetir x=1 lo conserva indefinidamente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Invariante'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Visualizing Maintenance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
