---
id: cs-sep-sustainability
tipo: unidad
titulo: Sostenibilidad
orden: 4
procedencia: fuente
codigo: SEP-Sustainability
correspondencias:
- CS2023 SEP-Sustainability
relacionados: []
estado: sin-empezar
titulo_original: Sustainability
---

# Sostenibilidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencia, sociedad e historia de la computación]] · **Área:** [[Ética, sociedad y derecho]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SEP (Society, Ethics, and the Profession), unidad SEP-Sustainability "Sustainability" · **Título original:** Sustainability

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Identify ways to be a sustainable practitioner in a specific area or with a specific project. ^o01
2. Assess the environmental impacts of a given project s deployment (e.g., energy consumption, contribution to e-waste, impact of manufacturing). ^o02
3. Describe global social and environmental impacts of computer use and disposal. ^o03
4. List the sustainable effects of modern practices and activities (e.g., remote work, e-commerce, cryptocurrencies, AI models, data centers). ^o04
5. Describe the environmental impacts of design choices within the field of computing that relate to algorithm design, operating system design, networking design, database design, etc. ^o05
6. Analyze the social and environmental impacts of new system designs. ^o06
7. Design guidelines for sustainable IT design or deployment in areas such as smart energy systems, social networking, transportation, agriculture, supply-chain systems, environmental monitoring, and citizen activism. ^o07
8. Assess computing applications in respect to environmental issues (e.g., energy, pollution, resource usage, recycling and reuse, food management and production). ^o08

## Temas

- Environmental, social, and cultural impacts of implementation decisions (e.g., sustainability goals, algorithmic bias/outcomes, economic viability, and resource consumption) · *CS Core* ^t01
- Local/regional/global social and environmental impacts of computing systems and their use (e.g., carbon footprints, resource usage, e-waste) due to hardware (e.g., e-waste, data centers, rare element and · *CS Core* ^t02
- Guidelines for sustainable design standards. · *CS Core* ^t03
- Systemic effects of complex computing technologies and phenomena (e.g., generative AI, data centers, social media, offshoring, remote work). · *KA Core* ^t04
- Pervasive computing: Information processing that has been integrated into everyday objects and activities, such as smart energy systems, social networking, and feedback systems to promote sustainable · *KA Core* ^t05
- How the sustainability of software systems is interdependent with social systems, including the knowledge and skills of its users, organizational processes and policies, and its societal context (e.g. · *KA Core* ^t06
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SEP-Privacy - Privacidad y libertades civiles]] · [[SEP-Economies - Economías de la computación]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Quién queda excluido por una decisión aparentemente técnica y qué evidencia permitiría detectarlo? [[wcag22|Lectura de contexto]]

**Idea de base** · ¿Cómo llevar la cuenta de cambios físicos distintos?

Separa energía por operación de consumo total. Inventa una reducción por tarea que coincida con mayor demanda total.

**Si te atascas** · [[Atlas por capas#Energía|Energía]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sep-sustainability --niveles 1`.

**Para estudiar un tema concreto** · Separa descripción, norma y juicio de valor. Identifica quién asume el coste y construye la objeción más fuerte de esa parte. Cita jurisdicción y fecha si invocas una ley. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SEP-Sustainability.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Cómo comparar consumo eléctrico de dos algoritmos con tiempos distintos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Integra potencia durante la ejecución de la misma tarea y controla el equipo y carga de fondo. Menor tiempo no garantiza menor energía.

Practica en la terminal con `python3 estudio.py examen --tema cs-sep-sustainability --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Sostenibilidad](https://es.wikipedia.org/wiki/Special:Search?search=Sostenibilidad) · Sustainability · [[Def · Minimización de datos|Minimización de datos]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Environmental, social, and cultural impacts of implementation decisions (e.g., sustainability goals, algorithmic bias/outcomes, economic viability, and resource consumption)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Minimización de datos
> {'id': 'energia', 'nombre': 'Energía', 'alias': ['trabajo mecánico'], 'base': ['medida', 'modelo'], 'ayuda': ['integral'], 'debajo': ['medida'], 'problema': '¿Cómo llevar la cuenta de cambios físicos distintos?', 'mecanismo': 'Elige el sistema y registra almacenamiento y transferencias. Una fuerza constante en la dirección del desplazamiento realiza trabajo igual a fuerza por distancia.', 'prueba': '¿Pierde energía total un péndulo ideal aislado al subir?', 'contraste': 'Disminuye la cinética y aumenta la potencial en el sistema péndulo y Tierra.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Energ%C3%ADa'}
>
> Para calcular horas totales basta sumar duraciones. El texto del diario no es necesario.
>
> **Prueba** · Diseña una exportación pública de progreso con ejemplos ficticios.
>
> **Lectura de contraste** · ACM Code of Ethics, §1.6. **Práctica relacionada** · [[12 · Primera contribución a Linux]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «How the sustainability of software systems is interdependent with social systems, including the knowledge and skills of its users, organizational processes and policies, and its societal context (e.g.». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CY](https://arxiv.org/list/cs.CY/recent) · [algorithmic fairness](https://arxiv.org/search/?query=algorithmic+fairness&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
