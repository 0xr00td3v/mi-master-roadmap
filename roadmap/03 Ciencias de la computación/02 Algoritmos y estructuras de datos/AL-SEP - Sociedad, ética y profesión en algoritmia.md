---
id: cs-al-sep
tipo: unidad
titulo: Sociedad, ética y profesión en algoritmia
orden: 3
procedencia: fuente
codigo: AL-SEP
correspondencias:
- CS2023 AL-SEP
relacionados:
- cs-sep-context
- cs-sep-sustainability
estado: sin-empezar
titulo_original: Society, Ethics, and the Profession
---

# Sociedad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Algoritmos y estructuras de datos]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AL (Algorithmic Foundations), unidad AL-SEP "Society, Ethics, and the Profession" · **Título original:** Society, Ethics, and the Profession

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Develop algorithmic solutions to real-world societal problems, such as routing an ambulance to a hospital. ^o01
2. Explain the impact that an algorithm may have on the environment and society when used to solve a real-world problem while considering its sustainability and that it can affect different societal groups in different ways. ^o02
3. Prepare a presentation that justifies the selection of appropriate data structures and/or algorithms to solve a given real-world problem. ^o03
4. Explain an example that articulates how differential privacy protects knowledge of an individual s data. ^o04
5. Explain the environmental impacts of design choices that relate to algorithm design. ^o05
6. Explain the tradeoffs involved in proof-of-work and proof-of-stake algorithms. ^o06

## Temas

- Social, ethical, and secure algorithms · *CS Core* ^t01
- Algorithmic fairness · *CS Core* ^t02
- Anonymity (e.g., Differential Privacy) · *CS Core* ^t03
- Accountability/Transparency · *CS Core* ^t04
- Responsible algorithms · *CS Core* ^t05
- Economic and other impacts of inefficient algorithms · *CS Core* ^t06
- Sustainability · *CS Core* ^t07
- Context aware computing · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEP-Context - Contexto social]]
- [[SEP-Sustainability - Sostenibilidad]]

## Fuentes para investigar

- [[clrs4|Introduction to Algorithms]] · acceso: restringido
- [[erickson-algorithms|Algorithms by Jeff Erickson]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AL-Strategies - Estrategias algorítmicas]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Si dos métodos devuelven lo mismo para diez fichas, ¿cómo anticipar cuál sigue siendo viable para diez millones? [[clrs4|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Cambia solo el desempate de un algoritmo de asignación. ¿A quién beneficia y qué medida agregada podría ocultarlo?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-al-sep --niveles 1`.

**Para estudiar un tema concreto** · Fija el tamaño de entrada y la operación que vas a contar. Traza un caso mínimo y uno desfavorable. Justifica una propiedad que conserve cada paso. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AL-SEP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos solicitudes empatan. ¿Qué sesgo puede introducir ordenar siempre por antigüedad del registro?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quien llegó antes recibe ventaja persistente. Compara esperas por cohorte y declara el criterio de desempate.

Practica en la terminal con `python3 estudio.py examen --tema cs-al-sep --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sociedad, ética y profesión en algoritmia](https://es.wikipedia.org/wiki/Special:Search?search=Sociedad%2C%20%C3%A9tica%20y%20profesi%C3%B3n%20en%20algoritmia) · Society, Ethics, and the Profession · [[Def · Invariante|Invariante]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Social, ethical, and secure algorithms» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Invariante
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Tras procesar 2 y 5, el máximo parcial es 5. Añadir 1 conserva el máximo.
>
> **Prueba** · Prueba datos negativos y explica por qué iniciar el máximo en cero falla.
>
> **Lectura de contraste** · MIT 6.006, clase 2, Data Structures. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Context aware computing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DS](https://arxiv.org/list/cs.DS/recent) · [cache efficient algorithms](https://arxiv.org/search/?query=cache+efficient+algorithms&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
