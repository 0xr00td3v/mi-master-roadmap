---
id: swe-17-3
tipo: unidad
titulo: Conjuntos, relaciones y funciones
orden: 2
procedencia: fuente
codigo: SWE 17.3
correspondencias:
- SWEBOK v4 17.3
relacionados: []
estado: sin-empezar
titulo_original: Set, Relation, Function
---

# Conjuntos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Matemáticas discretas]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.3 "Set, Relation, Function" · **Título original:** Set, Relation, Function

## Temas

- Set Operations ^t01
- Properties of Sets ^t02
- Relation and Function ^t03

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MSF-Discrete - Matemáticas discretas (CS2023)]] · [[SWE 17.4 - Grafos y árboles]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si contamos configuraciones, ¿cómo asegurarnos de no omitir ni duplicar una sola sin enumerarlas todas? [[lehman-mcs|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Representa personas y carnés como pares. ¿Qué restricciones los convierten en función, inyección y biyección? Rompe una por vez.

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-3 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja todos los casos para un conjunto de tres elementos. Justifica qué hace distintas dos configuraciones. Repite permitiendo repeticiones o cambiando el orden. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En los enteros, ¿tener el mismo resto al dividir por tres es relación de equivalencia?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sí. La igualdad de restos es reflexiva, simétrica y transitiva. Las clases corresponden a 0, 1 y 2.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Conjuntos, relaciones y funciones](https://es.wikipedia.org/wiki/Special:Search?search=Conjuntos%2C%20relaciones%20y%20funciones) · Set, Relation, Function · [[Def · Conteo|Conteo]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Set Operations» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Conteo
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> Dos camisas y tres pantalones producen seis pares. Si se prohíbe un par quedan cinco.
>
> **Prueba** · Enumera las cadenas de cuatro bits sin dos unos consecutivos y deduce una recurrencia.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, Counting Rules. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Relation and Function». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.CO](https://arxiv.org/list/math.CO/recent) · [graph enumeration](https://arxiv.org/search/?query=graph+enumeration&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
