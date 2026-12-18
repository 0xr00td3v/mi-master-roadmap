---
id: swe-15-5
tipo: unidad
titulo: Decisiones de economía presente
orden: 5
procedencia: fuente
codigo: SWE 15.5
correspondencias:
- SWEBOK v4 15.5
relacionados: []
estado: sin-empezar
titulo_original: Present Economy Decision-Making
---

# Decisiones de economía presente

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.5 "Present Economy Decision-Making" · **Título original:** Present Economy Decision-Making

## Temas

- Break-Even Analysis ^t01
- Optimization Analysis ^t02
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.4 - Decisiones sin ánimo de lucro]] · [[SWE 15.6 - Decisiones multiatributo]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Cómo representar una parte sin depender del tamaño del corte?

Compara dos gastos referidos a la misma fecha y duración. ¿Qué coste futuro podría invalidar la opción barata?

**Si te atascas** · [[Atlas por capas#Fracción|Fracción]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-5 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué vale hoy recibir 110 dentro de un año a una tasa anual del 10 %?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 110 dividido por 1,10 equivale a 100 hoy en ese modelo.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Decisiones de economía presente](https://es.wikipedia.org/wiki/Special:Search?search=Decisiones%20de%20econom%C3%ADa%20presente) · Present Economy Decision-Making · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Break-Even Analysis» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'fraccion', 'nombre': 'Fracción', 'alias': ['racional', 'fracciones', 'proporciones'], 'base': ['numero', 'division'], 'ayuda': ['entero'], 'debajo': ['division'], 'problema': '¿Cómo representar una parte sin depender del tamaño del corte?', 'mecanismo': 'El denominador positivo fija partes iguales de la unidad y el numerador cuántas tomas. Multiplicar ambos por el mismo entero positivo preserva la razón.', 'prueba': '¿Es un medio siempre mayor que un tercio en cantidad física?', 'contraste': 'Solo si comparas partes de la misma unidad o conoces sus tamaños.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fracci%C3%B3n'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Optimization Analysis». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
