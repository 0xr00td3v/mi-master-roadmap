---
id: cs-fpl-scripting
tipo: unidad
titulo: Programación de scripts de shell
orden: 4
procedencia: fuente
codigo: FPL-Scripting
correspondencias:
- CS2023 FPL-Scripting
relacionados:
- cs-al-foundational
- cs-al-models
- cs-ar-organization
- cs-os-files
- cs-os-principles
- cs-os-process
- cs-sdf-fundamentals
- cs-sf-overview
- cs-sf-resource
estado: sin-empezar
titulo_original: Shell Scripting
---

# Programación de scripts de shell

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Scripting "Shell Scripting" · **Título original:** Shell Scripting

## Temas

- Error/exception handling · *CS Core* ^t01
- Piping · *CS Core* ^t02
- System commands · *CS Core* ^t03
- Environment variables · *CS Core* ^t04
- File abstraction and operators · *CS Core* ^t05
- Data structures, such as arrays and lists. · *CS Core* ^t06
- Regular expressions · *CS Core* ^t07
- Programs and processes · *CS Core* ^t08
- Workflow · *CS Core* ^t09

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[AR-Organization - Organización funcional]]
- [[OS-Files - Sistemas de archivos]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[OS-Process - Modelo de procesos]]
- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]
- [[SF-Overview - Panorama de los sistemas informáticos]]
- [[SF-Resource - Gestión de recursos]]

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Logic - Programación lógica]] · [[FPL-Parallel - Programación paralela y distribuida]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Cómo designa un proceso un recurso abierto?

Dibuja los argumentos antes y después de expandir un nombre con espacios en la shell. ¿Qué parte pertenece al intérprete?

**Si te atascas** · [[Atlas por capas#Descriptor de archivo|Descriptor de archivo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-scripting --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Scripting.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué encerrar entre comillas una variable de shell que contiene un nombre con espacios?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La expansión entre comillas conserva un argumento único y evita la separación de palabras y la expansión de patrones.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-scripting --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación de scripts de shell](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20de%20scripts%20de%20shell) · Shell Scripting · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Error/exception handling» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'fd', 'nombre': 'Descriptor de archivo', 'alias': ['file descriptor', 'fd'], 'base': ['estado'], 'ayuda': ['so'], 'debajo': ['sys'], 'problema': '¿Cómo designa un proceso un recurso abierto?', 'mecanismo': 'En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.', 'prueba': '¿El descriptor 4 de dos procesos identifica siempre lo mismo?', 'contraste': 'No. Depende de sus tablas, que también pueden apuntar a una misma descripción abierta.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Descriptor%20de%20archivo'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Workflow». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
