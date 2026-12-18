---
id: swe-13-4
tipo: unidad
titulo: Ingeniería de seguridad para sistemas de software
orden: 4
procedencia: fuente
codigo: SWE 13.4
correspondencias:
- SWEBOK v4 13.4
relacionados: []
estado: sin-empezar
titulo_original: Security Engineering for Software Systems
---

# Ingeniería de seguridad para sistemas de software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.4 "Security Engineering for Software Systems" · **Título original:** Security Engineering for Software Systems

## Temas

- Security Requirements ^t01
- Security Design ^t02
- Security Patterns ^t03
- Construction for Security ^t04
- Security Testing ^t05
- Vulnerability Management ^t06

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.3 - Ingeniería y procesos de seguridad]] · [[SWE 13.5 - Herramientas de seguridad del software]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Prueba sin apuntes

¿Por qué el servidor debe aplicar permisos aunque la interfaz oculte ciertas acciones?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La interfaz es una representación del estado. La decisión de acceso debe residir en el límite que controla los datos.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Ingeniería de seguridad para sistemas de software](https://es.wikipedia.org/wiki/Special:Search?search=Ingenier%C3%ADa%20de%20seguridad%20para%20sistemas%20de%20software) · Security Engineering for Software Systems · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security Requirements» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> Antes de usar un dato comprueba si cumple el contrato del dominio.
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Vulnerability Management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
