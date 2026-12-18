---
id: cs-git-physical
tipo: unidad
titulo: Computación tangible y física
orden: 11
procedencia: fuente
codigo: GIT-Physical
correspondencias:
- CS2023 GIT-Physical
relacionados:
- cs-hci-design
- cs-spd-embedded
- cs-spd-interactive
estado: sin-empezar
titulo_original: Tangible/Physical Computing
---

# Computación tangible y física

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Gráficos y técnicas interactivas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área GIT (Graphics and Interactive Techniques), unidad GIT-Physical "Tangible/Physical Computing" · **Título original:** Tangible/Physical Computing

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Construct a simple virtual switch or application button and use it to turn on an LED. ^o01
2. Construct a simple system to move a servo in response to sensor data. ^o02
3. Create a circuit and accompanying microcontroller code that uses a light sensor to vary a property of something else (e.g., color or brightness of an LED or graphic, position of an external actuator). ^o03
4. Create a circuit with a variable resistor and write a microcontroller program that reads and responds to the resistor s changing values. ^o04
5. Create a 3D form in a CAD package. a. Show how affine transformations are achieved in the CAD program. b. Show an example of instances of an object. c. Create a fabrication plan. Provide a cost estimate for materials and time. How will you fabricate it? ^o05
6. Write the G- and M-Code to construct a 3D maze and use a CAD/CAM package to check your work. ^o06
7. Decide and defend your decision to use Ethernet, WiFi, Bluetooth, RFID/NFC, or something else for internet connectivity when designing an IoT pill dispenser. Create an IoT pill dispenser. ^o07
8. Distinguish between the different types of fabrication and describe when you would use each. ^o08

## Temas

- Interaction with the physical world · *KA Core* ^t01
- Connection to physical artifacts · *KA Core* ^t02
- Internet of Things · *KA Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[HCI-Design - Diseño de sistemas interactivos]]
- [[SPD-Embedded - Plataformas embebidas]]
- [[SPD-Interactive - Plataformas de computación interactiva]]

## Fuentes para investigar

- [[purchase-1997|Which aesthetic has the greatest effect on human understanding?]] · acceso: restringido
- [[real-time-rendering4|Real-Time Rendering, Fourth Edition]] · acceso: restringido
- [[sugiyama-1981|Methods for Visual Understanding of Hierarchical System Structures]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[GIT-Image - Procesamiento de imágenes]] · [[GIT-SEP - Sociedad, ética y profesión en gráficos]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo transformar una escena tridimensional continua en puntos visibles dentro de un tiempo limitado? [[real-time-rendering4|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Descompón un sensor táctil en señal, umbral y decisión. ¿Qué cambia si fluctúa cerca del umbral?

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-git-physical --niveles 1`.

**Para estudiar un tema concreto** · Dibuja un objeto en dos sistemas de coordenadas. Traza un punto hasta el píxel y explica qué información se pierde al proyectar o discretizar. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "GIT-Physical.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un botón físico genera varios cambios al pulsarlo una vez. ¿Cómo distinguir pulsación y rebote?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Registra tiempos y exige estabilidad durante un intervalo justificado por las mediciones. Prueba también pulsaciones consecutivas reales.

Practica en la terminal con `python3 estudio.py examen --tema cs-git-physical --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Computación tangible y física](https://es.wikipedia.org/wiki/Special:Search?search=Computaci%C3%B3n%20tangible%20y%20f%C3%ADsica) · Tangible/Physical Computing · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Interaction with the physical world» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Trasladar (2,1) por (3,4) da (5,5). Un vector de dirección con w=0 conserva su dirección.
>
> **Prueba** · Compara trasladar y luego escalar con invertir ese orden.
>
> **Lectura de contraste** · LearnOpenGL, Transformations. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Internet of Things». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.GR](https://arxiv.org/list/cs.GR/recent) · [rendering methods](https://arxiv.org/search/?query=rendering+methods&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
