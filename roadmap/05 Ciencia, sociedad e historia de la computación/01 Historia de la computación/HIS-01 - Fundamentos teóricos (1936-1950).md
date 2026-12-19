---
id: own-his-01
tipo: unidad
titulo: Fundamentos teóricos (1936-1950)
orden: 2
procedencia: sintesis
codigo: HIS-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Fundamentos teóricos (1936-1950)

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Historia de la computación]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Turing 1936, Shannon 1948, von Neumann 1945, Computer History Museum

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Computability and the universal machine ^t01
- Information theory ^t02
- The stored-program architecture ^t03
- Electromechanical and early electronic computers ^t04

## Fuentes para investigar

- [[hamming-1950|Error Detecting and Error Correcting Codes]] · acceso: restringido
- [[shannon-1938|A symbolic analysis of relay and switching circuits]] · acceso: restringido
- [[turing-1950|I.—COMPUTING MACHINERY AND INTELLIGENCE]] · acceso: restringido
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

[[Seminarios por área]] · [[SEP-History - Historia de la computación (CS2023)]] · [[HIS-02 - Lenguajes, sistemas operativos y la industria del software (1950-1975)]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué distingue proponer una idea, construirla, difundirla y convertirla en una práctica común? [[chm-timeline|Lectura de contexto]]

**Idea de base** · ¿Cómo escribo pasos que cualquiera siga sin dudar y que terminen?

Separa la pregunta de si existe un procedimiento de la de cuánto tarda. Reconstruye un paso de una máquina abstracta.

**Si te atascas** · [[algoritmo|Algoritmo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-his-01 --niveles 1`.

**Para estudiar un tema concreto** · Localiza una fuente de época y una retrospectiva. Distingue concebir, construir y difundir. ¿Qué fecha o prioridad quedaría en duda si retiraras una fuente? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "HIS-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué distingue la máquina abstracta de Turing de 1936 de un computador electrónico concreto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Es un modelo matemático de cómputo para razonar sobre procedimientos y límites. No especifica un circuito físico particular.

Practica en la terminal con `python3 estudio.py examen --tema own-his-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos teóricos (1936-1950)](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20te%C3%B3ricos%20%281936-1950%29) · [[historica|Fuente primaria]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Computability and the universal machine» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Fuente primaria
> {'id': 'algoritmo', 'nombre': 'Algoritmo', 'alias': ['algoritmos', 'procedimiento'], 'base': ['estado', 'logica'], 'ayuda': ['prueba'], 'debajo': ['estado', 'logica'], 'problema': '¿Cómo escribo pasos que cualquiera siga sin dudar y que terminen?', 'mecanismo': 'Especifica entrada, pasos y salida. En un cálculo total demuestra que siempre termina en su dominio.', 'prueba': 'Traza el algoritmo de Euclides para (21, 14) y explica por qué termina.', 'contraste': 'Desde un entero positivo impar nunca se alcanza cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Algoritmo', 'pendiente': False}
>
> El artículo de UNIX de 1974 describe decisiones de su época. No documenta por sí solo el Linux actual.
>
> **Prueba** · Contrasta una llamada histórica con la documentación actual y fecha ambas fuentes.
>
> **Lectura de contraste** · Ritchie y Thompson, The UNIX Time-Sharing System, 1974. **Práctica relacionada** · [[11 · Laboratorio xv6]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Electromechanical and early electronic computers». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GL](https://arxiv.org/list/cs.GL/recent) · [history of computing](https://arxiv.org/search/?query=history+of+computing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
