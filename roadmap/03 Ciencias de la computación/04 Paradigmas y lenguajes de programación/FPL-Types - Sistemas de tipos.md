---
id: cs-fpl-types
tipo: unidad
titulo: Sistemas de tipos
orden: 7
procedencia: fuente
codigo: FPL-Types
correspondencias:
- CS2023 FPL-Types
relacionados:
- cs-fpl-formalism
- cs-fpl-oop
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Type Systems
---

# Sistemas de tipos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Types "Type Systems" · **Título original:** Type Systems

## Temas

- A type as a set of values together with a set of operations Primitive types (e.g., numbers, Booleans) Compound types built from other types (e.g., records/structs, unions, arrays, lists, functions · *CS Core* ^t01
- Association of types to variables, arguments, results, and fields · *CS Core* ^t02
- Type safety as an aspect of program correctness · *CS Core* ^t03
- Type safety and errors caused by using values inconsistently given their intended types · *CS Core* ^t04
- Goals and limitations of static and dynamic typing: detecting and eliminating errors as early as possible. · *CS Core* ^t05
- Generic types (parametric polymorphism) · *CS Core* ^t06
- Type equivalence: structural vs name equivalence · *KA Core* ^t07
- Complementary benefits of static and dynamic typing · *KA Core* ^t08
- Compositional type constructors, such as product types (for aggregates), sum types (for unions), function types, quantified types, and recursive types · *Non-core* ^t09
- Type checking · *Non-core* ^t10
- Subtyping · *Non-core* ^t11
- Type safety as preservation plus progress · *Non-core* ^t12
- Type inference · *Non-core* ^t13
- Static overloading · *Non-core* ^t14
- Propositions as types (implication as a function, conjunction as a product, disjunction as a sum) · *Non-core* ^t15
- Dependent types (universal quantification as dependent function, existential quantification as dependent product). · *Non-core* ^t16

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Formalism - Semántica formal]]
- [[FPL-OOP - Programación orientada a objetos]]
- [[SDF-Fundamentals - Conceptos y prácticas fundamentales de programación]]

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[pierce-tapl|Types and Programming Languages]] · acceso: restringido
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Aspect - Programación orientada a aspectos]] · [[FPL-Constructs - Construcciones avanzadas de programación]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Qué significa agrupar sin atender al orden?

Dibuja valores admitidos por un tipo y añade ausencia como caso separado. ¿Qué ambigüedad introduce usar un valor legítimo para ausencia?

**Si te atascas** · [[Atlas por capas#Conjunto|Conjunto]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-types --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Types.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia hay entre aceptar un entero opcional y usar −1 como ausencia?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Un tipo opcional mantiene distinguibles la ausencia y cualquier entero legítimo, incluido −1.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-types --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sistemas de tipos](https://es.wikipedia.org/wiki/Special:Search?search=Sistemas%20de%20tipos) · Type Systems · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «A type as a set of values together with a set of operations Primitive types (e.g., numbers, Booleans) Compound types built from other types (e.g., records/structs, unions, arrays, lists, functions» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'conjunto', 'nombre': 'Conjunto', 'alias': ['conjuntos'], 'base': ['objeto'], 'ayuda': ['logica'], 'debajo': ['objeto'], 'problema': '¿Qué significa agrupar sin atender al orden?', 'mecanismo': 'La pertenencia determina la igualdad de conjuntos. Enumerar dos veces un miembro no cambia el conjunto.', 'prueba': '¿Qué se pierde al convertir una lista en conjunto?', 'contraste': 'Multiplicidades y orden de aparición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Conjunto'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Dependent types (universal quantification as dependent function, existential quantification as dependent product).». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
