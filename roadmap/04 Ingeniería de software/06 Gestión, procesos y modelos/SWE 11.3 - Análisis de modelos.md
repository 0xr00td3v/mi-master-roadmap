---
id: swe-11-3
tipo: unidad
titulo: Análisis de modelos
orden: 13
procedencia: fuente
codigo: SWE 11.3
correspondencias:
- SWEBOK v4 11.3
relacionados: []
estado: sin-empezar
titulo_original: Analysis of Models
---

# Análisis de modelos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Gestión, procesos y modelos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 11 (Software Engineering Models and Methods), sección 11.3 "Analysis of Models" · **Título original:** Analysis of Models

## Temas

- Analyzing for Completeness ^t01
- Analyzing for Consistency ^t02
- Analyzing for Correctness ^t03
- Analyzing for Traceability ^t04
- Analyzing for Interaction ^t05

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[brooks-mmm|The Mythical Man-Month: Essays on Software Engineering]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 11.2 - Tipos de modelos]] · [[SWE 11.4 - Métodos de ingeniería de software]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué duplicar el equipo puede no reducir el tiempo de entrega a la mitad? [[brooks-mmm|Lectura de contexto]]

**Idea de base** · ¿Qué sigue siendo cierto tras cada paso?

Recorre todas las transiciones de un modelo pequeño. Identifica un estado inalcanzable y justifica el descarte.

**Si te atascas** · [[Atlas por capas#Invariante|Invariante]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-11-3 --niveles 1`.

**Para estudiar un tema concreto** · Representa tres tareas con una dependencia y un recurso limitado. Estima plazos con y sin espera. Explica qué pierde el modelo al sumar horas individuales. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 11.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo detectarías un estado de pedido del que no se puede salir?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Examina nodos alcanzables sin ruta hacia un estado terminal previsto. Distingue terminales legítimos de bloqueos.

Practica en la terminal con `python3 estudio.py examen --tema swe-11-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis de modelos](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20de%20modelos) · Analysis of Models · [[Def · Camino crítico|Camino crítico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Analyzing for Completeness» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Camino crítico
> {'id': 'invariante', 'nombre': 'Invariante', 'alias': ['invariante de bucle'], 'base': ['prueba', 'algoritmo'], 'ayuda': [], 'debajo': ['prueba'], 'problema': '¿Qué sigue siendo cierto tras cada paso?', 'mecanismo': 'Establece la propiedad inicial y comprueba su conservación. Añade una razón separada para terminar.', 'prueba': '¿Mantener x positivo demuestra que el bucle terminará?', 'contraste': 'No. Repetir x=1 lo conserva indefinidamente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Invariante'}
>
> Dos tareas paralelas de 3 y 5 días seguidas por una de 2 requieren al menos 7 días.
>
> **Prueba** · Dibuja el grafo y calcula qué reducción cambia la fecha final.
>
> **Lectura de contraste** · SWEBOK v4, caps. 9–11. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Analyzing for Interaction». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software process](https://arxiv.org/search/?query=software+process&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
