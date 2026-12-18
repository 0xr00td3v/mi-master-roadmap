---
id: swe-17-9
tipo: unidad
titulo: Probabilidad discreta
orden: 3
procedencia: fuente
codigo: SWE 17.9
correspondencias:
- SWEBOK v4 17.9
relacionados: []
estado: sin-empezar
titulo_original: Discrete Probability
---

# Probabilidad discreta

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Probabilidad y estadística]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.9 "Discrete Probability" · **Título original:** Discrete Probability

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Espacio muestral de dos lanzamientos de dados ^t01
- Independencia frente a eventos mutuamente excluyentes ^t02

## Fuentes para investigar

- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[blitzstein-prob|Introduction to Probability]] · acceso: abierto
- [[lehman-mcs|Mathematics for Computer Science – Electrical Engineering and Computer Science – MIT OpenCourseWare]] · acceso: abierto
- [[openstax-introstats2e|Preface - Introductory Statistics 2e – OpenStax]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[MSF-Statistics - Estadística]] · [[SWE 18.5 - Análisis estadístico en ingeniería]]

**Entrada** · [[Matemáticas elementales]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo cuantificar incertidumbre antes de observar y qué modificar al recibir una evidencia parcial? [[blitzstein-prob|Lectura de contexto]]

**Idea de base** · ¿Cómo asignar peso a eventos inciertos?

Usa una moneda sesgada en dos rondas. Deriva la distribución del número de caras e indica exactamente dónde introduces independencia.

**Si te atascas** · [[Atlas por capas#Probabilidad|Probabilidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-9 --niveles 1`.

**Para estudiar un tema concreto** · Indica la población o el espacio de resultados. Construye una tabla pequeña y cambia el mecanismo de selección. ¿Qué frecuencia o estimación deja de ser comparable? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.9.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Con dos dados justos independientes, ¿qué probabilidad tiene sumar siete?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Seis pares ordenados de los 36 equiprobables. La probabilidad es 1/6.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-9 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Probabilidad discreta](https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad%20discreta) · Discrete Probability · [[Def · Probabilidad condicional|Probabilidad condicional]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Espacio muestral de dos lanzamientos de dados» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Probabilidad condicional
> {'id': 'prob', 'nombre': 'Probabilidad', 'alias': ['probabilidades', 'azar'], 'base': ['conjunto', 'fraccion'], 'ayuda': ['modelo'], 'debajo': ['fraccion', 'conjunto'], 'problema': '¿Cómo asignar peso a eventos inciertos?', 'mecanismo': 'En un espacio finito distribuye masa no negativa de suma uno y suma los pesos de los resultados del evento.', 'prueba': '¿Cuándo vale contar favorables entre posibles?', 'contraste': 'Cuando todos los resultados elementales son equiprobables.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad'}
>
> Entre los resultados pares de un dado justo, solo 6 supera 4. La probabilidad condicionada es 1/3.
>
> **Prueba** · Construye una tabla de frecuencias y compara con la probabilidad sin condicionar.
>
> **Lectura de contraste** · OpenStax Introductory Statistics 2e §3.1. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Independencia frente a eventos mutuamente excluyentes». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [uncertainty estimation](https://arxiv.org/search/?query=uncertainty+estimation&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
