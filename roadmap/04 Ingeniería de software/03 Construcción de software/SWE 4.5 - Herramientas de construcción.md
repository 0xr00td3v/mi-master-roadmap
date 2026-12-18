---
id: swe-4-5
tipo: unidad
titulo: Herramientas de construcción
orden: 5
procedencia: fuente
codigo: SWE 4.5
correspondencias:
- SWEBOK v4 4.5
relacionados: []
estado: sin-empezar
titulo_original: Software Construction Tools
---

# Herramientas de construcción

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Construcción de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 4 (Software Construction), sección 4.5 "Software Construction Tools" · **Título original:** Software Construction Tools

## Temas

- Development Environments ^t01
- Visual Programming and Low-Code/Zero-Code Platforms ^t02
- Unit Testing Tools ^t03
- Profiling, Performance Analysis, and Slicing Tools ^t04

## Fuentes para investigar

- [[missing-semester|2020 Lectures · Missing Semester]] · acceso: abierto
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[pro-git|Git]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 4.4 - Tecnologías de construcción]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo hacer visible la intención de un programa para que otra persona pueda revisarlo y cambiarlo años después? [[knuth-1984|Lectura de contexto]]

**Idea de base** · ¿Cómo pasar de expresiones a operaciones ejecutables?

Separa el trabajo del editor, compilador y enlazador. Predice qué artefacto cambiará si editas un comentario.

**Si te atascas** · [[Atlas por capas#Compilador|Compilador]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-4-5 --niveles 1`.

**Para estudiar un tema concreto** · Explica qué propiedad hace comprensible una modificación pequeña. Compara dos versiones con el mismo comportamiento y razona sobre lectura, prueba y mantenimiento. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 4.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué make puede omitir una recompilación al cambiar una cabecera?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Si la cabecera no está declarada como dependencia, su cambio no invalida el objetivo. Declárala o genera dependencias automáticamente.

Practica en la terminal con `python3 estudio.py examen --tema swe-4-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de construcción](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20construcci%C3%B3n) · Software Construction Tools · [[Def · Contrato|Contrato]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Development Environments» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Contrato
> {'id': 'compilador', 'nombre': 'Compilador', 'alias': ['compiladores', 'compilación'], 'base': ['algoritmo'], 'ayuda': ['arbol'], 'debajo': ['cpu', 'arbol'], 'problema': '¿Cómo pasar de expresiones a operaciones ejecutables?', 'mecanismo': 'Un compilador analiza la estructura, comprueba reglas y genera otra representación. Un destino posible es código de máquina.', 'prueba': '¿Qué debe agruparse antes en 2+3×4?', 'contraste': 'El producto. Un árbol que agrupe primero la suma produciría 20 en lugar de 14.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Compilador'}
>
> Una longitud acotada nunca supera n. Con n=0 no necesita leer ningún carácter.
>
> **Prueba** · Formula una postcondición comprobable y un caso de frontera.
>
> **Lectura de contraste** · SWEBOK v4, cap. 4. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Profiling, Performance Analysis, and Slicing Tools». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [code review](https://arxiv.org/search/?query=code+review&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
