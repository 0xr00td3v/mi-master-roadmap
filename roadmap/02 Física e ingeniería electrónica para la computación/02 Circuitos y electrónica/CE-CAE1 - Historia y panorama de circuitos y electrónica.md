---
id: ce-cae1
tipo: unidad
titulo: Historia y panorama de circuitos y electrónica
orden: 1
procedencia: fuente
codigo: CE-CAE1
correspondencias:
- CE2016 CE-CAE1
relacionados: []
estado: sin-empezar
titulo_original: History and Overview
---

# Historia y panorama de circuitos y electrónica

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Circuitos y electrónica]] · **Procedencia:** `fuente`
> **Origen:** CE2016, área CE-CAE (Circuits and Electronics), unidad CE-CAE1 "History and Overview" · **Título original:** History and Overview

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe ways in which computer engineering uses or benefits from electronic devices and circuits. ^o01
2. Identify some contributors to circuits and electronics and relate their achievements to this knowledge area. ^o02
3. Explain the key differences between analog and digital systems, their implementations, and methods for approximating digital behavior with analog systems. ^o03
4. Summarize basic electrical quantities and elements that show the relationship between current and voltage. ^o04
5. Describe the use of the transistor as an amplifier and as a switch. ^o05
6. Explain the historical progression from discrete devices to integrated circuits to current state-of-the-art electronics. ^o06

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- De los componentes discretos al circuito integrado ^t01
- Conmutación digital frente a amplificación analógica ^t02

## Dónde leer

*Capítulos concretos según el índice descargado de cada libro. La correspondencia capítulo → nodo es una decisión propia (`decision`); los capítulos no se han resumido: léelos en la fuente.*

- *University Physics Volume 2*, cap. 9: [Current and Resistance](https://openstax.org/books/university-physics-volume-2/pages/9-1-electrical-current)
- *University Physics Volume 2*, cap. 10: [Direct-Current Circuits](https://openstax.org/books/university-physics-volume-2/pages/10-1-electromotive-force)

Títulos de capítulos y secciones tomados de: *University Physics Volume 2* © OpenStax (Rice University), Creative Commons Attribution-NonCommercial-ShareAlike License (http://creativecommons.org/licenses/by-nc-sa/4.0/).

## Fuentes para investigar

- [[openstax-uphys2|Preface - University Physics Volume 2 – OpenStax]] · acceso: abierto
- [[horowitz-hill|The art of electronics]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CE-CAE2 - Herramientas, normas y restricciones de ingeniería]]

**Entrada** · [[Física para la computación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir una corriente antes de construir el circuito y decidir qué puede ignorar el modelo ideal? [[horowitz-hill|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir lo que se dijo entonces de una lectura posterior?

Compara una válvula y un transistor como interruptores. Busca una fuente de época para distinguir fecha de invención y uso extendido.

**Si te atascas** · [[Atlas por capas#Fuente primaria|Fuente primaria]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad ce-cae1 --niveles 1`.

**Para estudiar un tema concreto** · Marca referencias de tensión y sentidos de corriente. Justifica el balance en un nodo. Cambia una carga en el esquema y predice qué lectura variará antes de simular. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CE-CAE1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué cambió al integrar varios transistores en una pastilla frente a montarlos por separado?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Se trasladaron muchas conexiones a la fabricación del chip. Esto acortó interconexiones y permitió mayor densidad.

Practica en la terminal con `python3 estudio.py examen --tema ce-cae1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Historia y panorama de circuitos y electrónica](https://es.wikipedia.org/wiki/Special:Search?search=Historia%20y%20panorama%20de%20circuitos%20y%20electr%C3%B3nica) · History and Overview · [[Def · Ley de Ohm|Ley de Ohm]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «De los componentes discretos al circuito integrado» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Ohm
> {'id': 'historica', 'nombre': 'Fuente primaria', 'alias': ['historia', 'fuentes primarias'], 'base': ['evidencia'], 'ayuda': [], 'debajo': ['evidencia'], 'problema': '¿Cómo distinguir lo que se dijo entonces de una lectura posterior?', 'mecanismo': 'Identifica fecha, autoría, destinatario y contexto. Una fuente es primaria respecto a una pregunta concreta.', 'prueba': '¿Una patente demuestra adopción comercial?', 'contraste': 'Documenta una reivindicación registrada. La adopción requiere otra evidencia.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fuente%20primaria'}
>
> En simulación, 3 V sobre 1 kΩ producen 3 mA y disipan 9 mW.
>
> **Prueba** · Duplica la tensión en el simulador y comprueba cómo escala la potencia.
>
> **Lectura de contraste** · OpenStax University Physics 2 §§9.4–9.5. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Conmutación digital frente a amplificación analógica». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.ins-det](https://arxiv.org/list/physics.ins-det/recent) · [electronic noise measurement](https://arxiv.org/search/?query=electronic+noise+measurement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
