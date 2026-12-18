---
id: swe-15-9
tipo: unidad
titulo: Consideraciones prácticas de economía
orden: 9
procedencia: fuente
codigo: SWE 15.9
correspondencias:
- SWEBOK v4 15.9
relacionados: []
estado: sin-empezar
titulo_original: Practical Considerations
---

# Consideraciones prácticas de economía

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Economía de la ingeniería de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 15 (Software Engineering Economics), sección 15.9 "Practical Considerations" · **Título original:** Practical Considerations

## Temas

- Business Case ^t01
- Multiple-Currency Analysis ^t02
- Systems Thinking ^t03
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 15.8 - Estimación]] · [[SWE 15.10 - Conceptos relacionados]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo decidir entre construir y reutilizar algo cuando el coste inicial oculta el mantenimiento futuro? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué se sacrifica al elegir?

Dibuja el coste de mantener dos opciones abiertas. ¿Qué información futura justificaría posponer una elección?

**Si te atascas** · [[Atlas por capas#Coste de oportunidad|Coste de oportunidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-15-9 --niveles 1`.

**Para estudiar un tema concreto** · Formula dos alternativas con la misma unidad y horizonte. Incluye el coste de la alternativa descartada y localiza un supuesto que invierta la decisión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 15.9.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un proveedor cobra poco al entrar pero mucho por exportar datos. ¿Qué comparación falta?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Coste total de operación y salida durante el horizonte de uso, incluyendo migración y dependencia.

Practica en la terminal con `python3 estudio.py examen --tema swe-15-9 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Consideraciones prácticas de economía](https://es.wikipedia.org/wiki/Special:Search?search=Consideraciones%20pr%C3%A1cticas%20de%20econom%C3%ADa) · Practical Considerations · [[Def · Coste de oportunidad|Coste de oportunidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Business Case» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coste de oportunidad
> {'id': 'coste', 'nombre': 'Coste de oportunidad', 'alias': ['economía'], 'base': ['valor'], 'ayuda': ['medida'], 'debajo': ['valor'], 'problema': '¿Qué se sacrifica al elegir?', 'mecanismo': 'Identifica la mejor alternativa viable descartada y su beneficio perdido.', 'prueba': '¿Una herramienta gratuita tiene coste de oportunidad?', 'contraste': 'Aprenderla ocupa tiempo que podrías dedicar a otra alternativa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Coste%20de%20oportunidad'}
>
> Automatizar cuesta 4 h y ahorra 15 min por uso. Sin mantenimiento se igualan costes a los 16 usos.
>
> **Prueba** · Añade mantenimiento mensual y analiza cuándo compensa.
>
> **Lectura de contraste** · SWEBOK v4, cap. 15. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Systems Thinking». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [econ.GN](https://arxiv.org/list/econ.GN/recent) · [technology adoption](https://arxiv.org/search/?query=technology+adoption&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
