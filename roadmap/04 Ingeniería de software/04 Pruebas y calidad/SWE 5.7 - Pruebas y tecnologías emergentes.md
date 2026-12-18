---
id: swe-5-7
tipo: unidad
titulo: Pruebas y tecnologías emergentes
orden: 7
procedencia: fuente
codigo: SWE 5.7
correspondencias:
- SWEBOK v4 5.7
relacionados: []
estado: sin-empezar
titulo_original: Testing of and Testing Through Emerging Technologies
---

# Pruebas y tecnologías emergentes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 5 (Software Testing Fundamentals), sección 5.7 "Testing of and Testing Through Emerging Technologies" · **Título original:** Testing of and Testing Through Emerging Technologies

## Temas

- Testing of Emerging Technologies ^t01
- Testing Through Emerging Technologies ^t02

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 5.6 - Pruebas en procesos y dominios]] · [[SWE 5.8 - Herramientas de prueba]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué relación existe entre un requisito universal y una colección finita de ejemplos que han pasado? [[hoare-1969|Lectura de contexto]]

**Idea de base** · ¿Cómo ajustar una regla a ejemplos sin confundir recuerdo con generalización?

Distingue respuesta exacta de propiedad esperada en una salida variable. ¿Cómo informarías la dispersión de resultados?

**Si te atascas** · [[Atlas por capas#Aprendizaje automático|Aprendizaje automático]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-5-7 --niveles 1`.

**Para estudiar un tema concreto** · Declara el resultado esperado y cómo lo conocerías de manera independiente. Prueba un caso ordinario y otro de frontera. ¿Qué error sobreviviría a ambos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 5.7.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo evaluarías un modelo con resultados variables sin comparar un único texto exacto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Define propiedades de salida, conjunto de casos, repeticiones, tolerancia y revisión de errores relevantes.

Practica en la terminal con `python3 estudio.py examen --tema swe-5-7 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Pruebas y tecnologías emergentes](https://es.wikipedia.org/wiki/Special:Search?search=Pruebas%20y%20tecnolog%C3%ADas%20emergentes) · Testing of and Testing Through Emerging Technologies · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Testing of Emerging Technologies» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> {'id': 'ml', 'nombre': 'Aprendizaje automático', 'alias': ['machine learning', 'inteligencia artificial', 'generalización', 'IA'], 'base': ['funcion', 'datos'], 'ayuda': ['grad', 'prob'], 'debajo': ['grad', 'datos'], 'problema': '¿Cómo ajustar una regla a ejemplos sin confundir recuerdo con generalización?', 'mecanismo': 'Separa ajuste y evaluación. En modelos diferenciables puedes reducir una pérdida mediante gradientes. También existen otros métodos.', 'prueba': '¿Qué demuestra acierto perfecto en entrenamiento?', 'contraste': 'Que se acertó ese conjunto. Falta comprobar casos independientes representativos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Aprendizaje%20autom%C3%A1tico'}
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Testing Through Emerging Technologies». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
