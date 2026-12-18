---
id: swe-13-4
tipo: unidad
titulo: Ingeniería de seguridad para sistemas de software
orden: 4
procedencia: fuente
codigo: SWE 13.4
correspondencias:
- SWEBOK v4 13.4
relacionados: []
estado: sin-empezar
titulo_original: Security Engineering for Software Systems
---

# Ingeniería de seguridad para sistemas de software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.4 "Security Engineering for Software Systems" · **Título original:** Security Engineering for Software Systems

## Temas

- Security Requirements ^t01
- Security Design ^t02
- Security Patterns ^t03
- Construction for Security ^t04
- Security Testing ^t05
- Vulnerability Management ^t06

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.3 - Ingeniería y procesos de seguridad]] · [[SWE 13.5 - Herramientas de seguridad del software]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿En qué partes de la cadena de construcción se deposita confianza además del código fuente que leemos? [[thompson-1984|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Dibuja qué información cruza una frontera de confianza. ¿Qué datos podría el sistema dejar de transmitir?

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-13-4 --niveles 1`.

**Para estudiar un tema concreto** · Traza el recorrido de una entrada ficticia y anota las garantías de cada componente. Define qué debe rechazarse y cómo verificar el rechazo con un caso de prueba inocuo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 13.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué el servidor debe aplicar permisos aunque la interfaz oculte ciertas acciones?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La interfaz es una representación del estado. La decisión de acceso debe residir en el límite que controla los datos.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Ingeniería de seguridad para sistemas de software](https://es.wikipedia.org/wiki/Special:Search?search=Ingenier%C3%ADa%20de%20seguridad%20para%20sistemas%20de%20software) · Security Engineering for Software Systems · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security Requirements» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Vulnerability Management». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
