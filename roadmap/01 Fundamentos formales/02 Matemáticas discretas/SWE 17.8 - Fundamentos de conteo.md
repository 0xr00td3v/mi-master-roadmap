---
id: swe-17-8
tipo: unidad
titulo: Fundamentos de conteo
orden: 5
procedencia: fuente
codigo: SWE 17.8
correspondencias:
- SWEBOK v4 17.8
relacionados: []
estado: sin-empezar
titulo_original: Basics of Counting
---

# Fundamentos de conteo

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas discretas]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.8 "Basics of Counting" · **Título original:** Basics of Counting

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Principios de suma y producto con conjuntos disjuntos ^t01
- Permutaciones y combinaciones al elegir dos de cinco elementos ^t02

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.7 - Teoría de números]] · [[SWE 17.11 - Estructuras algebraicas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si contamos configuraciones, ¿cómo asegurarnos de no omitir ni duplicar una sola sin enumerarlas todas? [[lehman-mcs|Lectura de contexto]]

**Idea de base** · ¿Qué cuenta el producto de dos naturales?

Construye un árbol de decisiones con dos opciones y luego tres por rama. ¿Cuándo debes sumar hojas en lugar de multiplicar por tres?

**Si te atascas** · [[Atlas por capas#Multiplicación|Multiplicación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-8 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja todos los casos para un conjunto de tres elementos. Justifica qué hace distintas dos configuraciones. Repite permitiendo repeticiones o cambiando el orden. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.8.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Elige dos revisores entre cinco. ¿Qué cambia si uno debe presidir?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sin cargos hay 5×4/2=10 parejas. Con presidencia hay 20 asignaciones.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-8 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de conteo](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20conteo) · Basics of Counting · [[Def · Conteo|Conteo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Principios de suma y producto con conjuntos disjuntos» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conteo
> {'id': 'producto', 'nombre': 'Multiplicación', 'alias': ['producto', 'productos', 'producto cartesiano'], 'base': ['suma', 'numero'], 'ayuda': ['conjunto'], 'debajo': ['suma'], 'problema': '¿Qué cuenta el producto de dos naturales?', 'mecanismo': 'Forma pares eligiendo una fila y una columna. Cada una de m filas aporta n posiciones. Intercambiar las coordenadas empareja las posiciones de ambos rectángulos.', 'prueba': '¿Cuántos pares puedes formar con tres filas y cero columnas?', 'contraste': 'Ninguno. Falta una segunda coordenada para cada posible par.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Multiplicaci%C3%B3n'}
>
> Dos camisas y tres pantalones producen seis pares. Si se prohíbe un par quedan cinco.
>
> **Prueba** · Enumera las cadenas de cuatro bits sin dos unos consecutivos y deduce una recurrencia.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, Counting Rules. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Permutaciones y combinaciones al elegir dos de cinco elementos». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CO](https://arxiv.org/list/math.CO/recent) · [graph enumeration](https://arxiv.org/search/?query=graph+enumeration&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
