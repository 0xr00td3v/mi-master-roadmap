---
id: cs-ai-probability
tipo: unidad
titulo: Representación y razonamiento probabilísticos
orden: 5
procedencia: fuente
codigo: AI-Probability
correspondencias:
- CS2023 AI-Probability
relacionados: []
estado: sin-empezar
titulo_original: Probabilistic Representation and Reasoning
---

# Representación y razonamiento probabilísticos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-Probability "Probabilistic Representation and Reasoning" · **Título original:** Probabilistic Representation and Reasoning

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compute the probability of a hypothesis given the evidence in a Bayesian network. ^o01
2. Explain how conditional independence assertions allow for greater efficiency of probabilistic systems. ^o02
3. Identify examples of knowledge representations for reasoning under uncertainty. ^o03
4. State the complexity of exact inference. Identify methods for approximate inference. ^o04
5. Design and implement at least one knowledge representation for reasoning under uncertainty. ^o05
6. Describe the complexities of temporal probabilistic reasoning. ^o06
7. Design and implement an HMM as one example of a temporal probabilistic system. ^o07
8. Describe the relationship between preferences and utility functions. ^o08
9. Explain how utility functions and probabilistic reasoning can be combined to make rational decisions. ^o09

## Temas

- Conditional Independence review · *Non-core* ^t01
- Knowledge representations · *Non-core* ^t02
- Decision Theory · *Non-core* ^t03

## Fuentes para investigar

- [[aima4|Artificial Intelligence: A Modern Approach]] · acceso: restringido
- [[bishop-prml|Pattern Recognition and Machine Learning (Information Science and Statistics)]] · acceso: restringido
- [[d2l|Dive into Deep Learning]] · acceso: abierto
- [[goodfellow-dl|Deep Learning]] · acceso: abierto
- [[turing-1950|I.—COMPUTING MACHINERY AND INTELLIGENCE]] · acceso: restringido
- [[vaswani-2017|Attention Is All You Need]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AI-LRR - Representación y razonamiento lógicos]] · [[AI-ML - Aprendizaje automático]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Qué cambia al saber que ocurrió B?

Deriva Bayes escribiendo la misma intersección de dos formas. ¿Dónde interviene la prevalencia?

**Si te atascas** · [[Atlas por capas#Probabilidad condicional|Probabilidad condicional]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-probability --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-Probability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una enfermedad afecta al 1 %. Una prueba detecta todos los casos y da 10 % de positivos falsos entre sanos. ¿Qué fracción de positivos son casos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> En 1000 personas se esperan 10 verdaderos y 99 falsos. La fracción es 10/109, cerca de 9,2 %.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-probability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Representación y razonamiento probabilísticos](https://es.wikipedia.org/wiki/Special:Search?search=Representaci%C3%B3n%20y%20razonamiento%20probabil%C3%ADsticos) · Probabilistic Representation and Reasoning · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Conditional Independence review» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'cond', 'nombre': 'Probabilidad condicional', 'alias': ['bayes', 'probabilidad condicionada'], 'base': ['prob'], 'ayuda': [], 'debajo': ['prob'], 'problema': '¿Qué cambia al saber que ocurrió B?', 'mecanismo': 'Si B tiene probabilidad positiva, divide el peso de la intersección entre el de B.', 'prueba': 'En un dado justo, sabiendo que salió par, ¿qué probabilidad tiene el seis?', 'contraste': 'Un tercio. Los resultados restantes son 2, 4 y 6.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Probabilidad%20condicional'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Decision Theory». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
