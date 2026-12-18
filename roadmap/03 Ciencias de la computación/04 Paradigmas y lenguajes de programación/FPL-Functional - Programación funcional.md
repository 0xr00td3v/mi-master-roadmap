---
id: cs-fpl-functional
tipo: unidad
titulo: Programación funcional
orden: 2
procedencia: fuente
codigo: FPL-Functional
correspondencias:
- CS2023 FPL-Functional
relacionados:
- cs-al-models
- cs-fpl-formalism
- cs-fpl-logic
- cs-fpl-oop
- cs-sdf-fundamentals
estado: sin-empezar
titulo_original: Functional Programming
---

# Programación funcional

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Paradigmas y lenguajes de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Functional "Functional Programming" · **Título original:** Functional Programming

## Temas

- Lambda expressions and evaluation · *CS Core* ^t01
- Effect-free programming · *CS Core* ^t02
- Processing structured data (e.g., trees) via functions with cases for each data variant · *CS Core* ^t03
- Using higher-order functions (taking, returning, and storing functions). · *CS Core* ^t04
- Metaprogramming and reflection. · *KA Core* ^t05
- Function closures (functions using variables in the enclosing lexical environment). · *KA Core* ^t06
- Graph reduction machine and call-by-need. · *Non-core* ^t07
- Implementing delayed evaluation. · *Non-core* ^t08
- Integration with logic programming paradigm using concepts such as equational logic, narrowing, residuation and semantic unification. · *Non-core* ^t09
- Integration with other programming paradigms such as imperative and object-oriented. · *Non-core* ^t10

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Models - Modelos computacionales y lenguajes formales]]
- [[FPL-Formalism - Semántica formal]]
- [[FPL-Logic - Programación lógica]]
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

[[Seminarios por área]] · [[FPL-OOP - Programación orientada a objetos]] · [[FPL-Logic - Programación lógica]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia al describir el resultado mediante expresiones en lugar de una sucesión de cambios de estado? [[backus-1978|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Calcula una expresión dos veces. Añade una dependencia del reloj y explica qué sustitución antes válida deja de estar justificada.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-fpl-functional --niveles 1`.

**Para estudiar un tema concreto** · Describe qué observa un programa. Expresa un ejemplo en dos estilos y cambia el orden de evaluación. ¿Qué efecto es visible y qué detalle depende del intérprete? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FPL-Functional.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Evalúa filtrar pares y luego duplicar en [1,2,3]. ¿Conmutan ambas operaciones?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Primero filtrar da [4]. Duplicar antes hace pares todos los elementos y produce [2,4,6].

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-functional --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Programación funcional](https://es.wikipedia.org/wiki/Special:Search?search=Programaci%C3%B3n%20funcional) · Functional Programming · [[Def · Transparencia referencial|Transparencia referencial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Lambda expressions and evaluation» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transparencia referencial
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.
>
> **Prueba** · Compara una función pura con otra que modifica un contador global.
>
> **Lectura de contraste** · Composing Programs §1.2. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Integration with other programming paradigms such as imperative and object-oriented.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [type systems](https://arxiv.org/search/?query=type+systems&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
