---
id: cs-ar-logic
tipo: unidad
titulo: Lógica digital y sistemas digitales
orden: 1
procedencia: fuente
codigo: AR-Logic
correspondencias:
- CS2023 AR-Logic
relacionados:
- cs-sf-foundations
- cs-sf-overview
- cs-spd-embedded
estado: sin-empezar
titulo_original: Digital Logic and Digital Systems
---

# Lógica digital y sistemas digitales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Diseño digital]] · **Procedencia:** `fuente`
> **Origen:** CS2023, área AR (Architecture and Organization), unidad AR-Logic "Digital Logic and Digital Systems" · **Título original:** Digital Logic and Digital Systems

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Discuss the progression of computer technology components from vacuum tubes to VLSI, from mainframe computer architectures to the organization of warehouse-scale computers. ^o01
2. Describe parallelism and data dependencies between and within components in a modern heterogeneous computer architecture. ^o02
3. Explain the relationship between parallelism and power consumption. ^o03
4. Construct the design of basic building blocks for a computer: arithmetic-logic unit (gate-level), registers (gate-level), central processing unit (register transfer-level), and memory (register transfer-level). ^o04
5. Evaluate simple building blocks (e.g., arithmetic-logic unit, registers, movement between registers) of a simple computer design. ^o05
6. Analyze the timing behavior of a pipelined processor, identifying data dependency issues. ^o06

## Temas

- Combinational vs sequential logic/field programmable gate arrays (FPGAs) · *KA Core* ^t01
- Computer-aided design tools that process hardware and architectural representations · *KA Core* ^t02
- High-level synthesis · *KA Core* ^t03
- System-on-chip (SoC) design flow · *KA Core* ^t04
- Physical constraints · *KA Core* ^t05

## Relaciones

Ver también (relación citada por CS2023 en los temas de esta unidad):

- [[SF-Foundations - Conceptos básicos de sistemas]]
- [[SF-Overview - Panorama de los sistemas informáticos]]
- [[SPD-Embedded - Plataformas embebidas]]

## Fuentes para investigar

- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[shannon-1938|A symbolic analysis of relay and switching circuits]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[DIG-02 - Lógica secuencial y máquinas de estados]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo convertir condiciones lógicas escritas sobre papel en una red de interruptores que tome decisiones? [[shannon-1938|Lectura de contexto]]

**Idea de base** · ¿Cómo realizar una operación booleana en un circuito?

Construye XOR con AND, OR y NOT. Verifica cuatro filas y explica qué oculta la tabla acerca del tiempo de propagación.

**Si te atascas** · [[Atlas por capas#Puerta lógica|Puerta lógica]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad cs-ar-logic --niveles 1`.

**Para estudiar un tema concreto** · Escribe entradas, estado y salidas. Completa la tabla para un circuito pequeño y dibuja una traza temporal. ¿Qué cambia si dos señales llegan en instantes distintos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "AR-Logic.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué puerta reconoce que dos bits son diferentes? Justifica con sus cuatro salidas.

> [!tip]- Contrasta tu respuesta después de intentarlo
> XOR da 0,1,1,0 para 00,01,10,11. OR falla en el último caso.

Practica en la terminal con `python3 estudio.py examen --tema cs-ar-logic --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Lógica digital y sistemas digitales](https://es.wikipedia.org/wiki/Special:Search?search=L%C3%B3gica%20digital%20y%20sistemas%20digitales) · Digital Logic and Digital Systems · [[Def · Álgebra de Boole|Álgebra de Boole]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Combinational vs sequential logic/field programmable gate arrays (FPGAs)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Álgebra de Boole
> {'id': 'puerta', 'nombre': 'Puerta lógica', 'alias': ['compuerta', 'álgebra de Boole', 'lógica digital'], 'base': ['logica'], 'ayuda': ['bit'], 'debajo': ['transistor', 'logica'], 'problema': '¿Cómo realizar una operación booleana en un circuito?', 'mecanismo': 'Asigna intervalos de tensión a estados y diseña redes de transistores que implementen la tabla.', 'prueba': '¿Qué entrada distingue OR de XOR con dos bits?', 'contraste': 'Cuando ambos son uno, OR da uno y XOR cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Puerta%20l%C3%B3gica'}
>
> XOR da uno en 01 y 10. OR además acepta 11.
>
> **Prueba** · Construye XOR con AND, OR y NOT y verifica cuatro casos.
>
> **Lectura de contraste** · Nand2Tetris, proyecto 1. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Physical constraints». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [logic synthesis](https://arxiv.org/search/?query=logic+synthesis&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
