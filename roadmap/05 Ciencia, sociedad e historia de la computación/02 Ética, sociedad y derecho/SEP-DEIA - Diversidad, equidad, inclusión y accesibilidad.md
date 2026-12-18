---
id: cs-sep-deia
tipo: unidad
titulo: Diversidad, equidad, inclusión y accesibilidad
orden: 7
procedencia: fuente
codigo: SEP-DEIA
correspondencias:
- CS2023 SEP-DEIA
relacionados: []
estado: sin-empezar
titulo_original: Diversity, Equity, Inclusion, and Accessibility
---

# Diversidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-DEIA "Diversity, Equity, Inclusion, and Accessibility" · **Título original:** Diversity, Equity, Inclusion, and Accessibility

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Define and distinguish equity, equality, diversity, inclusion, and accessibility. ^o01
2. Identify language, practices, and behaviors that may make someone feel included in a workplace and/or a team, and why is it relevant. Avoid charged terminology - see Words Matter (www.acm.org/diversity-inclusion/words-matter) ^o02
3. Evaluate the accessibility of your classroom or lab. Evaluate the accessibility of your webpage. (See www.w3.org/WAI and www.w3.org/TR/WCAG21). ^o03
4. Demonstrate collegiality and respect when working with team members who do not share your identity. It is not enough to merely assign team projects. Faculty should prepare students for teamwork and monitor, mentor, and assess the effectiveness of their student teams throughout ^o04
5. Compare the demographics of your institution s computer science and STEM majors to the overall institutional demographics. If they differ, identify factors that contribute to inequitable access, engagement, and achievement in computer science among marginalized groups. If they do not, ^o05
6. Identify developers assumptions and values embedded in hardware and software design, especially as they pertain to usability by diverse populations. ^o06
7. Identify examples of the benefits that diverse teams can bring to software products, and how a lack of diversity has costs. ^o07
8. Analyze the work of experts who reflect the identities of the classroom and the world. ^o08
9. Assess the impact of power and privilege in the computing profession as it relates to culture, industry, products, and society. ^o09
10. Develop examples of systemic changes that could positively address diversity, equity, inclusion, and accessibility in a familiar context (i.e., in an introductory computing course) and an unfamiliar context and when these might be different, ^o10
11. Compare the demographics of your institution to the overall community demographics. If they differ, identify factors that contribute to inequitable access, engagement, and achievement among marginalized groups. If they do not, assess ^o11

## Temas

- How identity impacts and is impacted by computing technologies and environments (academic and professional) · *CS Core* ^t01
- The benefits of diverse development teams and the impacts of teams that are not diverse · *CS Core* ^t02
- Inclusive language and charged terminology, and why their use matters · *CS Core* ^t03
- Inclusive behaviors and why they matter · *CS Core* ^t04
- Designing and developing technology with accessibility in mind · *CS Core* ^t05
- How computing professionals can influence and impact diversity, equity, inclusion and accessibility, including but not only through the software they create · *CS Core* ^t06
- Experts and their practices that reflect the identities of the classroom and the world through practical DEIA principles · *KA Core* ^t07
- Historic marginalization due to systemic social mechanisms, technological supremacy and global infrastructure challenges to diversity, equity, inclusion, and accessibility · *KA Core* ^t08
- Cross-cultural differences in, and needs for, diversity, equity, inclusion, and accessibility · *KA Core* ^t09
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-Security - Políticas de seguridad, leyes y delitos informáticos]] · [[SEP-Communication - Comunicación]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿A quién representan las mediciones?

Desagrega una tasa global de finalización por grupo. Construye un caso donde el promedio oculte una barrera.

**Si te atascas** · [[Atlas por capas#Muestra estadística|Muestra estadística]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-deia --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-DEIA.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué barrera introduce un vídeo técnico sin transcripción ni descripción de los diagramas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Parte del contenido depende de oír o ver. Ofrece subtítulos, transcripción y descripción equivalente de la información visual.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-deia --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Diversidad, equidad, inclusión y accesibilidad](https://es.wikipedia.org/wiki/Special:Search?search=Diversidad%2C%20equidad%2C%20inclusi%C3%B3n%20y%20accesibilidad) · Diversity, Equity, Inclusion, and Accessibility · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «How identity impacts and is impacted by computing technologies and environments (academic and professional)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Minimización de datos
> {'id': 'datos', 'nombre': 'Muestra estadística', 'alias': ['estadística', 'datos', 'muestra'], 'base': ['conjunto', 'modelo'], 'ayuda': ['prob'], 'debajo': ['conjunto', 'evidencia'], 'problema': '¿A quién representan las mediciones?', 'mecanismo': 'Identifica población, regla de selección, unidad observada y valores ausentes antes de agregar.', 'prueba': '¿Más respuestas voluntarias eliminan el sesgo de selección?', 'contraste': 'Pueden reducir variación sin corregir quién participa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestra%20estad%C3%ADstica'}
>
> Para calcular horas totales basta sumar duraciones. El texto del diario no es necesario.
>
> **Prueba** · Diseña una exportación pública de progreso con ejemplos ficticios.
>
> **Lectura de contraste** · ACM Code of Ethics, §1.6. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Cross-cultural differences in, and needs for, diversity, equity, inclusion, and accessibility». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
