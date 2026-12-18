---
id: cs-fpl-methodologies
tipo: unidad
titulo: Metodologías de desarrollo formal
orden: 9
procedencia: fuente
codigo: FPL-Methodologies
correspondencias:
- CS2023 FPL-Methodologies
relacionados:
- cs-fpl-formalism
- cs-fpl-types
estado: sin-empezar
titulo_original: Formal Development Methodologies
---

# Metodologías de desarrollo formal

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Compiladores e implementación de lenguajes]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área FPL (Foundations of Programming Languages), unidad FPL-Methodologies "Formal Development Methodologies" · **Título original:** Formal Development Methodologies

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Especificación por precondiciones y postcondiciones ^t01
- Verificación de invariantes en una suma iterativa ^t02

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[FPL-Formalism - Semántica formal]]
- [[FPL-Types - Sistemas de tipos]]

## Fuentes para investigar

- [[cooper-eac3|Engineering a Compiler]] · acceso: restringido
- [[crafting-interpreters|Crafting Interpreters]] · acceso: abierto
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[FPL-Formalism - Semántica formal]]

**Entrada** · [[Paradigmas y lenguajes de programación]]

### Prueba sin apuntes

Para sumar los primeros k elementos, ¿qué invariante relaciona acumulador e índice?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Antes de procesar i el acumulador equivale a la suma de los índices menores que i. En i=0 la suma es vacía.

Practica en la terminal con `python3 estudio.py examen --tema cs-fpl-methodologies --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Metodologías de desarrollo formal](https://es.wikipedia.org/wiki/Special:Search?search=Metodolog%C3%ADas%20de%20desarrollo%20formal) · Formal Development Methodologies · [[Def · Árbol sintáctico|Árbol sintáctico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Especificación por precondiciones y postcondiciones» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Árbol sintáctico
> El árbol fija la precedencia antes de evaluar.
>
> 2+3×4 produce 14 si la raíz es suma. El árbol con producto en la raíz puede producir 20.
>
> **Prueba** · Escribe ambos árboles en notación prefija y evalúalos recursivamente.
>
> **Lectura de contraste** · Crafting Interpreters, caps. 5–7. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Verificación de invariantes en una suma iterativa». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PL](https://arxiv.org/list/cs.PL/recent) · [compiler optimization](https://arxiv.org/search/?query=compiler+optimization&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
