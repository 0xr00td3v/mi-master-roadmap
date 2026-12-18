---
id: swe-12-3
tipo: unidad
titulo: Aseguramiento de la calidad
orden: 11
procedencia: fuente
codigo: SWE 12.3
correspondencias:
- SWEBOK v4 12.3
relacionados: []
estado: sin-empezar
titulo_original: Software Quality Assurance Process
---

# Aseguramiento de la calidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 12 (Software Quality), sección 12.3 "Software Quality Assurance Process" · **Título original:** Software Quality Assurance Process

## Temas

- Prepare for Quality Assurance ^t01
- Perform Process Assurance ^t02
- Perform Product Assurance ^t03

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 12.2 - Gestión de la calidad]] · [[SWE 12.4 - Herramientas de calidad]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Cómo mostrarías que se revisaron todas las entregas críticas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Relaciona cada versión con criterios, resultados, revisiones y excepciones aprobadas. Comprueba una muestra contra los artefactos reales.

Practica en la terminal con `python3 estudio.py examen --tema swe-12-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Aseguramiento de la calidad](https://es.wikipedia.org/wiki/Special:Search?search=Aseguramiento%20de%20la%20calidad) · Software Quality Assurance Process · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Prepare for Quality Assurance» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> Ejecutar código aporta evidencia de alcance, sin garantizar que se comprobaron los resultados.
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Perform Product Assurance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
