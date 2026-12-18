---
id: ce-cae3
tipo: unidad
titulo: Magnitudes eléctricas y elementos básicos
orden: 3
procedencia: fuente
codigo: CE-CAE3
correspondencias:
- CE2016 CE-CAE3
relacionados: []
estado: sin-empezar
titulo_original: Electrical quantities and basic elements
---

# Magnitudes eléctricas y elementos básicos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Circuitos y electrónica]] · **Procedencia:** `fuente`
> **Origen:** CE2016, área CE-CAE (Circuits and Electronics), unidad CE-CAE3 "Electrical quantities and basic elements" · **Título original:** Electrical quantities and basic elements

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. State the definitions and representations of basic electrical quantities (charge, current, voltage, energy, power), as well as the relationships among them. ^o01
2. Define and represent basic circuit elements (resistors, inductors, capacitors). ^o02
3. Solve problems using Ohm's law, including its power representations. ^o03
4. Analyze basic electrical circuits using Ohm's law. ^o04
5. Explain the difference between resistance and reactance, the meaning of phase, and the effect of frequency on capacitance and inductance. ^o05
6. Elective Learning Outcomes: Interpret the role of capacitors and inductors as basic storage elements. ^o06
7. Contrast related electrical quantities and concepts including frequency response, sinusoids, convolution, diodes and transistors, and other storage elements. ^o07
8. Provide examples of using circuit simulators to model and analyze simple circuits. ^o08

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Diferencia de potencial, corriente y resistencia ^t01
- Potencia en una carga resistiva ideal ^t02

## Fuentes para investigar

- [[horowitz-hill|The art of electronics]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CE-CAE2 - Herramientas, normas y restricciones de ingeniería]] · [[ELE-04 - Análisis de circuitos]]

**Entrada** · [[Física para la computación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir una corriente antes de construir el circuito y decidir qué puede ignorar el modelo ideal? [[horowitz-hill|Lectura de contexto]]

**Idea de base** · ¿Qué limita la corriente en una trayectoria cerrada?

Reconstruye voltaje como energía por carga y corriente como carga por tiempo. Multiplica las unidades y explica dónde aparece la potencia.

**Si te atascas** · [[Atlas por capas#Circuito eléctrico|Circuito eléctrico]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad ce-cae3 --niveles 1`.

**Para estudiar un tema concreto** · Marca referencias de tensión y sentidos de corriente. Justifica el balance en un nodo. Cambia una carga en el esquema y predice qué lectura variará antes de simular. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CE-CAE3.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué corriente pasa por 2 kΩ con una caída de 5 V?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 5/2000 A equivale a 2,5 mA. Comprueba el prefijo kilo.

Practica en la terminal con `python3 estudio.py examen --tema ce-cae3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Magnitudes eléctricas y elementos básicos](https://es.wikipedia.org/wiki/Special:Search?search=Magnitudes%20el%C3%A9ctricas%20y%20elementos%20b%C3%A1sicos) · Electrical quantities and basic elements · [[Def · Ley de Ohm|Ley de Ohm]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Diferencia de potencial, corriente y resistencia» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Ohm
> {'id': 'circuito', 'nombre': 'Circuito eléctrico', 'alias': ['ley de Ohm', 'voltaje'], 'base': ['carga', 'energia'], 'ayuda': ['algebra'], 'debajo': ['carga', 'energia'], 'problema': '¿Qué limita la corriente en una trayectoria cerrada?', 'mecanismo': 'En una resistencia ideal la caída de tensión es proporcional a la corriente. El voltio expresa energía por unidad de carga.', 'prueba': '¿Qué intensidad predice una resistencia de 2 Ω con 4 V?', 'contraste': '2 A en el modelo óhmico. No supone que todos los dispositivos sean lineales.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Circuito%20el%C3%A9ctrico'}
>
> En simulación, 3 V sobre 1 kΩ producen 3 mA y disipan 9 mW.
>
> **Prueba** · Duplica la tensión en el simulador y comprueba cómo escala la potencia.
>
> **Lectura de contraste** · OpenStax University Physics 2 §§9.4–9.5. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Potencia en una carga resistiva ideal». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.ins-det](https://arxiv.org/list/physics.ins-det/recent) · [electronic noise measurement](https://arxiv.org/search/?query=electronic+noise+measurement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
