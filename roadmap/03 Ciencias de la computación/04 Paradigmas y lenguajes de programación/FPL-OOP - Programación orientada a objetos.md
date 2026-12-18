---
id: cs-fpl-oop
tipo: unidad
titulo: Programación orientada a objetos
orden: 1
procedencia: fuente
codigo: FPL-OOP
correspondencias:
- CS2023 FPL-OOP
relacionados:
- cs-fpl-functional
- cs-pdc-coordination
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Object-Oriented Programming
---

# Programación orientada a objetos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-OOP "Object-Oriented Programming" · **Título original:** Object-Oriented Programming

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Enumerate the differences between imperative and object-oriented programming paradigms. ^o01
2. Compose a class through design, implementation, and testing to meet behavioral requirements. ^o02
3. Build a simple class hierarchy utilizing subclassing that allows code to be reused for distinct subclasses. ^o03
4. Predict and validate control flow in a program using dynamic dispatch. ^o04
5. Compare and contrast how computational solutions to a problem differ in procedural, functional, and object-oriented approaches. ^o05
6. Compare and contrast mechanisms to define and protect data elements within procedural, functional, and object-oriented approaches. ^o06
7. Compare and contrast the benefits and costs/impact of using inheritance (subclasses) and composition (specifically, how to base composition on higher order functions). ^o07
8. Explain the relationship between object-oriented inheritance (code-sharing and overriding) and subtyping (the idea of a subtype being usable in a context that expects the supertype). ^o08
9. Use object-oriented encapsulation mechanisms such as interfaces and private members. ^o09
10. Define and use iterators and other operations on aggregates, including operations that take functions as arguments, in multiple programming languages, selecting the most natural idioms for each language. (See also: FPL-Functional) ^o10
11. Use collection classes and iterators effectively to solve a problem. ^o11

## Temas

- Imperative programming as a subset of object-oriented programming. · *CS Core* ^t01
- Object-oriented design · *CS Core* ^t02
- Definition of classes: fields, methods, and constructors. · *CS Core* ^t03
- Subclasses, inheritance (including multiple inheritance), and method overriding. · *CS Core* ^t04
- Dynamic dispatch: definition of method-call. · *CS Core* ^t05
- Exception handling. · *CS Core* ^t06
- Object-oriented idioms for encapsulation · *CS Core* ^t07
- Dynamic vs static properties. · *CS Core* ^t08
- Composition vs inheritance. · *CS Core* ^t09
- Subtyping · *CS Core* ^t10
- Collection classes, iterators, and other common library components. · *KA Core* ^t11
- Metaprogramming and reflection. · *KA Core* ^t12

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Functional - Programación funcional]]
- [[PDC-Coordination - Coordinación]]
- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *Think Python, 3rd edition (Allen B. Downey)*, cap. 14: [Classes and Functions](https://allendowney.github.io/ThinkPython/chap14.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 15: [Classes and Methods](https://allendowney.github.io/ThinkPython/chap15.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 16: [Classes and Objects](https://allendowney.github.io/ThinkPython/chap16.html)
- *Think Python, 3rd edition (Allen B. Downey)*, cap. 17: [Inheritance](https://allendowney.github.io/ThinkPython/chap17.html)

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Functional - Programación funcional]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Qué dos cosas estamos tratando como la misma?

Compara dos instancias con iguales atributos. Distingue identidad, igualdad y el comportamiento que un cliente espera al reemplazarlas.

**Si te atascas** · [[Atlas por capas#Objeto|Objeto]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-oop --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-OOP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un rectángulo mutable permite cambiar ancho sin tocar altura. ¿Qué contrato rompe un cuadrado que fuerza ambos lados iguales?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Viola la independencia prometida por el tipo base. Un cliente puede observar el cambio de altura inesperado.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-oop --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación orientada a objetos](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20orientada%20a%20objetos) · Object-Oriented Programming · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Imperative programming as a subset of object-oriented programming.» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'objeto', 'nombre': 'Objeto', 'alias': ['identidad', 'ontología', 'objeto de estudio'], 'base': [], 'ayuda': [], 'debajo': [], 'problema': '¿Qué dos cosas estamos tratando como la misma?', 'mecanismo': 'Fija qué propiedades importan para la pregunta y qué cambios conservan la identidad.', 'prueba': '¿Dos copias de una foto son una o dos?', 'contraste': 'Pueden ser dos archivos con el mismo contenido. Explicita el criterio.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Objeto'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Metaprogramming and reflection.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
