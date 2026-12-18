---
id: cs-sep-privacy
tipo: unidad
titulo: Privacidad y libertades civiles
orden: 3
procedencia: fuente
codigo: SEP-Privacy
correspondencias:
- CS2023 SEP-Privacy
relacionados: []
estado: sin-empezar
titulo_original: Privacy and Civil Liberties
---

# Privacidad y libertades civiles

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-Privacy "Privacy and Civil Liberties" · **Título original:** Privacy and Civil Liberties

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Evaluate solutions to privacy threats in transactional databases and data warehouses. ^o01
2. Describe the role of data collection in the implementation of pervasive surveillance systems (e.g., RFID, face recognition, toll collection, mobile computing). ^o02
3. Distinguish the concepts and goals of anonymity and pseudonymity. ^o03
4. Describe the ramifications of technology-based privacy protections, including differential privacy and end-to-end encryption. ^o04
5. Identify cultural differences regarding the nature and necessity of privacy and other civil liberties. ^o05
6. Discuss the philosophical basis for the legal protection of personal privacy in an appropriate context (e.g., country). ^o06
7. Critique the intent, potential value, and implementation of various forms of privacy legislation and principles beyond what the law requires. ^o07
8. Identify strategies to enable appropriate freedom of expression. ^o08

## Temas

- Privacy implications of widespread data collection including but not limited to transactional databases, data warehouses, surveillance systems, cloud computing, and artificial intelligence · *CS Core* ^t01
- Conceptions of anonymity, pseudonymity, and identity · *CS Core* ^t02
- Technology-based solutions for privacy protection (e.g., end-to-end encryption and differential privacy) · *CS Core* ^t03
- Civil liberties, privacy rights, and cultural differences · *CS Core* ^t04
- Philosophical and legal conceptions of the nature of privacy including the right to privacy · *KA Core* ^t05
- Legal foundations of privacy protection in relevant jurisdictions (e.g., GDPR in the EU) · *KA Core* ^t06
- Privacy legislation in areas of practice (e.g., HIPAA in the US, AI Act in the EU) · *KA Core* ^t07
- Basic Principles of human-subjects research and principles beyond what the law requires (e.g., Belmont Report, UN Universal Declaration on Human Rights and how this relates to technology) · *KA Core* ^t08
- Freedom of expression and its limitations · *KA Core* ^t09
- User-generated content, content moderation, and liability · *KA Core* ^t10
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-IP - Propiedad intelectual]] · [[SEP-Sustainability - Sostenibilidad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿Qué debería importar al decidir?

Traza un dato desde su recogida hasta su eliminación. ¿Qué propósito justifica conservarlo y durante cuánto tiempo?

**Si te atascas** · [[Atlas por capas#Juicio de valor|Juicio de valor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-privacy --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-Privacy.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué información mínima necesita el calendario para recordar un repaso?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Identificador y vencimiento pueden bastar. Evita incluir contenido sensible en títulos visibles de calendarios compartidos.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-privacy --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Privacidad y libertades civiles](https://es.wikipedia.org/wiki/Special:Search?search=Privacidad%20y%20libertades%20civiles) · Privacy and Civil Liberties · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Privacy implications of widespread data collection including but not limited to transactional databases, data warehouses, surveillance systems, cloud computing, and artificial intelligence» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «User-generated content, content moderation, and liability». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
