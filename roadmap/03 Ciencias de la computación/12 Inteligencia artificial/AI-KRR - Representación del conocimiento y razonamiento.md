---
id: cs-ai-krr
tipo: unidad
titulo: Representación del conocimiento y razonamiento
orden: 3
procedencia: fuente
codigo: AI-KRR
correspondencias:
- CS2023 AI-KRR
relacionados:
- cs-msf-probability
estado: sin-empezar
titulo_original: Fundamental Knowledge Representation and Reasoning
---

# Representación del conocimiento y razonamiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Inteligencia artificial]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AI (Artificial Intelligence), unidad AI-KRR "Fundamental Knowledge Representation and Reasoning" · **Título original:** Fundamental Knowledge Representation and Reasoning

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Given a natural language problem statement, encode it as a symbolic or logical representation. ^o01
2. Explain how we can make decisions under uncertainty, using concepts such as Bayes theorem and utility. ^o02
3. Compute a probabilistic inference in a real-world problem using Bayes theorem to determine the probability of a hypothesis given evidence. ^o03
4. Apply Bayes rule to determine the probability of a hypothesis given evidence. ^o04
5. Compute the probability of outcomes and test whether outcomes are independent. ^o05

## Temas

- Types of representations · *CS Core* ^t01
- Review of probabilistic reasoning, Bayes theorem · *CS Core* ^t02
- Bayesian reasoning · *CS Core* ^t03
- Random variables and probability distributions · *KA Core* ^t04
- Independence · *KA Core* ^t05
- Conditional Independence · *KA Core* ^t06
- Markov chains and Markov models · *KA Core* ^t07
- Utility and decision making · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[MSF-Probability - Probabilidad]]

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

[[Seminarios por área]] · [[AI-Search - Búsqueda]] · [[AI-LRR - Representación y razonamiento lógicos]]

**Entrada** · [[Algoritmos y estructuras de datos]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué comportamiento observable aceptarías como evidencia de una capacidad que no puedes inspeccionar directamente? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Dibuja qué propiedades hereda una clase y cuáles son excepciones. ¿Qué inferencia errónea genera tratar lo típico como universal?

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ai-krr --niveles 1`.

**Para estudiar un tema concreto** · Especifica tarea, información disponible y medida de éxito. Compara una decisión con una regla simple y prueba un caso distinto a los usados para elegirla. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AI-KRR.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo representarías que un canario es ave y que las aves tienen alas sin repetir propiedades?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Una relación de clase permite herencia. Declara excepciones cuando la propiedad tenga carácter típico.

Practica en la terminal con `python3 estudio.py examen --tema cs-ai-krr --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Representación del conocimiento y razonamiento](https://es.wikipedia.org/wiki/Special:Search?search=Representaci%C3%B3n%20del%20conocimiento%20y%20razonamiento) · Fundamental Knowledge Representation and Reasoning · [[Def · Generalización|Generalización]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Types of representations» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Generalización
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> Un modelo que memoriza un identificador por fila acierta en entrenamiento y carece de regla para un identificador nuevo.
>
> **Prueba** · Compara predicción por media y recta sobre la misma partición reservada.
>
> **Lectura de contraste** · Dive into Deep Learning §3.6. **Práctica relacionada** · [[15 · Aprendizaje automático]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Utility and decision making». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.LG](https://arxiv.org/list/cs.LG/recent) · [generalization error](https://arxiv.org/search/?query=generalization+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
