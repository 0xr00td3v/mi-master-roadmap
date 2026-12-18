---
id: swe-13-6
tipo: unidad
titulo: Seguridad específica de dominio
orden: 6
procedencia: fuente
codigo: SWE 13.6
correspondencias:
- SWEBOK v4 13.6
relacionados: []
estado: sin-empezar
titulo_original: Domain-Specific Software Security
---

# Seguridad específica de dominio

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.6 "Domain-Specific Software Security" · **Título original:** Domain-Specific Software Security

## Temas

- Security for Container and Cloud ^t01
- Security for IoT Software ^t02
- Security for Machine Learning-Based ^t03

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.5 - Herramientas de seguridad del software]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿En qué partes de la cadena de construcción se deposita confianza además del código fuente que leemos? [[thompson-1984|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Compara requisitos de conservación de datos de dos contextos distintos. ¿Qué decisión exige consultar la normativa local?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-13-6 --niveles 1`.

**Para estudiar un tema concreto** · Traza el recorrido de una entrada ficticia y anota las garantías de cada componente. Define qué debe rechazarse y cómo verificar el rechazo con un caso de prueba inocuo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 13.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué requisito adicional considerar en software que muestra historias clínicas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Limita el acceso por función, registra accesos apropiadamente y protege datos sensibles según las obligaciones aplicables.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Seguridad específica de dominio](https://es.wikipedia.org/wiki/Special:Search?search=Seguridad%20espec%C3%ADfica%20de%20dominio) · Domain-Specific Software Security · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security for Container and Cloud» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Security for Machine Learning-Based». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
