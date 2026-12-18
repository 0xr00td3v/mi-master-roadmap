---
id: own-his-02
tipo: unidad
titulo: Lenguajes, sistemas operativos y la industria del software (1950-1975)
orden: 3
procedencia: sintesis
codigo: HIS-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Lenguajes

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Historia de la computación]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Computer History Museum

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- High-level languages and compilers ^t01
- Time-sharing and early operating systems ^t02
- Structured programming and the software crisis ^t03
- The relational model ^t04

## Fuentes para investigar

- [[backus-1978|Can programming be liberated from the von Neumann style?: a functional style and its algebra of programs]] · acceso: restringido
- [[cook-1971|The complexity of theorem-proving procedures]] · acceso: restringido
- [[mccarthy-1960|Recursive functions of symbolic expressions and their computation by machine, Part I]] · acceso: restringido
- [[ritchie-thompson-1974|The UNIX time-sharing system]] · acceso: restringido
- [[chm-timeline|Welcome – Timeline of Computer History – Computer History Museum]] · acceso: abierto
- [[codd-1970|A relational model of data for large shared data banks]] · acceso: restringido
- [[dijkstra-1968|Letters to the editor: go to statement considered harmful]] · acceso: restringido
- [[ewd-archive|E.W.Dijkstra Archive: Home page]] · acceso: abierto
- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[shannon-1948|A Mathematical Theory of Communication]] · acceso: restringido
- [[thompson-1984|Reflections on trusting trust]] · acceso: restringido
- [[turing-1936|On Computable Numbers, with an Application to the Entscheidungsproblem]] · acceso: restringido
- [[vaswani-2017|Attention Is All You Need]] · acceso: abierto
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[HIS-01 - Fundamentos teóricos (1936-1950)]] · [[HIS-03 - Microprocesadores, computación personal e Internet (1970-1995)]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué distingue proponer una idea, construirla, difundirla y convertirla en una práctica común? [[chm-timeline|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir lo que se dijo entonces de una lectura posterior?

Compara una descripción temprana de Unix con un manual actual. ¿Qué restricción técnica de entonces explica una interfaz?

**Si te atascas** · [[Atlas por capas#Fuente primaria|Fuente primaria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-his-02 --niveles 1`.

**Para estudiar un tema concreto** · Localiza una fuente de época y una retrospectiva. Distingue concebir, construir y difundir. ¿Qué fecha o prioridad quedaría en duda si retiraras una fuente? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HIS-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué ventaja histórica aportó reescribir gran parte de UNIX en C frente a mantenerlo todo en ensamblador?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Facilitó trasladar código entre arquitecturas, aunque continuaron existiendo componentes dependientes del hardware.

Practica en la terminal con `python3 estudio.py examen --tema own-his-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Lenguajes, sistemas operativos y la industria del software (1950-1975)](https://es.wikipedia.org/wiki/Special:Search?search=Lenguajes%2C%20sistemas%20operativos%20y%20la%20industria%20del%20software%20%281950-1975%29) · [[Def · Fuente primaria|Fuente primaria]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «High-level languages and compilers» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Fuente primaria
> {'id': 'historica', 'nombre': 'Fuente primaria', 'alias': ['historia', 'fuentes primarias'], 'base': ['evidencia'], 'ayuda': [], 'debajo': ['evidencia'], 'problema': '¿Cómo distinguir lo que se dijo entonces de una lectura posterior?', 'mecanismo': 'Identifica fecha, autoría, destinatario y contexto. Una fuente es primaria respecto a una pregunta concreta.', 'prueba': '¿Una patente demuestra adopción comercial?', 'contraste': 'Documenta una reivindicación registrada. La adopción requiere otra evidencia.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fuente%20primaria'}
>
> El artículo de UNIX de 1974 describe decisiones de su época. No documenta por sí solo el Linux actual.
>
> **Prueba** · Contrasta una llamada histórica con la documentación actual y fecha ambas fuentes.
>
> **Lectura de contraste** · Ritchie y Thompson, The UNIX Time-Sharing System, 1974. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «The relational model». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GL](https://arxiv.org/list/cs.GL/recent) · [history of computing](https://arxiv.org/search/?query=history+of+computing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
