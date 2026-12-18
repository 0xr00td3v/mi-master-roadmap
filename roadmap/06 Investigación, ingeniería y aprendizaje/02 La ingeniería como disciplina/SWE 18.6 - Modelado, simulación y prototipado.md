---
id: swe-18-6
tipo: unidad
titulo: Modelado, simulación y prototipado
orden: 4
procedencia: fuente
codigo: SWE 18.6
correspondencias:
- SWEBOK v4 18.6
relacionados: []
estado: sin-empezar
titulo_original: Modeling, Simulation, and Prototyping
---

# Modelado

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[La ingeniería como disciplina]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.6 "Modeling, Simulation, and Prototyping" · **Título original:** Modeling, Simulation, and Prototyping

## Temas

- Modeling ^t01
- Simulation ^t02
- Prototyping ^t03

## Fuentes para investigar

- [[dym-2005|Engineering Design Thinking, Teaching, and Learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.3 - Abstracción y encapsulación]] · [[SWE 18.8 - Normas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo elegir entre soluciones funcionales cuando fiabilidad, coste y tiempo apuntan en direcciones distintas? [[dym-2005|Lectura de contexto]]

**Idea de base** · ¿Qué observación separa dos explicaciones?

Distingue verificar que el simulador cumple su ecuación de validar la ecuación contra mediciones.

**Si te atascas** · [[Atlas por capas#Control experimental|Control experimental]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-6 --niveles 1`.

**Para estudiar un tema concreto** · Explicita objetivo, restricciones y margen de error. Compara dos diseños bajo la misma carga y muestra una condición en que cambie tu preferencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo comprobar si un simulador de caída libre sirve para un experimento corto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Compara con una solución analítica o mediciones independientes, reduce el paso temporal y declara el rango donde ignorar rozamiento es razonable.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Modelado, simulación y prototipado](https://es.wikipedia.org/wiki/Special:Search?search=Modelado%2C%20simulaci%C3%B3n%20y%20prototipado) · Modeling, Simulation, and Prototyping · [[Def · Restricción de diseño|Restricción de diseño]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Modeling» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Restricción de diseño
> {'id': 'experimento', 'nombre': 'Control experimental', 'alias': ['experimento', 'método científico'], 'base': ['modelo', 'evidencia'], 'ayuda': ['datos', 'hipotesis'], 'debajo': ['hipotesis', 'evidencia'], 'problema': '¿Qué observación separa dos explicaciones?', 'mecanismo': 'Compara condiciones controladas y anticipa fuentes de confusión y error.', 'prueba': '¿Medir de nuevo con otro equipo y otro algoritmo aísla la mejora?', 'contraste': 'No permite atribuirla a uno solo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Control%20experimental'}
>
> Un búfer de 512 bytes no cabe en un presupuesto libre de 384 aunque mejore la velocidad.
>
> **Prueba** · Diseña dos alternativas y justifica cuál conserva margen de memoria.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[04 · Punteros y reserva]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Prototyping». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems engineering](https://arxiv.org/search/?query=systems+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
