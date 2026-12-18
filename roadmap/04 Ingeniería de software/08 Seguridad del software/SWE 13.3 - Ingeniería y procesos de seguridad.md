---
id: swe-13-3
tipo: unidad
titulo: Ingeniería y procesos de seguridad
orden: 3
procedencia: fuente
codigo: SWE 13.3
correspondencias:
- SWEBOK v4 13.3
relacionados: []
estado: sin-empezar
titulo_original: Software Security Engineering and Processes
---

# Ingeniería y procesos de seguridad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.3 "Software Security Engineering and Processes" · **Título original:** Software Security Engineering and Processes

## Temas

- Security Engineering and Secure Development Life Cycle (SDLC) ^t01
- Common Criteria for Information Technology Security Evaluation ^t02

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.2 - Gestión y organización de la seguridad]] · [[SWE 13.4 - Ingeniería de seguridad para sistemas de software]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿En qué partes de la cadena de construcción se deposita confianza además del código fuente que leemos? [[thompson-1984|Lectura de contexto]]

**Idea de base** · ¿Qué respalda una afirmación?

Vincula una exigencia de protección a una revisión de diseño y una prueba de aceptación defensiva.

**Si te atascas** · [[Atlas por capas#Evidencia|Evidencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-13-3 --niveles 1`.

**Para estudiar un tema concreto** · Traza el recorrido de una entrada ficticia y anota las garantías de cada componente. Define qué debe rechazarse y cómo verificar el rechazo con un caso de prueba inocuo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 13.3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo llevar «solo el dueño puede editar» desde requisito hasta verificación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Define identidad y propiedad, aplica la regla en el servicio y prueba edición propia, ajena y sin sesión.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Ingeniería y procesos de seguridad](https://es.wikipedia.org/wiki/Special:Search?search=Ingenier%C3%ADa%20y%20procesos%20de%20seguridad) · Software Security Engineering and Processes · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security Engineering and Secure Development Life Cycle (SDLC)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> {'id': 'evidencia', 'nombre': 'Evidencia', 'alias': ['epistemología'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué respalda una afirmación?', 'mecanismo': 'Conserva procedencia, observación y paso inferencial por separado.', 'prueba': '¿Dos artículos que citan el mismo ensayo son dos ensayos?', 'contraste': 'Ambos dependen de una misma medición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Evidencia'}
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Common Criteria for Information Technology Security Evaluation». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
