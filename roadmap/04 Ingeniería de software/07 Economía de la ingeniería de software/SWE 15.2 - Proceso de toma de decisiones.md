---
id: swe-15-2
tipo: unidad
titulo: Proceso de toma de decisiones
orden: 2
procedencia: fuente
codigo: SWE 15.2
correspondencias:
- SWEBOK v4 15.2
relacionados: []
estado: sin-empezar
titulo_original: The Engineering Decision-Making Process
---

# Proceso de toma de decisiones

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.2 "The Engineering Decision-Making Process" · **Título original:** The Engineering Decision-Making Process

## Temas

- Process Overview ^t01
- Understand the Real Problem ^t02
- Identify All Reasonable Technically Feasible Solutions ^t03
- Define the Selection Criteria ^t04
- Evaluate Each Alternative Against the Selection Criteria ^t05
- Select the Preferred Alternative ^t06
- Monitor the Performance of the Selected Alternative ^t07
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.1 - Fundamentos de economía de la ingeniería]] · [[SWE 15.3 - Decisiones con ánimo de lucro]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Distingue restricciones obligatorias y preferencias. ¿Qué opción queda descartada aunque tenga muy buena puntuación media?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-2 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos opciones satisfacen los requisitos. ¿Qué definir antes de puntuar cada una?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Criterios, pesos, restricciones obligatorias, escalas y cómo resolver incertidumbres.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Proceso de toma de decisiones](https://es.wikipedia.org/wiki/Special:Search?search=Proceso%20de%20toma%20de%20decisiones) · The Engineering Decision-Making Process · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Process Overview» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Monitor the Performance of the Selected Alternative». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
