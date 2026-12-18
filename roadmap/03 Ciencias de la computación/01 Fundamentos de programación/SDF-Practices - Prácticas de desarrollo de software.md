---
id: cs-sdf-practices
tipo: unidad
titulo: Prácticas de desarrollo de software
orden: 3
procedencia: fuente
codigo: SDF-Practices
correspondencias:
- CS2023 SDF-Practices
relacionados: []
estado: sin-empezar
titulo_original: Software Development Practices
---

# Prácticas de desarrollo de software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de programación]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SDF (Software Development Fundamentals), unidad SDF-Practices "Software Development Practices" · **Título original:** Software Development Practices

## Temas

- Basic testing, including test case design · *CS Core* ^t01
- Use of a general-purpose IDE, including its debugger · *CS Core* ^t02
- Programming style that improves readability · *CS Core* ^t03
- Specifying functionality of a module in a natural language. Illustrative · *CS Core* ^t04

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *The Missing Semester of Your CS Education (MIT, 2020)*, cap. 1: [Course Overview + The Shell](https://missing.csail.mit.edu/2020/course-shell/)
- *The Missing Semester of Your CS Education (MIT, 2020)*, cap. 2: [Shell Tools and Scripting](https://missing.csail.mit.edu/2020/shell-tools/)
- *The Missing Semester of Your CS Education (MIT, 2020)*, cap. 3: [Editors (Vim)](https://missing.csail.mit.edu/2020/editors/)
- *The Missing Semester of Your CS Education (MIT, 2020)*, cap. 6: [Version Control (Git)](https://missing.csail.mit.edu/2020/version-control/)
- *The Missing Semester of Your CS Education (MIT, 2020)*, cap. 7: [Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/)
- *Pro Git (2nd edition)*, cap. 1: [Getting Started](https://git-scm.com/book/en/v2/Getting-Started-About-Version-Control)
- *Pro Git (2nd edition)*, cap. 2: [Git Basics](https://git-scm.com/book/en/v2/Git-Basics-Getting-a-Git-Repository)
- *Pro Git (2nd edition)*, cap. 3: [Git Branching](https://git-scm.com/book/en/v2/Git-Branching-Branches-in-a-Nutshell)

## Fuentes para investigar

- [[mccauley-2008|Debugging: a review of the literature from an educational perspective]] · acceso: restringido
- [[missing-semester|2020 Lectures · Missing Semester]] · acceso: abierto
- [[htdp|How to Design Programs]] · acceso: abierto
- [[kazemitabaar-2023|Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming]] · acceso: abierto
- [[prather-2024|The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[sicp|Welcome to the SICP Web Site]] · acceso: abierto
- [[thinkpython3|Think Python, 3rd edition - Think Python]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SDF-Algorithms - Algoritmos en la programación básica]] · [[SDF-SEP - Sociedad, ética y profesión en el desarrollo]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué detalles tienes que expresar para que un ejecutor sin tu intuición reproduzca una tarea y decida cuándo acabar? [[htdp|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Separa comportamiento prometido, ejemplo de entrada y resultado observable antes de elegir herramientas para probarlo.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sdf-practices --niveles 1`.

**Para estudiar un tema concreto** · Nombra valores, operaciones y reglas de evaluación. Simula tres pasos en papel y cambia solo un dato de entrada. Explica la primera divergencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SDF-Practices.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una prueba pasa en tu equipo pero falla en CI. ¿Qué compararías primero?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Reproduce el comando con el mismo commit y compara versiones, directorio y datos. Cambia una condición por vez.

Practica en la terminal con `python3 estudio.py examen --tema cs-sdf-practices --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Prácticas de desarrollo de software](https://es.wikipedia.org/wiki/Special:Search?search=Pr%C3%A1cticas%20de%20desarrollo%20de%20software) · Software Development Practices · [[Def · Estado|Estado]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Basic testing, including test case design» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Estado
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Con x=2, ejecutar dos veces x=x+3 deja 8. La expresión no es una igualdad algebraica.
>
> **Prueba** · Reconstruye una traza con cero, una y cuatro iteraciones.
>
> **Lectura de contraste** · Think Python 3, cap. 2. **Práctica relacionada** · [[01 · Terminal y primer programa]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Specifying functionality of a module in a natural language. Illustrative». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [programming education](https://arxiv.org/search/?query=programming+education&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
