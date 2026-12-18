---
id: swe-17-2
tipo: unidad
titulo: Técnicas de demostración
orden: 2
procedencia: fuente
codigo: SWE 17.2
correspondencias:
- SWEBOK v4 17.2
relacionados: []
estado: sin-empezar
titulo_original: Proof Techniques
---

# Técnicas de demostración

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Lógica y demostración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.2 "Proof Techniques" · **Título original:** Proof Techniques

## Temas

- Direct Proof ^t01
- Proof by Contradiction ^t02
- Proof by Induction ^t03
- Proof by Example ^t04

## Fuentes para investigar

- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
- [[polya-htsi|How to Solve It: A New Aspect of Mathematical Method]] · acceso: restringido
- [[velleman-prove|How to Prove It: A Structured Approach]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 17.1 - Lógica básica]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir si un argumento se sostiene aunque cambien las cosas de las que habla? [[velleman-prove|Lectura de contexto]]

**Idea de base** · ¿Cómo justificar una conclusión para todos los casos?

Demuestra que la suma de dos impares es par desde la definición de impar. Señala por qué revisar los cien primeros pares de ejemplos no sustituye el argumento.

**Si te atascas** · [[Atlas por capas#Demostración|Demostración]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-2 --niveles 1`.

**Para estudiar un tema concreto** · Escribe la proposición con sus cuantificadores, formula su negación y marca la regla de cada paso. Busca una interpretación que invalide una premisa omitida. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Demuestra que la suma de dos impares es par sin probar casos individuales.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Escribe 2a+1 y 2b+1. Su suma es 2(a+b+1), múltiplo entero de dos.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Técnicas de demostración](https://es.wikipedia.org/wiki/Special:Search?search=T%C3%A9cnicas%20de%20demostraci%C3%B3n) · Proof Techniques · [[Def · Implicación|Implicación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Direct Proof» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Implicación
> {'id': 'prueba', 'nombre': 'Demostración', 'alias': ['prueba matemática', 'teorema'], 'base': ['imp', 'axioma'], 'ayuda': ['conjunto', 'contraejemplo'], 'debajo': ['imp', 'axioma'], 'problema': '¿Cómo justificar una conclusión para todos los casos?', 'mecanismo': 'Separa definiciones, axiomas y pasos permitidos. Una deducción preserva verdad bajo sus hipótesis.', 'prueba': '¿Bastan cien ejemplos para todo natural?', 'contraste': 'Faltan los demás casos o un argumento que los cubra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Demostraci%C3%B3n'}
>
> Si n es múltiplo de 4, es par. El 6 refuta la recíproca.
>
> **Prueba** · Dibuja las cuatro filas de la tabla de verdad y encuentra la contrapositiva.
>
> **Lectura de contraste** · MIT Mathematics for Computer Science, cap. 3. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Proof by Example». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.LO](https://arxiv.org/list/math.LO/recent) · [proof theory](https://arxiv.org/search/?query=proof+theory&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
