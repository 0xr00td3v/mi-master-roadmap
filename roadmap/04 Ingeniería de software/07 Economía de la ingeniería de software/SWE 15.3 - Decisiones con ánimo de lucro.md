---
id: swe-15-3
tipo: unidad
titulo: Decisiones con ánimo de lucro
orden: 3
procedencia: fuente
codigo: SWE 15.3
correspondencias:
- SWEBOK v4 15.3
relacionados: []
estado: sin-empezar
titulo_original: For-Profit Decision-Making
---

# Decisiones con ánimo de lucro

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.3 "For-Profit Decision-Making" · **Título original:** For-Profit Decision-Making

## Temas

- Minimum Acceptable Rate of Return ^t01
- Economic Life ^t02
- Planning Horizon ^t03
- Replacement Decisions ^t04
- Retirement Decisions ^t05
- Advanced For-Profit Decision Considerations ^t06
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.2 - Proceso de toma de decisiones]] · [[SWE 15.4 - Decisiones sin ánimo de lucro]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Dibuja ingresos y costes frente a ventas. Señala el cruce y el supuesto de que los costes variables sean constantes.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-3 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un producto cuesta 600 al mes y deja margen de 12 por usuario. ¿Cuál es el umbral de equilibrio?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 50 usuarios cubren el coste fijo. Se necesitan más para obtener beneficio positivo.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Decisiones con ánimo de lucro](https://es.wikipedia.org/wiki/Special:Search?search=Decisiones%20con%20%C3%A1nimo%20de%20lucro) · For-Profit Decision-Making · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Minimum Acceptable Rate of Return» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Advanced For-Profit Decision Considerations». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
