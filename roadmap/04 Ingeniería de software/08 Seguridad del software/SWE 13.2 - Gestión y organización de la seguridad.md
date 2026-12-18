---
id: swe-13-2
tipo: unidad
titulo: Gestión y organización de la seguridad
orden: 2
procedencia: fuente
codigo: SWE 13.2
correspondencias:
- SWEBOK v4 13.2
relacionados: []
estado: sin-empezar
titulo_original: Security Management and Organization
---

# Gestión y organización de la seguridad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.2 "Security Management and Organization" · **Título original:** Security Management and Organization

## Temas

- Capability Maturity Model ^t01
- Information Security Management System ^t02
- Agile Practice for Software Security ^t03

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.1 - Fundamentos de seguridad del software]] · [[SWE 13.3 - Ingeniería y procesos de seguridad]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿En qué partes de la cadena de construcción se deposita confianza además del código fuente que leemos? [[thompson-1984|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Asigna responsabilidades de actualización y revisión. ¿Qué ocurre cuando falta la persona que conoce una dependencia?

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-13-2 --niveles 1`.

**Para estudiar un tema concreto** · Traza el recorrido de una entrada ficticia y anota las garantías de cada componente. Define qué debe rechazarse y cómo verificar el rechazo con un caso de prueba inocuo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 13.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Quién debería aprobar una excepción temporal a un control de seguridad?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El responsable autorizado del riesgo, con alcance, fecha de caducidad y medidas compensatorias documentadas.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión y organización de la seguridad](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20y%20organizaci%C3%B3n%20de%20la%20seguridad) · Security Management and Organization · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Capability Maturity Model» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Agile Practice for Software Security». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
