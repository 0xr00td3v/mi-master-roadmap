---
id: swe-15-8
tipo: unidad
titulo: Estimación
orden: 8
procedencia: fuente
codigo: SWE 15.8
correspondencias:
- SWEBOK v4 15.8
relacionados: []
estado: sin-empezar
titulo_original: Estimation
---

# Estimación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.8 "Estimation" · **Título original:** Estimation

## Temas

- Expert Judgment ^t01
- Analogy ^t02
- Decomposition ^t03
- Parametric ^t04
- Multiple Estimates ^t05
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.7 - Activos intangibles]] · [[SWE 15.9 - Consideraciones prácticas de economía]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿A quién representan las mediciones?

Distingue estimación central de intervalo plausible. Usa tres proyectos históricos y explica el riesgo de extrapolar.

**Si te atascas** · [[Atlas por capas#Muestra estadística|Muestra estadística]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-8 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.8.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué comunicar una estimación de 3 a 6 días en vez de una cifra única?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Muestra incertidumbre. Incluye supuestos y qué descubrimiento obligaría a actualizar el intervalo.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-8 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estimación](https://es.wikipedia.org/wiki/Special:Search?search=Estimaci%C3%B3n) · Estimation · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Expert Judgment» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'datos', 'nombre': 'Muestra estadística', 'alias': ['estadística', 'datos', 'muestra'], 'base': ['conjunto', 'modelo'], 'ayuda': ['prob'], 'debajo': ['conjunto', 'evidencia'], 'problema': '¿A quién representan las mediciones?', 'mecanismo': 'Identifica población, regla de selección, unidad observada y valores ausentes antes de agregar.', 'prueba': '¿Más respuestas voluntarias eliminan el sesgo de selección?', 'contraste': 'Pueden reducir variación sin corregir quién participa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestra%20estad%C3%ADstica'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Multiple Estimates». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
