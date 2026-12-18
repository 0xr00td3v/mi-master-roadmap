---
id: swe-4-4
tipo: unidad
titulo: Tecnologías de construcción
orden: 4
procedencia: fuente
codigo: SWE 4.4
correspondencias:
- SWEBOK v4 4.4
relacionados: []
estado: sin-empezar
titulo_original: Construction Technologies
---

# Tecnologías de construcción

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Construcción de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 4 (Software Construction), sección 4.4 "Construction Technologies" · **Título original:** Construction Technologies

## Temas

- API Design and Use ^t01
- Object-Oriented Runtime Issues ^t02
- Parameterization, Templates, and Generics ^t03
- Assertions, Design by Contract, and Defensive Programming ^t04
- Error Handling, Exception Handling, and Fault Tolerance ^t05
- Executable Models ^t06
- State-Based and Table-Driven Construction Techniques ^t07
- Runtime Configuration and Internationalization ^t08
- Grammar-Based Input Processing ^t09
- Concurrency Primitives ^t10
- Middleware ^t11
- Construction Methods for Distributed and Cloud-Based Software ^t12
- Constructing Heterogeneous Systems ^t13
- Performance Analysis and Tuning ^t14
- Platform Standards ^t15
- Test-First Programming ^t16
- Feedback Loop for Construction ^t17

## Fuentes para investigar

- [[missing-semester|2020 Lectures · Missing Semester]] · acceso: abierto
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[pro-git|Git]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 4.3 - Consideraciones prácticas de construcción]] · [[SWE 4.5 - Herramientas de construcción]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo hacer visible la intención de un programa para que otra persona pueda revisarlo y cambiarlo años después? [[knuth-1984|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Identifica la operación que una biblioteca oculta. Reproduce su caso mínimo y compara garantías de error.

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-4-4 --niveles 1`.

**Para estudiar un tema concreto** · Explica qué propiedad hace comprensible una modificación pequeña. Compara dos versiones con el mismo comportamiento y razona sobre lectura, prueba y mantenimiento. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 4.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuándo conviene generar código desde un esquema?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cuando varias representaciones deben mantenerse sincronizadas y el coste del generador y su revisión queda compensado por menor duplicación.

Practica en la terminal con `python3 estudio.py examen --tema swe-4-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Tecnologías de construcción](https://es.wikipedia.org/wiki/Special:Search?search=Tecnolog%C3%ADas%20de%20construcci%C3%B3n) · Construction Technologies · [[Def · Contrato|Contrato]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «API Design and Use» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Contrato
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Una longitud acotada nunca supera n. Con n=0 no necesita leer ningún carácter.
>
> **Prueba** · Formula una postcondición comprobable y un caso de frontera.
>
> **Lectura de contraste** · SWEBOK v4, cap. 4. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Feedback Loop for Construction». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [code review](https://arxiv.org/search/?query=code+review&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
