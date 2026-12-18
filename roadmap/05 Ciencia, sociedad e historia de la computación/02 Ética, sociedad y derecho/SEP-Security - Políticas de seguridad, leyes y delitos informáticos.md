---
id: cs-sep-security
tipo: unidad
titulo: Políticas de seguridad, leyes y delitos informáticos
orden: 6
procedencia: fuente
codigo: SEP-Security
correspondencias:
- CS2023 SEP-Security
relacionados: []
estado: sin-empezar
titulo_original: Security Policies, Laws and Computer Crimes
---

# Políticas de seguridad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-Security "Security Policies, Laws and Computer Crimes" · **Título original:** Security Policies, Laws and Computer Crimes

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. List classic examples of computer crimes and social engineering incidents with societal impact. ^o01
2. Identify issues with laws that apply to computer crimes. ^o02
3. Describe the motivation and ramifications of cyber terrorism, data theft, hacktivism, ransomware, and other attacks. ^o03
4. Examine the ethical and legal issues surrounding the misuse of access and various breaches of security. ^o04
5. Discuss the professional's role in security and the tradeoffs and challenges involved. ^o05
6. Investigate measures that can be taken by both individuals and organizations including governments to prevent or mitigate the undesirable effects of computer crimes. ^o06
7. Design a company-wide security policy, which includes procedures for managing passwords and employee monitoring. ^o07
8. Understand how legislation from one region may affect activities in another (e.g., how EU GDPR applies globally, when EU persons are involved). ^o08

## Temas

- Computer crimes, legal redress for computer criminals and impact on victims and society · *CS Core* ^t01
- Social engineering, computing-enabled fraud, identity theft and recovery from these · *CS Core* ^t02
- Cyber terrorism, criminal hacking, and hacktivism · *CS Core* ^t03
- Malware, viruses, worms · *CS Core* ^t04
- Attacks on critical infrastructure such as electrical grids and pipelines · *CS Core* ^t05
- Non-technical fundamentals of security (e.g., human engineering, policy, confidentiality) · *CS Core* ^t06
- Benefits and challenges of existing and proposed computer crime laws · *KA Core* ^t07
- Security policies and the challenges of change and compliance · *KA Core* ^t08
- Responsibility for security throughout the computing life cycle · *KA Core* ^t09
- International and local laws and how they intersect · *KA Core* ^t10
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-Economies - Economías de la computación]] · [[SEP-DEIA - Diversidad, equidad, inclusión y accesibilidad]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿Qué respalda una afirmación?

Separa una conducta observada de una interpretación jurídica. ¿Qué jurisdicción, fecha y texto oficial faltan?

**Si te atascas** · [[Atlas por capas#Evidencia|Evidencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-security --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-Security.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué debe aclarar una política de uso de registros antes de habilitar su recogida?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Finalidad, base aplicable, alcance, acceso, conservación y mecanismo de revisión. Comprueba la jurisdicción pertinente.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-security --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Políticas de seguridad, leyes y delitos informáticos](https://es.wikipedia.org/wiki/Special:Search?search=Pol%C3%ADticas%20de%20seguridad%2C%20leyes%20y%20delitos%20inform%C3%A1ticos) · Security Policies, Laws and Computer Crimes · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Computer crimes, legal redress for computer criminals and impact on victims and society» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Minimización de datos
> {'id': 'evidencia', 'nombre': 'Evidencia', 'alias': ['epistemología'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué respalda una afirmación?', 'mecanismo': 'Conserva procedencia, observación y paso inferencial por separado.', 'prueba': '¿Dos artículos que citan el mismo ensayo son dos ensayos?', 'contraste': 'Ambos dependen de una misma medición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Evidencia'}
>
> Para calcular horas totales basta sumar duraciones. El texto del diario no es necesario.
>
> **Prueba** · Diseña una exportación pública de progreso con ejemplos ficticios.
>
> **Lectura de contraste** · ACM Code of Ethics, §1.6. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «International and local laws and how they intersect». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
