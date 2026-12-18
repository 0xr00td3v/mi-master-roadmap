---
id: swe-10-1
tipo: unidad
titulo: Fundamentos de procesos
orden: 8
procedencia: fuente
codigo: SWE 10.1
correspondencias:
- SWEBOK v4 10.1
relacionados: []
estado: sin-empezar
titulo_original: Software Engineering Process Fundamentals
---

# Fundamentos de procesos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Gestión, procesos y modelos]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 10 (Software Engineering Process), sección 10.1 "Software Engineering Process Fundamentals" · **Título original:** Software Engineering Process Fundamentals

## Temas

- Introduction ^t01
- Software Engineering Process Definition ^t02

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[brooks-mmm|The Mythical Man-Month: Essays on Software Engineering]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 9.7 - Herramientas de gestión]] · [[SWE 10.2 - Ciclos de vida]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué duplicar el equipo puede no reducir el tiempo de entrega a la mitad? [[brooks-mmm|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Separa entradas, actividades y resultados de un proceso. ¿Qué parte es una decisión local y qué parte una obligación externa?

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-10-1 --niveles 1`.

**Para estudiar un tema concreto** · Representa tres tareas con una dependencia y un recurso limitado. Estima plazos con y sin espera. Explica qué pierde el modelo al sumar horas individuales. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 10.1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia un proceso definido de una simple lista de actividades?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Entradas, responsables, salidas y condiciones para pasar a la siguiente actividad permiten repetirlo y evaluarlo.

Practica en la terminal con `python3 estudio.py examen --tema swe-10-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de procesos](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20procesos) · Software Engineering Process Fundamentals · [[Def · Camino crítico|Camino crítico]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Introduction» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Camino crítico
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Dos tareas paralelas de 3 y 5 días seguidas por una de 2 requieren al menos 7 días.
>
> **Prueba** · Dibuja el grafo y calcula qué reducción cambia la fecha final.
>
> **Lectura de contraste** · SWEBOK v4, caps. 9–11. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Software Engineering Process Definition». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software process](https://arxiv.org/search/?query=software+process&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
