---
id: swe-18-3
tipo: unidad
titulo: Abstracción y encapsulación
orden: 3
procedencia: fuente
codigo: SWE 18.3
correspondencias:
- SWEBOK v4 18.3
relacionados: []
estado: sin-empezar
titulo_original: Abstraction and Encapsulation
---

# Abstracción y encapsulación

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[La ingeniería como disciplina]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.3 "Abstraction and Encapsulation" · **Título original:** Abstraction and Encapsulation

## Temas

- Levels of Abstraction ^t01
- Encapsulation ^t02
- Hierarchy ^t03
- Alternate Abstractions ^t04

## Fuentes para investigar

- [[dym-2005|Engineering Design Thinking, Teaching, and Learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.2 - Diseño en ingeniería]] · [[SWE 18.6 - Modelado, simulación y prototipado]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo elegir entre soluciones funcionales cuando fiabilidad, coste y tiempo apuntan en direcciones distintas? [[dym-2005|Lectura de contexto]]

**Idea de base** · ¿Cómo razonar sin reproducir el mundo entero?

Dibuja una interfaz y dos implementaciones. ¿Qué detalle oculto se filtra si el usuario depende del tiempo de respuesta?

**Si te atascas** · [[Atlas por capas#Modelo|Modelo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-3 --niveles 1`.

**Para estudiar un tema concreto** · Explicita objetivo, restricciones y margen de error. Compara dos diseños bajo la misma carga y muestra una condición en que cambie tu preferencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo cambiarías de array a lista sin afectar a los clientes de una pila?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Oculta la representación y conserva el contrato observable de insertar, retirar y consultar vacío. Revisa también garantías de coste.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Abstracción y encapsulación](https://es.wikipedia.org/wiki/Special:Search?search=Abstracci%C3%B3n%20y%20encapsulaci%C3%B3n) · Abstraction and Encapsulation · [[Def · Restricción de diseño|Restricción de diseño]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Levels of Abstraction» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Restricción de diseño
> {'id': 'modelo', 'nombre': 'Modelo', 'alias': ['abstracción', 'modelado'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Cómo razonar sin reproducir el mundo entero?', 'mecanismo': 'Selecciona variables, relaciones y un dominio de validez.', 'prueba': '¿Puede un mapa del metro predecir distancias a pie?', 'contraste': 'Puede conservar conexiones perdiendo escala y posición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Modelo'}
>
> Un búfer de 512 bytes no cabe en un presupuesto libre de 384 aunque mejore la velocidad.
>
> **Prueba** · Diseña dos alternativas y justifica cuál conserva margen de memoria.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[04 · Punteros y reserva]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Alternate Abstractions». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems engineering](https://arxiv.org/search/?query=systems+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
