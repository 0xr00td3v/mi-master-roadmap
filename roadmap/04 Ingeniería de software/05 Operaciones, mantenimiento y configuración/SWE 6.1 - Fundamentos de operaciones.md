---
id: swe-6-1
tipo: unidad
titulo: Fundamentos de operaciones
orden: 1
procedencia: fuente
codigo: SWE 6.1
correspondencias:
- SWEBOK v4 6.1
relacionados: []
estado: sin-empezar
titulo_original: Software Engineering Operations Fundamentals
---

# Fundamentos de operaciones

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 6 (Software Engineering Operations), sección 6.1 "Software Engineering Operations Fundamentals" · **Título original:** Software Engineering Operations Fundamentals

## Temas

- Definition of Software Engineering Operations ^t01
- Software Engineering Operations Processes ^t02
- Software Installation ^t03
- Scripting and Automating ^t04
- Effective Testing and Troubleshooting ^t05
- Performance, Reliability and Load Balancing ^t06

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Pro Git (2nd edition)*, cap. 2: [Git Basics](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository)
- *Pro Git (2nd edition)*, cap. 3: [Git Branching](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)
- *Pro Git (2nd edition)*, cap. 5: [Distributed Git](https://git-scm.com/book/en/v2/Distributed-Git-Distributed-Workflows)

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 6.2 - Planificación de operaciones]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Qué tres datos necesita alguien que recibe una alerta de servicio?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Síntoma e impacto, primera comprobación segura y ruta de escalado con responsable.

Practica en la terminal con `python3 estudio.py examen --tema swe-6-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de operaciones](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20operaciones) · Software Engineering Operations Fundamentals · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Definition of Software Engineering Operations» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Performance, Reliability and Load Balancing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
