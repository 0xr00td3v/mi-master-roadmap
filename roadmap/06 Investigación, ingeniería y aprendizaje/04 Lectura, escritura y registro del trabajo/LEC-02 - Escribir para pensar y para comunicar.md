---
id: own-lec-02
tipo: unidad
titulo: Escribir para pensar y para comunicar
orden: 2
procedencia: sintesis
codigo: LEC-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Escribir para pensar y para comunicar

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[Lectura, escritura y registro del trabajo]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: Pólya 1945, Knuth 1984

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Explaining in one's own words ^t01
- Writing proofs and arguments ^t02
- Literate programming ^t03

## Fuentes para investigar

- [[bangert-drowns-2004|The Effects of School-Based Writing-to-Learn Interventions on Academic Achievement: A Meta-Analysis]] · acceso: restringido
- [[fiorella-mayer-2016|Eight Ways to Promote Generative Learning]] · acceso: restringido
- [[buchheim-2002|Improving Walker’s Algorithm to Run in Linear Time]] · acceso: restringido
- [[ewd-archive|E.W.Dijkstra Archive: Home page]] · acceso: abierto
- [[hamming-1986|You and Your Research]] · acceso: abierto
- [[jsoncanvas|JSON Canvas - JSON Canvas Spec]] · acceso: abierto
- [[keshav-2007|How to read a paper]] · acceso: restringido
- [[knuth-1984|Literate Programming]] · acceso: restringido
- [[luhmann-archiv|Niklas Luhmann-Archiv]] · acceso: abierto
- [[polya-htsi|How to Solve It: A New Aspect of Mathematical Method]] · acceso: restringido
- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[reingold-tilford-1981|Tidier Drawings of Trees]] · acceso: restringido
- [[skos|SKOS Simple Knowledge Organization System Reference]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[LEC-01 - Leer artículos y documentación técnica]] · [[LEC-03 - Cuaderno de investigación, errores y diagramas propios]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué registro necesita otra persona para reconstruir tu argumento y localizar el paso que no comparte? [[keshav-2007|Lectura de contexto]]

**Idea de base** · ¿Qué autoriza el paso de las premisas a una conclusión?

Subraya premisas y conclusión de un párrafo propio. Redáctalo de nuevo dejando explícito un supuesto que dabas por obvio.

**Si te atascas** · [[Atlas por capas#Inferencia|Inferencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-lec-02 --niveles 1`.

**Para estudiar un tema concreto** · Aísla una afirmación y su evidencia. Redáctala sin copiar, registra la ubicación y vuelve al original. Señala una salvedad que tu versión haya perdido. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "LEC-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Reformula «el nuevo método es mucho mejor» como afirmación verificable.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Por ejemplo, en 20 ejecuciones del mismo caso la mediana bajó de 10 a 8 ms. Enlaza los datos y declara el entorno.

Practica en la terminal con `python3 estudio.py examen --tema own-lec-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Escribir para pensar y para comunicar](https://es.wikipedia.org/wiki/Special:Search?search=Escribir%20para%20pensar%20y%20para%20comunicar) · [[Def · Trazabilidad|Trazabilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Explaining in one's own words» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Trazabilidad
> {'id': 'inferencia', 'nombre': 'Inferencia', 'alias': ['razonamiento', 'deducción', 'argumentación'], 'base': ['imp', 'evidencia'], 'ayuda': ['contraejemplo'], 'debajo': ['imp', 'evidencia'], 'problema': '¿Qué autoriza el paso de las premisas a una conclusión?', 'mecanismo': 'Separa validez deductiva, apoyo empírico y premisas de valor. En una deducción válida no hay interpretación que haga verdaderas todas las premisas y falsa la conclusión.', 'prueba': 'Si llueve se moja el patio y el patio está mojado, ¿se sigue que llovió?', 'contraste': 'Un riego sin lluvia satisface las dos premisas y hace falsa la conclusión. Eso basta para invalidar la deducción.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Inferencia'}
>
> «Mejoró» es difícil de verificar. «Mediana de 8 ms a 6 ms en 20 pruebas» admite revisión si guardas datos y entorno.
>
> **Prueba** · Escribe un párrafo con una observación, una inferencia y una limitación separadas.
>
> **Lectura de contraste** · Keshav, How to Read a Paper, §2. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Literate programming». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.DL](https://arxiv.org/list/cs.DL/recent) · [scientific literature](https://arxiv.org/search/?query=scientific+literature&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
