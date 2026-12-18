---
id: cs-spd-common
tipo: unidad
titulo: Aspectos comunes de las plataformas
orden: 1
procedencia: fuente
codigo: SPD-Common
correspondencias:
- CS2023 SPD-Common
relacionados:
- cs-sec-engineering
- cs-sec-foundations
estado: sin-empezar
titulo_original: Common Aspects/Shared Concerns
---

# Aspectos comunes de las plataformas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Plataformas especializadas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Common "Common Aspects/Shared Concerns" · **Título original:** Common Aspects/Shared Concerns

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. List the constraints of mobile programming. ^o01
2. List the characteristics of scripting languages. ^o02
3. Describe the three-tier model of web programming. ^o03
4. Describe how the state is maintained in web programming. ^o04

## Temas

- Overview of development platforms (i.e., web, mobile, game, robotics, embedded, and interactive). · *CS Core* ^t01
- Programming via platform-specific Application Programming Interface (API) vs traditional application construction · *CS Core* ^t02
- Overview of platform Languages (e.g., Python, Swift, Lua, Kotlin) · *CS Core* ^t03
- Programming under platform constraints and requirements (e.g., available development tools, development, security considerations) · *CS Core* ^t04
- Techniques for learning and mastering a platform-specific programming language · *CS Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SEC-Engineering - Análisis, diseño e ingeniería de seguridad]]
- [[SEC-Foundations - Seguridad fundamental]]

## Fuentes para investigar

- [[mdn|MDN Web Docs]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Web - Plataformas web]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué puede prometer la misma interfaz cuando cambian la pantalla, la batería, el procesador y los métodos de entrada? [[cs2023|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Separa la interfaz común de una garantía específica del dispositivo. Diseña una alternativa cuando falte esa capacidad.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-common --niveles 1`.

**Para estudiar un tema concreto** · Fija dos plataformas con restricciones distintas. Conserva una tarea y compara recursos, interfaces y supuestos. ¿Qué comportamiento exige una adaptación? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Common.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos plataformas usan finales de línea diferentes. ¿Cómo evitar que se confundan con cambios de contenido?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Define una política de normalización para texto y prueba archivos de ambas procedencias. Conserva los binarios sin conversión.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-common --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Aspectos comunes de las plataformas](https://es.wikipedia.org/wiki/Special:Search?search=Aspectos%20comunes%20de%20las%20plataformas) · Common Aspects/Shared Concerns · [[Def · Presupuesto de cuadro|Presupuesto de cuadro]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Overview of development platforms (i.e., web, mobile, game, robotics, embedded, and interactive).» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Presupuesto de cuadro
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> A 60 Hz hay unos 16,67 ms por cuadro. Trabajo secuencial de 19 ms excede el presupuesto.
>
> **Prueba** · Dibuja cinco cuadros y señala dónde reducirías latencia.
>
> **Lectura de contraste** · MDN, Animation performance and frame rate. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Techniques for learning and mastering a platform-specific programming language». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [hardware accelerators](https://arxiv.org/search/?query=hardware+accelerators&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
