---
id: cs-spd-mobile
tipo: unidad
titulo: Plataformas móviles
orden: 3
procedencia: fuente
codigo: SPD-Mobile
correspondencias:
- CS2023 SPD-Mobile
relacionados:
- cs-dm-modeling
- cs-dm-querying
- cs-git-immersion
- cs-hci-accessibility
- cs-hci-user
- cs-nc-fundamentals
- cs-pdc-algorithms
- cs-sdf-practices
estado: sin-empezar
titulo_original: Mobile Platforms
---

# Plataformas móviles

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Plataformas especializadas]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área SPD (Specialized Platform Development), unidad SPD-Mobile "Mobile Platforms" · **Título original:** Mobile Platforms

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Compare mobile programming with general-purpose programming. ^o01
2. Develop a location-aware mobile application with data API integration. ^o02
3. Build a sensor-driven mobile application capable of logging data on a remote server. ^o03
4. Create a communication app incorporating telephony and instant messaging. ^o04
5. Evaluate the pros and cons of native and cross-platform mobile application development. ^o05

## Temas

- Development with · *KA Core* ^t01
- Mobile platform constraints · *KA Core* ^t02
- Access · *KA Core* ^t03
- Development · *Non-core* ^t04
- Mobile platform constraints · *Non-core* ^t05
- Mobile computing affordances · *Non-core* ^t06
- Specification and testing · *Non-core* ^t07
- Asynchronous computing · *Non-core* ^t08

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[DM-Modeling - Modelado de datos]]
- [[DM-Querying - Construcción de consultas]]
- [[GIT-Immersion - Inmersión]]
- [[HCI-Accessibility - Accesibilidad y diseño inclusivo]]
- [[HCI-User - Comprender al usuario]]
- [[NC-Fundamentals - Fundamentos de redes]]
- [[PDC-Algorithms - Algoritmos paralelos y distribuidos]]
- [[SDF-Practices - Prácticas de desarrollo de software]]

## Fuentes para investigar

- [[mdn|MDN Web Docs]] · acceso: abierto
- [[roadmap-sh|Computer Science Roadmap: Curriculum for the self taught developer]] · acceso: abierto
- [[wcag22|Web Content Accessibility Guidelines (WCAG) 2.2]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Web - Plataformas web]] · [[SPD-Game - Plataformas de videojuegos]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué puede prometer la misma interfaz cuando cambian la pantalla, la batería, el procesador y los métodos de entrada? [[cs2023|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Traza una interrupción durante una edición móvil. ¿Qué estado mínimo permite reanudar sin perder el trabajo?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-spd-mobile --niveles 1`.

**Para estudiar un tema concreto** · Fija dos plataformas con restricciones distintas. Conserva una tarea y compara recursos, interfaces y supuestos. ¿Qué comportamiento exige una adaptación? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SPD-Mobile.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una aplicación se suspende mientras se rellena un formulario. ¿Qué estado debería poder recuperar?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Conserva el borrador necesario según consentimiento, protege datos sensibles y prueba reanudación y descarte.

Practica en la terminal con `python3 estudio.py examen --tema cs-spd-mobile --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Plataformas móviles](https://es.wikipedia.org/wiki/Special:Search?search=Plataformas%20m%C3%B3viles) · Mobile Platforms · [[Def · Presupuesto de cuadro|Presupuesto de cuadro]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Development with» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Presupuesto de cuadro
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> A 60 Hz hay unos 16,67 ms por cuadro. Trabajo secuencial de 19 ms excede el presupuesto.
>
> **Prueba** · Dibuja cinco cuadros y señala dónde reducirías latencia.
>
> **Lectura de contraste** · MDN, Animation performance and frame rate. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Asynchronous computing». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [hardware accelerators](https://arxiv.org/search/?query=hardware+accelerators&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
