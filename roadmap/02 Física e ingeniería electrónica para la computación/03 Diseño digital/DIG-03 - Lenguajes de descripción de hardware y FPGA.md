---
id: own-dig-03
tipo: unidad
titulo: Lenguajes de descripción de hardware y FPGA
orden: 3
procedencia: sintesis
codigo: DIG-03
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Lenguajes de descripción de hardware y FPGA

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Diseño digital]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-DIG

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Hardware description languages (Verilog, VHDL) ^t01
- Synthesis and simulation ^t02
- FPGA architecture ^t03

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

**Idea de base** · ¿Dónde guardar un operando inmediato del cálculo?

Traza dos registros que intercambian datos en un flanco. Distingue el circuito simultáneo de dos asignaciones consecutivas.

**Si te atascas** · [[Atlas por capas#Registro|Registro]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-dig-03 --niveles 1`.

**Para estudiar un tema concreto** · Escribe entradas, estado y salidas. Completa la tabla para un circuito pequeño y dibuja una traza temporal. ¿Qué cambia si dos señales llegan en instantes distintos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DIG-03.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En Verilog secuencial, ¿qué hace un flanco con a <= b y b <= a si a=1 y b=0?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las asignaciones no bloqueantes toman valores previos. Tras actualizar quedan a=0 y b=1.

Practica en la terminal con `python3 estudio.py examen --tema own-dig-03 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Lenguajes de descripción de hardware y FPGA](https://es.wikipedia.org/wiki/Special:Search?search=Lenguajes%20de%20descripci%C3%B3n%20de%20hardware%20y%20FPGA) · [[Def · Álgebra de Boole|Álgebra de Boole]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Hardware description languages (Verilog, VHDL)» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Álgebra de Boole
> {'id': 'registro', 'nombre': 'Registro', 'alias': ['registro de procesador'], 'base': ['estado', 'bit'], 'ayuda': [], 'debajo': ['puerta'], 'problema': '¿Dónde guardar un operando inmediato del cálculo?', 'mecanismo': 'Un registro de datos mantiene bits que una instrucción puede consultar o cambiar. El diseño físico puede usar biestables.', 'prueba': '¿Un registro de ocho bits distingue 300 estados a la vez?', 'contraste': 'Puede codificar 256 patrones, insuficientes para identificar 300 valores distintos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Registro'}
>
> XOR da uno en 01 y 10. OR además acepta 11.
>
> **Prueba** · Construye XOR con AND, OR y NOT y verifica cuatro casos.
>
> **Lectura de contraste** · Nand2Tetris, proyecto 1. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «FPGA architecture». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [logic synthesis](https://arxiv.org/search/?query=logic+synthesis&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
