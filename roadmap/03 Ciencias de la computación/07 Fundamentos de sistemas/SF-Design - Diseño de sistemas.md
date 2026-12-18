---
id: cs-sf-design
tipo: unidad
titulo: Diseño de sistemas
orden: 8
procedencia: fuente
codigo: SF-Design
correspondencias:
- CS2023 SF-Design
relacionados:
- cs-pdc-evaluation
estado: sin-empezar
titulo_original: System Design
---

# Diseño de sistemas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Design "System Design" · **Título original:** System Design

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe common criteria of system design. ^o01
2. Given the functionality requirements of a system and its key design criteria, provide a high-level design of this system. ^o02
3. Describe the design of some representative systems. ^o03

## Temas

- Common criteria of system design (e.g., liveness, safety, robustness, scalability, and security) · *CS Core* ^t01
- Designs of representative systems (e.g., Apache web server, Spark, and Linux) · *KA Core* ^t02

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[PDC-Evaluation - Evaluación]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Security - Seguridad del sistema]] · [[SF-SEP - Sociedad, ética y profesión en sistemas]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Dibuja una frontera de fallo entre dos componentes. Cambia la ubicación del estado y revisa cómo se recuperan.

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-design --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Design.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un cliente repite una solicitud tras un corte. ¿Cómo evitar registrar dos veces la misma compra?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Usa un identificador estable por operación y registra atómicamente su resultado para reutilizarlo ante reintentos.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-design --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Diseño de sistemas](https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20sistemas) · System Design · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Common criteria of system design (e.g., liveness, safety, robustness, scalability, and security)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Designs of representative systems (e.g., Apache web server, Spark, and Linux)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
