---
id: swe-8-7
tipo: unidad
titulo: Herramientas de gestión de la configuración
orden: 18
procedencia: fuente
codigo: SWE 8.7
correspondencias:
- SWEBOK v4 8.7
relacionados: []
estado: sin-empezar
titulo_original: Software Configuration Management Tools
---

# Herramientas de gestión de la configuración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 8 (Software Configuration Management), sección 8.7 "Software Configuration Management Tools" · **Título original:** Software Configuration Management Tools

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Control de versiones y etiquetado de entregas ^t01
- Reproducción de una compilación con dependencias fijadas ^t02

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 8.6 - Gestión de versiones y entrega]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿Qué estructura representa una jerarquía sin ciclos?

Dibuja dos ramas que comparten historial. ¿Por qué un commit con dos padres obliga a generalizar de árbol a grafo?

**Si te atascas** · [[Atlas por capas#Árbol|Árbol]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-8-7 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 8.7.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia hay entre una rama de desarrollo y una etiqueta de versión en Git?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La rama avanza con nuevos commits. Una etiqueta suele mantenerse fija para identificar una entrega.

Practica en la terminal con `python3 estudio.py examen --tema swe-8-7 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de gestión de la configuración](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20gesti%C3%B3n%20de%20la%20configuraci%C3%B3n) · Software Configuration Management Tools · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Control de versiones y etiquetado de entregas» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'arbol', 'nombre': 'Árbol', 'alias': ['árboles', 'estructura de datos'], 'base': ['grafo'], 'ayuda': ['orden'], 'debajo': ['grafo'], 'problema': '¿Qué estructura representa una jerarquía sin ciclos?', 'mecanismo': 'En un árbol no dirigido conexo y sin ciclos existe un camino simple único entre dos vértices.', 'prueba': '¿Qué crea una arista nueva entre vértices distintos que no eran vecinos?', 'contraste': 'Un ciclo al sumarla al camino anterior.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81rbol'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Reproducción de una compilación con dependencias fijadas». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
