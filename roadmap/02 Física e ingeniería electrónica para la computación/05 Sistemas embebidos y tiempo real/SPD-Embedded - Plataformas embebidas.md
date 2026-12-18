---
id: cs-spd-embedded
tipo: unidad
titulo: Plataformas embebidas
orden: 1
procedencia: fuente
codigo: SPD-Embedded
correspondencias:
- CS2023 SPD-Embedded
relacionados:
- cs-ar-heterogeneity
- cs-ar-logic
- cs-ar-memory
- cs-fpl-translation
- cs-git-shading
- cs-os-memory
- cs-os-principles
- cs-sep-context
- cs-sf-overview
estado: sin-empezar
titulo_original: Embedded Platforms
---

# Plataformas embebidas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Sistemas embebidos y tiempo real]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Embedded "Embedded Platforms" · **Título original:** Embedded Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Design and implement a small embedded system for a given platform (e.g., a smart alarm clock or a drone). ^o01
2. Describe the unique characteristics of embedded systems versus other systems. ^o02
3. Interface with sensors/actuators. ^o03
4. Debug a problem with an existing embedded platform. ^o04
5. Identify different types of embedded architectures. ^o05
6. Evaluate which architecture is best for a given set of requirements. ^o06
7. Design and develop software to interact with and control hardware. ^o07
8. Design methods for real-time systems. ^o08
9. Evaluate real-time scheduling and schedulability analysis. ^o09
10. Evaluate formal specification and verification of timing constraints and properties. ^o10

## Temas

- Introduction to the unique characteristics of embedded systems · *KA Core* ^t01
- API for custom architectures · *KA Core* ^t02
- Embedded Systems · *KA Core* ^t03
- Embedded programming · *KA Core* ^t04
- Hard real-time systems vs soft real-time systems · *KA Core* ^t05
- Real-time resource management · *KA Core* ^t06
- Memory management · *KA Core* ^t07
- Safety considerations and safety analysis · *KA Core* ^t08
- Sensors and actuators · *KA Core* ^t09
- Analysis and verification · *KA Core* ^t10
- Application design · *KA Core* ^t11

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AR-Heterogeneity - Arquitecturas heterogéneas]]
- [[AR-Logic - Lógica digital y sistemas digitales]]
- [[AR-Memory - Jerarquía de memoria]]
- [[FPL-Translation - Traducción y ejecución de lenguajes]]
- [[GIT-Shading - Sombreado y renderizado avanzado]]
- [[OS-Memory - Gestión de memoria]]
- [[OS-Principles - Principios de los sistemas operativos]]
- [[SEP-Context - Contexto social]]
- [[SF-Overview - Panorama de los sistemas informáticos]]

## Fuentes para investigar

- [[white-embedded|Making Embedded Systems: Design Patterns for Great Software]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Robot - Plataformas robóticas]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia si obtener una respuesta correcta demasiado tarde equivale a fallar? [[white-embedded|Lectura de contexto]]

**Idea de base** · ¿Cómo recuperar un dato escrito antes?

Separa memoria fija, pila y buffers en un dibujo de RAM. Aumenta una muestra hasta agotar el margen y justifica el límite.

**Si te atascas** · [[Atlas por capas#Memoria|Memoria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-embedded --niveles 1`.

**Para estudiar un tema concreto** · Separa el comportamiento lógico del tiempo disponible. Traza una entrada, una interrupción y una salida. Calcula el margen cuando coinciden dos eventos. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Embedded.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Cabían 500 muestras de 16 bits en 1 KiB de RAM. ¿Cuánto queda antes de contar otras estructuras?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 1024−1000=24 bytes. Pila y metadatos pueden hacer inviable el diseño.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-embedded --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas embebidas](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20embebidas) · Embedded Platforms · [[Def · Plazo de ejecución|Plazo de ejecución]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Introduction to the unique characteristics of embedded systems» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Plazo de ejecución
> {'id': 'memoria', 'nombre': 'Memoria', 'alias': ['RAM', 'memoria del computador'], 'base': ['byte', 'estado'], 'ayuda': ['cpu'], 'debajo': ['bit'], 'problema': '¿Cómo recuperar un dato escrito antes?', 'mecanismo': 'En un modelo de memoria direccionable usas una dirección para seleccionar una unidad. La tecnología de almacenamiento puede variar.', 'prueba': '¿Es la dirección lo mismo que el contenido?', 'contraste': 'La dirección identifica una ubicación en un espacio. El contenido puede variar.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Memoria'}
>
> Un ciclo de 10 ms con 3 ms de lectura y 6 de cálculo deja 1 ms para salida.
>
> **Prueba** · Simula un retardo adicional de 2 ms y registra plazos perdidos.
>
> **Lectura de contraste** · FreeRTOS Kernel Book, Task Management. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Application design». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SY](https://arxiv.org/list/cs.SY/recent) · [real time scheduling](https://arxiv.org/search/?query=real+time+scheduling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
