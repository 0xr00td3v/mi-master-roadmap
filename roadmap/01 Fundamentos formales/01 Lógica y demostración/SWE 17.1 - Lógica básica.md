---
id: swe-17-1
tipo: unidad
titulo: Lógica básica
orden: 1
procedencia: fuente
codigo: SWE 17.1
correspondencias:
- SWEBOK v4 17.1
relacionados: []
estado: sin-empezar
titulo_original: Basic Logic
---

# Lógica básica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Lógica y demostración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.1 "Basic Logic" · **Título original:** Basic Logic

## Temas

- Propositional Logic ^t01
- Predicate Logic ^t02

## Fuentes para investigar

- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
- [[polya-htsi|How to Solve It: A New Aspect of Mathematical Method]] · acceso: restringido
- [[velleman-prove|How to Prove It: A Structured Approach]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.2 - Técnicas de demostración]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir si un argumento se sostiene aunque cambien las cosas de las que habla? [[velleman-prove|Lectura de contexto]]

**Idea de base** · ¿Cuándo falla una garantía condicional?

Traduce «solo si» y «si» en dos flechas. Construye la fila que distingue una afirmación de su recíproca.

**Si te atascas** · [[Atlas por capas#Implicación|Implicación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-1 --niveles 1`.

**Para estudiar un tema concreto** · Escribe la proposición con sus cuantificadores, formula su negación y marca la regla de cada paso. Busca una interpretación que invalide una premisa omitida. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cuándo es falsa la proposición «si compila, pasa las pruebas»?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Solo si compila y falla alguna prueba. Una compilación fallida no refuta esa implicación lógica.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Lógica básica](https://es.wikipedia.org/wiki/Special:Search?search=L%C3%B3gica%20b%C3%A1sica) · Basic Logic · [[Def · Implicación|Implicación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Propositional Logic» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Implicación
> {'id': 'imp', 'nombre': 'Implicación', 'alias': ['condicional lógico'], 'base': ['logica'], 'ayuda': [], 'debajo': ['logica'], 'problema': '¿Cuándo falla una garantía condicional?', 'mecanismo': 'P implica Q descarta el caso P verdadera y Q falsa.', 'prueba': '¿Q verdadera obliga a P?', 'contraste': 'No. Un número puede ser par sin ser múltiplo de cuatro.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Implicaci%C3%B3n'}
>
> Si n es múltiplo de 4, es par. El 6 refuta la recíproca.
>
> **Prueba** · Dibuja las cuatro filas de la tabla de verdad y encuentra la contrapositiva.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, cap. 3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Predicate Logic». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.LO](https://arxiv.org/list/math.LO/recent) · [proof theory](https://arxiv.org/search/?query=proof+theory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
