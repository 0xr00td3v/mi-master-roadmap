---
id: own-num-02
tipo: unidad
titulo: Métodos numéricos fundamentales
orden: 2
procedencia: sintesis
codigo: NUM-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Métodos numéricos fundamentales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Análisis numérico]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: MSC2020 65

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Root finding (bisection, Newton) ^t01
- Numerical solution of linear systems ^t02
- Interpolation and approximation ^t03
- Numerical differentiation and integration ^t04
- Conditioning and stability of algorithms ^t05

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[higham-accuracy|Accuracy and Stability of Numerical Algorithms: Second Edition]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.10 - Precisión, exactitud y error numérico]]

**Entrada** · [[Álgebra lineal]] · [[Cálculo y análisis]]

### Prueba sin apuntes

Para acotar √2 por bisección desde [1,2], ¿qué intervalo queda tras dos pasos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 1,5² supera 2 y 1,25² queda debajo. El intervalo es desde 1,25 hasta 1,5.

Practica en la terminal con `python3 estudio.py examen --tema own-num-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Métodos numéricos fundamentales](https://es.wikipedia.org/wiki/Special:Search?search=M%C3%A9todos%20num%C3%A9ricos%20fundamentales) · [[Def · Cancelación|Cancelación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Root finding (bisection, Newton)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cancelación
> Restar aproximaciones cercanas puede amplificar el error relativo.
>
> Al redondear 1,004 y 1,003 a dos decimales se obtiene diferencia cero en lugar de 0,001.
>
> **Prueba** · Repite con tres precisiones y grafica el error relativo.
>
> **Lectura de contraste** · Goldberg, What Every Computer Scientist Should Know About Floating-Point Arithmetic, Cancellation. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Conditioning and stability of algorithms». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.NA](https://arxiv.org/list/math.NA/recent) · [floating point error](https://arxiv.org/search/?query=floating+point+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
