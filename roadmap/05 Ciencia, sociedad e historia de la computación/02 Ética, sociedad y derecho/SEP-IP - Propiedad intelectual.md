---
id: cs-sep-ip
tipo: unidad
titulo: Propiedad intelectual
orden: 2
procedencia: fuente
codigo: SEP-IP
correspondencias:
- CS2023 SEP-IP
relacionados: []
estado: sin-empezar
titulo_original: Intellectual Property
---

# Propiedad intelectual

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-IP "Intellectual Property" · **Título original:** Intellectual Property

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe and critique legislation and precedent aimed at digital copyright infringements. ^o01
2. Identify contemporary examples of intangible digital intellectual property. ^o02
3. Select an appropriate software license for a given project. ^o03
4. Defend legal and ethical uses of copyrighted materials. ^o04
5. Interpret the intent and implementation of software licensing. ^o05
6. Discuss whether a use of copyrighted material is likely to be fair use. ^o06
7. Analyze the ethical issues inherent in various plagiarism detection mechanisms. ^o07
8. Identify multiple forms of plagiarism beyond verbatim copying of text or software (e.g., intentional paraphrasing, authorship misrepresentation, and improper attribution). ^o08
9. Discuss the philosophical bases of intellectual property in an appropriate context (e.g., country). ^o09
10. Distinguish the conflicting issues involved in securing software patents. ^o10
11. Contrast the protections and obligations of copyright, patent, trade secret, and trademarks. ^o11
12. Describe the rationale for the legal protection of intellectual property in the appropriate context (e.g., country). ^o12

## Temas

- Intellectual property rights · *CS Core* ^t01
- Intangible digital intellectual property (IDIP) · *CS Core* ^t02
- Legal foundations for intellectual property protection · *CS Core* ^t03
- Common software licenses (e.g., MIT, GPL and its variants, Apache, Mozilla, Creative Commons) · *CS Core* ^t04
- Plagiarism and authorship · *CS Core* ^t05
- Philosophical foundations of intellectual property · *KA Core* ^t06
- Forms of intellectual property (e.g., copyrights, patents, trade secrets, trademarks) and the rights they protect · *KA Core* ^t07
- Limitations on copyright protections, including fair use and the first sale doctrine · *KA Core* ^t08
- Intellectual property laws and treaties that impact the enforcement of copyrights · *KA Core* ^t09
- Software piracy and technical methods for enforcing intellectual property rights, such as digital rights management and closed source software as a trade secret · *KA Core* ^t10
- Moral and legal foundations of the open-source movement · *KA Core* ^t11
- Systems that use others data (e.g., large language models) · *KA Core* ^t12
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-Context - Contexto social]] · [[SEP-Privacy - Privacidad y libertades civiles]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Separa autoría, permiso de uso y permiso de redistribución. Contrasta con la licencia de un repositorio elegido.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-ip --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-IP.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Que un repositorio sea visible significa que puedes redistribuir todo su contenido?

> [!tip]- Contrasta tu respuesta después de intentarlo
> No necesariamente. Revisa licencia, atribución, dependencias y condiciones específicas de datos y materiales.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-ip --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Propiedad intelectual](https://es.wikipedia.org/wiki/Special:Search?search=Propiedad%20intelectual) · Intellectual Property · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Intellectual property rights» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Minimización de datos
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Para calcular horas totales basta sumar duraciones. El texto del diario no es necesario.
>
> **Prueba** · Diseña una exportación pública de progreso con ejemplos ficticios.
>
> **Lectura de contraste** · ACM Code of Ethics, §1.6. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Systems that use others data (e.g., large language models)». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
