---
id: cs-fpl-aspect
tipo: unidad
titulo: Programación orientada a aspectos
orden: 6
procedencia: fuente
codigo: FPL-Aspect
correspondencias:
- CS2023 FPL-Aspect
relacionados: []
estado: sin-empezar
titulo_original: Aspect-Oriented Programming
---

# Programación orientada a aspectos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Aspect "Aspect-Oriented Programming" · **Título original:** Aspect-Oriented Programming

## Temas

- Aspects · *Non-core* ^t01
- Join points · *Non-core* ^t02
- Advice · *Non-core* ^t03
- Point cuts · *Non-core* ^t04
- Weaving static and dynamic · *Non-core* ^t05
- Alternatives including annotations and IDEs · *Non-core* ^t06

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Parallel - Programación paralela y distribuida]] · [[FPL-Types - Sistemas de tipos]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Sigue una llamada con dos aspectos de registro. Cambia su orden y explica qué observación deja de ser equivalente.

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-aspect --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Aspect.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué riesgo introduce registrar tiempos mediante un aspecto aplicado a todos los métodos públicos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Incluye métodos no previstos y puede contar llamadas anidadas varias veces. Delimita los puntos de unión.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-aspect --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación orientada a aspectos](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20orientada%20a%20aspectos) · Aspect-Oriented Programming · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Aspects» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Alternatives including annotations and IDEs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
