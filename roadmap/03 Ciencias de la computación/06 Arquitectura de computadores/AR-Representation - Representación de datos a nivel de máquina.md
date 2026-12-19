---
id: cs-ar-representation
tipo: unidad
titulo: Representación de datos a nivel de máquina
orden: 1
procedencia: fuente
codigo: AR-Representation
correspondencias:
- CS2023 AR-Representation
relacionados:
- cs-al-foundational
- cs-spd-game
estado: sin-empezar
titulo_original: Machine-Level Data Representation
---

# Representación de datos a nivel de máquina

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ciencias de la computación]] · **Área:** [[Arquitectura de computadores]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Representation "Machine-Level Data Representation" · **Título original:** Machine-Level Data Representation

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss why everything in computers are data, including instructions. ^o01
2. Explain how fixed-length number representations can affect accuracy and precision. ^o02
3. Describe how negative integers are stored in sign-magnitude and two s-complement representations. ^o03
4. Discuss how different formats can represent numerical data. ^o04
5. Explain the bit-level representation of non-numeric data, such as characters, strings, records, and arrays. ^o05
6. Translate numerical data from one format to another. ^o06
7. Describe how a single adder (without overflow detection) can handle both signed (two s complement) and unsigned (binary) input without knowing which format a given input is using. ^o07

## Temas

- Overview and history of computer architecture · *CS Core* ^t01
- Bits, bytes, and words · *CS Core* ^t02
- Unsigned, signed and two s complement representations · *CS Core* ^t03
- Numeric data representation and number bases · *CS Core* ^t04
- Representation of non-numeric data · *CS Core* ^t05
- Representation of records, arrays and UTF data types · *CS Core* ^t06

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[AL-Foundational - Estructuras de datos y algoritmos fundamentales]]
- [[SPD-Game - Plataformas de videojuegos]]

## Fuentes para investigar

- [[csapp3|Computer Systems: A Programmer's Perspective (3rd Edition)]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[patterson-hennessy-riscv|Computer Organization and Design RISC-V Edition: The Hardware Software Interface]] · acceso: restringido
- [[von-neumann-1945|First draft of a report on the EDVAC]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AR-Assembly - Organización de la máquina a nivel de ensamblador]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué hace posible cambiar de tarea conservando el circuito y cambiando solo la información almacenada? [[von-neumann-1945|Lectura de contexto]]

**Idea de base** · ¿Cuántas cosas distintas puedo distinguir con marcas de sí o no?

Interpreta el patrón 11111111 con y sin signo en complemento a dos. Señala qué dato falta para elegir la lectura.

**Si te atascas** · [[bit|Bit]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-representation --niveles 1`.

**Para estudiar un tema concreto** · Escribe una secuencia mínima y registra los cambios de estado visibles. Separa los efectos exigidos por la arquitectura de una posible realización interna. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Representation.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Interpreta 11111110 como entero sin signo de ocho bits y como complemento a dos.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Sin signo vale 254. En complemento a dos se resta 256 y resulta −2.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-representation --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Representación de datos a nivel de máquina](https://es.wikipedia.org/wiki/Special:Search?search=Representaci%C3%B3n%20de%20datos%20a%20nivel%20de%20m%C3%A1quina) · Machine-Level Data Representation · [[localidad-espacial|Localidad espacial]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Overview and history of computer architecture» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Localidad espacial
> {'id': 'bit', 'nombre': 'Bit', 'alias': ['binario', 'bits', 'información'], 'base': ['numero'], 'ayuda': ['logica'], 'debajo': ['puerta'], 'problema': '¿Cuántas cosas distintas puedo distinguir con marcas de sí o no?', 'mecanismo': 'Un dígito binario distingue dos valores. Puede realizarse mediante estados físicos distinguibles.', 'prueba': '¿Cuántos bits hacen falta para dar 100 códigos distintos y por qué?', 'contraste': 'Ocho. Cada posición duplica las combinaciones.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Bit', 'pendiente': False}
>
> Una línea de 64 bytes contiene 16 enteros de 4 bytes si el primero está alineado al inicio.
>
> **Prueba** · Calcula cuántas líneas tocan 32 enteros desde los desplazamientos 0 y 4.
>
> **Lectura de contraste** · CSAPP 3, §6.2. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Representation of records, arrays and UTF data types». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [cache replacement](https://arxiv.org/search/?query=cache+replacement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
