---
id: cs-sep-context
tipo: unidad
titulo: Contexto social
orden: 1
procedencia: fuente
codigo: SEP-Context
correspondencias:
- CS2023 SEP-Context
relacionados: []
estado: sin-empezar
titulo_original: Social Context
---

# Contexto social

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-Context "Social Context" · **Título original:** Social Context

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe the different ways that computer technology (networks, mobile computing, artificial intelligence) mediates social interaction at the personal and collective levels. ^o01
2. Identify developers assumptions and values embedded in hardware and software design, especially as they pertain to usability for diverse populations including under-served and those with disabilities. ^o02
3. Interpret the social context of a given design and its implementation. ^o03
4. Analyze the efficacy of a given design and implementation using empirical data. ^o04
5. Understand the implications of technology use (e.g., social media) for different identities, cultures, and communities. KA Core: ^o05
6. Describe the internet s role in facilitating communication between citizens, governments, and each other. ^o06
7. Analyze the effects of reliance on computing in the implementation of democracy (e.g., delivery of social services, electronic voting). ^o07
8. Describe the impact of a lack of appropriate representation of people from historically minoritized populations in the computing profession (e.g., industry culture, product diversity). ^o08
9. Discuss the implications of context awareness in ubiquitous computing systems. ^o09
10. Express how access to the internet and computing technologies affect different societies. ^o10
11. Identify why/how internet access can be viewed as a human right. ^o11

## Temas

- Social implications (e.g., political and cultural ideologies) in a hyper-networked world where the capabilities and impact of social media, artificial intelligence, and computing in general are rapidly · *CS Core* ^t01
- Impact of computing applications (e.g., social media, artificial intelligence applications) on individual well-being, and safety of all kinds (e.g., physical, emotional, economic). · *CS Core* ^t02
- Consequences of involving computing technologies, particularly artificial intelligence, biometric technologies, and algorithmic decision-making systems, in civic life (e.g., facial recognition technology, biometric · *CS Core* ^t03
- How deficits in diversity and accessibility in computing affect society and what steps can be taken to improve equity in computing. · *CS Core* ^t04
- Growth and control of the internet, data, computing, and artificial intelligence · *KA Core* ^t05
- Often referred to as the digital divide, differences in access to digital technology resources and its resulting ramifications for gender, class, ethnicity, geography, and/or developing countries, including consideration of · *KA Core* ^t06
- Accessibility issues, including legal requirements such as Web Content Accessibility Guidelines (www.w3.org/TR/WCAG21) · *KA Core* ^t07
- Context-aware computing · *KA Core* ^t08
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-IP - Propiedad intelectual]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Identifica quién toma una decisión automatizada y quién soporta sus consecuencias. Distingue capacidad de poder legítimo.

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-context --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-Context.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué grupo podría quedar excluido al exigir conectividad continua para estudiar?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quienes tienen red inestable o costosa. Compara la experiencia con una copia local y sincronización diferida.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-context --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Contexto social](https://es.wikipedia.org/wiki/Special:Search?search=Contexto%20social) · Social Context · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Social implications (e.g., political and cultural ideologies) in a hyper-networked world where the capabilities and impact of social media, artificial intelligence, and computing in general are rapidly» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Minimización de datos
> {'id': 'valor', 'nombre': 'Juicio de valor', 'alias': ['ética', 'filosofía moral'], 'base': ['objeto'], 'ayuda': ['evidencia'], 'debajo': ['objeto'], 'problema': '¿Qué debería importar al decidir?', 'mecanismo': 'Explicita afectados, principios en conflicto y consecuencias previsibles.', 'prueba': '¿Una medición de rapidez basta para justificar una política?', 'contraste': 'Falta justificar el peso de rapidez frente a privacidad, equidad u otros fines.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Juicio%20de%20valor'}
>
> Para calcular horas totales basta sumar duraciones. El texto del diario no es necesario.
>
> **Prueba** · Diseña una exportación pública de progreso con ejemplos ficticios.
>
> **Lectura de contraste** · ACM Code of Ethics, §1.6. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Context-aware computing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
