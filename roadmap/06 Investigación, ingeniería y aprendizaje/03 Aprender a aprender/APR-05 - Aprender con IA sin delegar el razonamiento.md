---
id: own-apr-05
tipo: unidad
titulo: Aprender con IA sin delegar el razonamiento
orden: 5
procedencia: fuente
codigo: APR-05
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Aprender con IA sin delegar el razonamiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[Aprender a aprender]] · **Procedencia:** `fuente`
> **Origen:** Unidad propia (fuente) a partir de: Bastani et al. 2025, Kestin et al. 2025, Shen y Tamkin 2026, Prather et al. 2024, Risko y Gilbert 2016

## Temas

- Cognitive offloading ^t01
- Tutors with guardrails versus answer engines ^t02
- Asking for explanations versus delegating code ^t03
- Assessment without assistance ^t04

## Fuentes para investigar

- [[darvishi-2024|Impact of AI assistance on student agency]] · acceso: restringido
- [[fan-2024|Beware of metacognitive laziness: Effects of generative artificial intelligence on learning motivation, processes, and performance]] · acceso: restringido
- [[kazemitabaar-2023|Studying the effect of AI Code Generators on Supporting Novice Learners in Introductory Programming]] · acceso: abierto
- [[kazemitabaar-2024|CodeAid: Evaluating a Classroom Deployment of an LLM-based Programming Assistant that Balances Student and Educator Needs]] · acceso: abierto
- [[lee-2025|The Impact of Generative AI on Critical Thinking: Self-Reported Reductions in Cognitive Effort and Confidence Effects From a Survey of Knowledge Workers]] · acceso: abierto
- [[adesope-2017|Rethinking the Use of Tests: A Meta-Analysis of Practice Testing]] · acceso: restringido
- [[bangert-drowns-2004|The Effects of School-Based Writing-to-Learn Interventions on Academic Achievement: A Meta-Analysis]] · acceso: restringido
- [[barnett-ceci-2002|When and where do we apply what we learn?: A taxonomy for far transfer.]] · acceso: restringido
- [[bastani-2025|Generative AI without guardrails can harm learning: Evidence from high school mathematics]] · acceso: abierto
- [[bloom-1984|The 2 Sigma Problem: The Search for Methods of Group Instruction as Effective as One-to-One Tutoring]] · acceso: restringido
- [[cepeda-2006|Distributed practice in verbal recall tasks: A review and quantitative synthesis.]] · acceso: restringido
- [[chi-1989|Self‐Explanations: How Students Study and Use Examples in Learning to Solve Problems]] · acceso: restringido
- [[chi-wylie-2014|The ICAP Framework: Linking Cognitive Engagement to Active Learning Outcomes]] · acceso: restringido
- [[dunlosky-2013|Improving Students’ Learning With Effective Learning Techniques: Promising Directions From Cognitive and Educational Psychology]] · acceso: abierto
- [[ericsson-1993|The role of deliberate practice in the acquisition of expert performance.]] · acceso: restringido
- [[freeman-2014|Active learning increases student performance in science, engineering, and mathematics]] · acceso: abierto
- [[kestin-2025|AI tutoring outperforms in-class active learning: an RCT introducing a novel research-based design in an authentic educational setting]] · acceso: abierto
- [[kirschner-2006|Why Minimal Guidance During Instruction Does Not Work: An Analysis of the Failure of Constructivist, Discovery, Problem-Based, Experiential, and Inquiry-Based Teaching]] · acceso: restringido
- [[kosmyna-2025|Your Brain on ChatGPT: Accumulation of Cognitive Debt when Using an AI Assistant for Essay Writing Task]] · acceso: abierto
- [[lehmann-2024|AI Meets the Classroom: When Do Large Language Models Harm Learning?]] · acceso: abierto
- [[macnamara-2014|Deliberate Practice and Performance in Music, Games, Sports, Education, and Professions: A Meta-Analysis]] · acceso: restringido
- [[prather-2024|The Widening Gap: The Benefits and Harms of Generative AI for Novice Programmers]] · acceso: abierto
- [[risko-gilbert-2016|Cognitive Offloading]] · acceso: restringido
- [[roediger-karpicke-2006|Test-Enhanced Learning: Taking Memory Tests Improves Long-Term Retention]] · acceso: restringido
- [[shen-tamkin-2026|How AI Impacts Skill Formation]] · acceso: abierto
- [[sinha-kapur-2021|When Problem Solving Followed by Instruction Works: Evidence for Productive Failure]] · acceso: restringido
- [[sweller-1988|Cognitive Load During Problem Solving: Effects on Learning]] · acceso: restringido
- [[vanlehn-2011|The Relative Effectiveness of Human Tutoring, Intelligent Tutoring Systems, and Other Tutoring Systems]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[APR-04 - Metacognición y práctica deliberada]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué distingue un buen rendimiento mientras estudias de poder reconstruirlo después de varios días? [[roediger-karpicke-2006|Lectura de contexto]]

**Idea de base** · ¿Qué autoriza el paso de las premisas a una conclusión?

Señala qué inferencia hizo la IA por ti. Reconstrúyela sin chat y contrasta una afirmación con su fuente original.

**Si te atascas** · [[Atlas por capas#Inferencia|Inferencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-apr-05 --niveles 1`.

**Para estudiar un tema concreto** · Predice cuánto recordarás mañana. Cierra las notas y reconstruye un ejemplo nuevo. Compara el recuerdo al día siguiente con tu confianza inicial. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "APR-05.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué prueba separa una respuesta producida con ayuda de una habilidad adquirida?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Después de una demora, resuelve sin asistencia un problema equivalente con parámetros distintos y justifica la decisión clave.

Practica en la terminal con `python3 estudio.py examen --tema own-apr-05 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Aprender con IA sin delegar el razonamiento](https://es.wikipedia.org/wiki/Special:Search?search=Aprender%20con%20IA%20sin%20delegar%20el%20razonamiento) · [[Def · Recuperación activa|Recuperación activa]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Cognitive offloading» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Recuperación activa
> {'id': 'inferencia', 'nombre': 'Inferencia', 'alias': ['razonamiento', 'deducción', 'argumentación'], 'base': ['imp', 'evidencia'], 'ayuda': ['contraejemplo'], 'debajo': ['imp', 'evidencia'], 'problema': '¿Qué autoriza el paso de las premisas a una conclusión?', 'mecanismo': 'Separa validez deductiva, apoyo empírico y premisas de valor. En una deducción válida no hay interpretación que haga verdaderas todas las premisas y falsa la conclusión.', 'prueba': 'Si llueve se moja el patio y el patio está mojado, ¿se sigue que llovió?', 'contraste': 'Un riego sin lluvia satisface las dos premisas y hace falsa la conclusión. Eso basta para invalidar la deducción.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Inferencia'}
>
> Reconocer un diagrama de compilación deja sin probar si puedes dibujarlo desde cero.
>
> **Prueba** · Compara tu dibujo de hoy con uno de mañana y clasifica las omisiones.
>
> **Lectura de contraste** · Dunlosky et al., 2013, Practice Testing. **Práctica relacionada** · [[01 · Terminal y primer programa]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Assessment without assistance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.HC](https://arxiv.org/list/cs.HC/recent) · [spaced repetition](https://arxiv.org/search/?query=spaced+repetition&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
