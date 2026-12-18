---
id: cs-spd-robot
tipo: unidad
titulo: Plataformas robóticas
orden: 2
procedencia: fuente
codigo: SPD-Robot
correspondencias:
- CS2023 SPD-Robot
relacionados:
- cs-ai-robotics
- cs-git-animation
- cs-git-physical
- cs-git-simulation
- cs-sep-context
estado: sin-empezar
titulo_original: Robot Platforms
---

# Plataformas robóticas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Sistemas embebidos y tiempo real]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Robot "Robot Platforms" · **Título original:** Robot Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Design and implement an application on a given robotic platform. ^o01
2. Integrate an Arduino-based robot kit and program it to navigate a maze. ^o02
3. Compare robot-specific languages and techniques with those used for general-purpose software development. ^o03
4. Explain the rationale behind the design of the robotic platform and its interconnections with physical or simulated systems. ^o04
5. Given a high-level application, design a robot software architecture using ROS specifying all components and interconnections (ROS topics) to accomplish that application. ^o05
6. Discuss the constraints a given robotic platform imposes on developers. ^o06

## Temas

- Types of robotic platforms and devices · *KA Core* ^t01
- Sensors, embedded computation, and effectors (actuators) · *KA Core* ^t02
- Robot-specific languages and libraries · *KA Core* ^t03
- Robotic software architecture (e.g., using the Robot Operating System (ROS)) · *KA Core* ^t04
- Robotic platform constraints and design considerations · *KA Core* ^t05
- Interconnections with physical or simulated systems · *KA Core* ^t06
- Robotic Algorithms · *KA Core* ^t07
- Safety and interaction considerations · *KA Core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AI-Robotics - Robótica]]
- [[GIT-Animation - Animación por computador]]
- [[GIT-Physical - Computación tangible y física]]
- [[GIT-Simulation - Simulación]]
- [[SEP-Context - Contexto social]]

## Fuentes para investigar

- [[white-embedded|Making Embedded Systems: Design Patterns for Great Software]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Embedded - Plataformas embebidas]] · [[EMB-01 - Microcontroladores y periféricos]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia si obtener una respuesta correcta demasiado tarde equivale a fallar? [[white-embedded|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Separa sensor, estimador y actuador. Identifica qué variable puede seguir siendo desconocida incluso si el sensor funciona.

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-robot --niveles 1`.

**Para estudiar un tema concreto** · Separa el comportamiento lógico del tiempo disponible. Traza una entrada, una interrupción y una salida. Calcula el margen cuando coinciden dos eventos. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Robot.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un robot de dos ruedas iguales avanza con la derecha más rápida que la izquierda. ¿Hacia dónde gira sin deslizamiento?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Hacia la izquierda. El lado más lento recorre el arco interior.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-robot --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas robóticas](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20rob%C3%B3ticas) · Robot Platforms · [[Def · Plazo de ejecución|Plazo de ejecución]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Types of robotic platforms and devices» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Plazo de ejecución
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> Un ciclo de 10 ms con 3 ms de lectura y 6 de cálculo deja 1 ms para salida.
>
> **Prueba** · Simula un retardo adicional de 2 ms y registra plazos perdidos.
>
> **Lectura de contraste** · FreeRTOS Kernel Book, Task Management. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Safety and interaction considerations». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SY](https://arxiv.org/list/cs.SY/recent) · [real time scheduling](https://arxiv.org/search/?query=real+time+scheduling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
