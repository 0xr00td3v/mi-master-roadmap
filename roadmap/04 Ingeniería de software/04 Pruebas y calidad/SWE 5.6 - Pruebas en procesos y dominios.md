---
id: swe-5-6
tipo: unidad
titulo: Pruebas en procesos y dominios
orden: 6
procedencia: fuente
codigo: SWE 5.6
correspondencias:
- SWEBOK v4 5.6
relacionados: []
estado: sin-empezar
titulo_original: Software Testing in the Development Processes and the Application Domains
---

# Pruebas en procesos y dominios

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 5 (Software Testing Fundamentals), sección 5.6 "Software Testing in the Development Processes and the Application Domains" · **Título original:** Software Testing in the Development Processes and the Application Domains

## Temas

- Testing Inside Software Development Processes 6.1.1. Testing in Traditional Processes 6.1.2. Testing in Line with Shift-Left Movement ^t01
- Testing in the Application Domains ^t02

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 5.5 - Proceso de pruebas]] · [[SWE 5.7 - Pruebas y tecnologías emergentes]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué relación existe entre un requisito universal y una colección finita de ejemplos que han pasado? [[hoare-1969|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Compara el daño de un fallo en una agenda y un instrumento médico. ¿Qué exigencia de evidencia debería cambiar?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-5-6 --niveles 1`.

**Para estudiar un tema concreto** · Declara el resultado esperado y cómo lo conocerías de manera independiente. Prueba un caso ordinario y otro de frontera. ¿Qué error sobreviviría a ambos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 5.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué una prueba de interfaz de escritorio no cubre completamente una aplicación móvil?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Cambian ciclo de vida, permisos, orientación y conectividad. Añade interrupciones y reanudación en el entorno objetivo.

Practica en la terminal con `python3 estudio.py examen --tema swe-5-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Pruebas en procesos y dominios](https://es.wikipedia.org/wiki/Special:Search?search=Pruebas%20en%20procesos%20y%20dominios) · Software Testing in the Development Processes and the Application Domains · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Testing Inside Software Development Processes 6.1.1. Testing in Traditional Processes 6.1.2. Testing in Line with Shift-Left Movement» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Testing in the Application Domains». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
