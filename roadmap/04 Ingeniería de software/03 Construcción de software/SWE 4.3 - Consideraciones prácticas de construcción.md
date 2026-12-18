---
id: swe-4-3
tipo: unidad
titulo: Consideraciones prácticas de construcción
orden: 3
procedencia: fuente
codigo: SWE 4.3
correspondencias:
- SWEBOK v4 4.3
relacionados: []
estado: sin-empezar
titulo_original: Practical Considerations
---

# Consideraciones prácticas de construcción

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Construcción de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 4 (Software Construction), sección 4.3 "Practical Considerations" · **Título original:** Practical Considerations

## Temas

- Construction Design ^t01
- Construction Languages ^t02
- Coding ^t03
- Construction Testing ^t04
- Reuse in Construction ^t05
- Construction Quality ^t06
- Integration ^t07
- Cross-Platform Development and Migration ^t08

## Fuentes para investigar

- [[missing-semester|2020 Lectures · Missing Semester]] · acceso: abierto
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[pro-git|Git]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 4.2 - Gestión de la construcción]] · [[SWE 4.4 - Tecnologías de construcción]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo hacer visible la intención de un programa para que otra persona pueda revisarlo y cambiarlo años después? [[knuth-1984|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Traza un recurso desde su adquisición hasta cada salida posible. ¿Qué camino de error rompe la liberación?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-4-3 --niveles 1`.

**Para estudiar un tema concreto** · Explica qué propiedad hace comprensible una modificación pequeña. Compara dos versiones con el mismo comportamiento y razona sobre lectura, prueba y mantenimiento. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 4.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué debe hacer un importador si la tercera entrada es inválida?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Depende del contrato. Puede rechazar el lote antes de escribir o importar válidas y detallar omisiones. Una actualización parcial silenciosa es problemática.

Practica en la terminal con `python3 estudio.py examen --tema swe-4-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Consideraciones prácticas de construcción](https://es.wikipedia.org/wiki/Special:Search?search=Consideraciones%20pr%C3%A1cticas%20de%20construcci%C3%B3n) · Practical Considerations · [[Def · Contrato|Contrato]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Construction Design» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Contrato
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Una longitud acotada nunca supera n. Con n=0 no necesita leer ningún carácter.
>
> **Prueba** · Formula una postcondición comprobable y un caso de frontera.
>
> **Lectura de contraste** · SWEBOK v4, cap. 4. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Cross-Platform Development and Migration». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [code review](https://arxiv.org/search/?query=code+review&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
