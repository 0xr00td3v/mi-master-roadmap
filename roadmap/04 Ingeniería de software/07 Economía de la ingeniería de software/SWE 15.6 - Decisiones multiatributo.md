---
id: swe-15-6
tipo: unidad
titulo: Decisiones multiatributo
orden: 6
procedencia: fuente
codigo: SWE 15.6
correspondencias:
- SWEBOK v4 15.6
relacionados: []
estado: sin-empezar
titulo_original: Multiple-Attribute Decision-Making
---

# Decisiones multiatributo

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.6 "Multiple-Attribute Decision-Making" · **Título original:** Multiple-Attribute Decision-Making

## Temas

- Compensatory Techniques ^t01
- Non-Compensatory Techniques ^t02
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.5 - Decisiones de economía presente]] · [[SWE 15.7 - Activos intangibles]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Cuándo podemos juntar dos conteos?

Normaliza dos escalas con unidades distintas antes de ponderar. Localiza el peso que invierte la elección.

**Si te atascas** · [[Atlas por capas#Suma|Suma]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-6 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una opción puntúa 8 en fiabilidad y 5 en coste favorable con pesos 0,7 y 0,3. ¿Qué obtiene?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 0,7×8+0,3×5=7,1 en escalas comparables. Revisa sensibilidad a los pesos.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Decisiones multiatributo](https://es.wikipedia.org/wiki/Special:Search?search=Decisiones%20multiatributo) · Multiple-Attribute Decision-Making · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Compensatory Techniques» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'suma', 'nombre': 'Suma', 'alias': ['adición'], 'base': ['numero'], 'ayuda': [], 'debajo': ['numero'], 'problema': '¿Cuándo podemos juntar dos conteos?', 'mecanismo': 'Para conjuntos disjuntos suma sus cantidades. Con solapamiento, descuenta lo contado dos veces.', 'prueba': 'Dos grupos de tres comparten una persona. ¿Cuántas personas distintas hay?', 'contraste': 'Cinco. La suma directa cuenta seis participaciones.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Suma'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Non-Compensatory Techniques». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
