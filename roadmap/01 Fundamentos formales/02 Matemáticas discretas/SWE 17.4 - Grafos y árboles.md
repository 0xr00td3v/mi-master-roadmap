---
id: swe-17-4
tipo: unidad
titulo: Grafos y árboles
orden: 3
procedencia: fuente
codigo: SWE 17.4
correspondencias:
- SWEBOK v4 17.4
relacionados: []
estado: sin-empezar
titulo_original: Graph and Tree
---

# Grafos y árboles

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas discretas]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.4 "Graph and Tree" · **Título original:** Graph and Tree

## Temas

- Graph ^t01
- Tree ^t02

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.3 - Conjuntos, relaciones y funciones]] · [[SWE 17.7 - Teoría de números]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si contamos configuraciones, ¿cómo asegurarnos de no omitir ni duplicar una sola sin enumerarlas todas? [[lehman-mcs|Lectura de contexto]]

**Idea de base** · ¿Qué estructura representa una jerarquía sin ciclos?

Une cuatro puntos sin ciclos. Elimina una arista y explica qué propiedad conecta la unicidad de caminos con la pérdida de conectividad.

**Si te atascas** · [[Atlas por capas#Árbol|Árbol]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-4 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja todos los casos para un conjunto de tres elementos. Justifica qué hace distintas dos configuraciones. Repite permitiendo repeticiones o cambiando el orden. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un árbol con ocho vértices recibe una arista nueva entre vértices no adyacentes. ¿Cuántos ciclos simples aparecen?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Uno. Ya existía un único camino entre los extremos y la nueva arista lo cierra.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Grafos y árboles](https://es.wikipedia.org/wiki/Special:Search?search=Grafos%20y%20%C3%A1rboles) · Graph and Tree · [[Def · Conteo|Conteo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Graph» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conteo
> {'id': 'arbol', 'nombre': 'Árbol', 'alias': ['árboles', 'estructura de datos'], 'base': ['grafo'], 'ayuda': ['orden'], 'debajo': ['grafo'], 'problema': '¿Qué estructura representa una jerarquía sin ciclos?', 'mecanismo': 'En un árbol no dirigido conexo y sin ciclos existe un camino simple único entre dos vértices.', 'prueba': '¿Qué crea una arista nueva entre vértices distintos que no eran vecinos?', 'contraste': 'Un ciclo al sumarla al camino anterior.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81rbol'}
>
> Dos camisas y tres pantalones producen seis pares. Si se prohíbe un par quedan cinco.
>
> **Prueba** · Enumera las cadenas de cuatro bits sin dos unos consecutivos y deduce una recurrencia.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, Counting Rules. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Tree». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CO](https://arxiv.org/list/math.CO/recent) · [graph enumeration](https://arxiv.org/search/?query=graph+enumeration&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
