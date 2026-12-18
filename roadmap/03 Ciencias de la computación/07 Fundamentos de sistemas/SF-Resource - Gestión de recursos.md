---
id: cs-sf-resource
tipo: unidad
titulo: Gestión de recursos
orden: 3
procedencia: fuente
codigo: SF-Resource
correspondencias:
- CS2023 SF-Resource
relacionados:
- cs-nc-fundamentals
- cs-os-files
- cs-os-memory
- cs-os-scheduling
estado: sin-empezar
titulo_original: Resource Management
---

# Gestión de recursos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Fundamentos de sistemas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SF (Systems Fundamentals), unidad SF-Resource "Resource Management" · **Título original:** Resource Management

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Define how finite computer resources (e.g., processor share, memory, storage, and network bandwidth) are managed by their careful allocation to existing entities. ^o01
2. Describe how common resource allocation/scheduling algorithms work. ^o02
3. Develop common scheduling algorithms and evaluate their performances. ^o03
4. Describe the pros and cons of common scheduling algorithms. ^o04

## Temas

- Different types of resources (e.g., processor share, memory, disk, net bandwidth) · *CS Core* ^t01
- Common resource allocation/scheduling algorithms (e.g., first-come-first-serve, priority-based scheduling, fair scheduling, and preemptive scheduling) · *CS Core* ^t02
- Advantages and disadvantages of common scheduling algorithms · *KA Core* ^t03

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[NC-Fundamentals - Fundamentos de redes]]
- [[OS-Files - Sistemas de archivos]]
- [[OS-Memory - Gestión de memoria]]
- [[OS-Scheduling - Planificación]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[saltzer-1984|End-to-end arguments in system design]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SF-Foundations - Conceptos básicos de sistemas]] · [[SF-Performance - Rendimiento del sistema]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir la conducta conjunta cuando cada parte se entiende por separado pero comparte recursos con otras? [[csapp3|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Modela dos tareas que compiten por memoria. ¿Qué condición permite atender ambas y qué política decide en escasez?

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-sf-resource --niveles 1`.

**Para estudiar un tema concreto** · Dibuja productor, consumidor y recurso compartido. Sigue una petición completa. Estima demanda y capacidad antes de aumentar solo una de ellas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SF-Resource.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una cola recibe 120 tareas por segundo y atiende 100. ¿Cuánto crece en medio minuto?

> [!tip]- Contrasta tu respuesta después de intentarlo
> A carga constante, sin descartes ni límites, suma 20 por segundo, es decir 600 tareas.

Practica en la terminal con `python3 estudio.py examen --tema cs-sf-resource --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión de recursos](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20de%20recursos) · Resource Management · [[Def · Ley de Amdahl|Ley de Amdahl]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Different types of resources (e.g., processor share, memory, disk, net bandwidth)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Amdahl
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Si se duplica la velocidad del 80 % del trabajo, el tiempo normalizado queda en 0,6 y la aceleración es 1,67.
>
> **Prueba** · Calcula el límite cuando esa parte se hace instantánea.
>
> **Lectura de contraste** · CSAPP 3, §1.9.1. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Advantages and disadvantages of common scheduling algorithms». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.PF](https://arxiv.org/list/cs.PF/recent) · [performance modeling](https://arxiv.org/search/?query=performance+modeling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
