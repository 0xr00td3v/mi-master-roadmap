---
id: swe-17-7
tipo: unidad
titulo: Teoría de números
orden: 4
procedencia: fuente
codigo: SWE 17.7
correspondencias:
- SWEBOK v4 17.7
relacionados: []
estado: sin-empezar
titulo_original: Number Theory
---

# Teoría de números

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas discretas]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.7 "Number Theory" · **Título original:** Number Theory

## Temas

- Types of Numbers ^t01
- Divisibility ^t02
- Prime Number ^t03
- Greatest Common Divisor ^t04

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.4 - Grafos y árboles]] · [[SWE 17.8 - Fundamentos de conteo]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si contamos configuraciones, ¿cómo asegurarnos de no omitir ni duplicar una sola sin enumerarlas todas? [[lehman-mcs|Lectura de contexto]]

**Idea de base** · ¿Cuántos grupos completos caben y qué queda fuera?

Reparte 17 fichas en grupos de cinco y prueba que dos restos distintos entre cero y cuatro no pueden corresponder al mismo dividendo y divisor.

**Si te atascas** · [[Atlas por capas#División|División]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-7 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja todos los casos para un conjunto de tres elementos. Justifica qué hace distintas dos configuraciones. Repite permitiendo repeticiones o cambiando el orden. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.7.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos tareas periódicas se activan juntas y se repiten cada 12 y 18 segundos. ¿Cuándo volverán a coincidir?

> [!tip]- Contrasta tu respuesta después de intentarlo
> A los 36 segundos, mínimo común múltiplo. Los múltiplos positivos anteriores no son comunes.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-7 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Teoría de números](https://es.wikipedia.org/wiki/Special:Search?search=Teor%C3%ADa%20de%20n%C3%BAmeros) · Number Theory · [[Def · Conteo|Conteo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Types of Numbers» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conteo
> {'id': 'division', 'nombre': 'División', 'alias': ['cociente', 'resto', 'división euclídea'], 'base': ['producto', 'cero'], 'ayuda': ['orden'], 'debajo': ['producto'], 'problema': '¿Cuántos grupos completos caben y qué queda fuera?', 'mecanismo': 'Para n natural y d positivo, busca el mayor múltiplo de d que no exceda n. Escribe n=dq+r. El resto cumple 0 ≤ r < d. Con d=0 ese intervalo es vacío.', 'prueba': '¿Es 23=5×3+8 una división euclídea válida?', 'contraste': 'La igualdad es cierta. Aún cabe un grupo. La descomposición pedida es 5×4+3.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Divisi%C3%B3n'}
>
> Dos camisas y tres pantalones producen seis pares. Si se prohíbe un par quedan cinco.
>
> **Prueba** · Enumera las cadenas de cuatro bits sin dos unos consecutivos y deduce una recurrencia.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, Counting Rules. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Greatest Common Divisor». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CO](https://arxiv.org/list/math.CO/recent) · [graph enumeration](https://arxiv.org/search/?query=graph+enumeration&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
