---
id: own-dig-02
tipo: unidad
titulo: Lógica secuencial y máquinas de estados
orden: 2
procedencia: sintesis
codigo: DIG-02
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Lógica secuencial y máquinas de estados

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Diseño digital]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-DIG

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Latches and flip-flops ^t01
- Registers and counters ^t02
- Finite state machine design ^t03
- Clocking and timing constraints ^t04

## Fuentes para investigar

- [[harris-ddca-riscv|Digital Design and Computer Architecture: RISC-V Edition]] · acceso: restringido
- [[nand2tetris|Home – nand2tetris]] · acceso: abierto
- [[shannon-1938|A symbolic analysis of relay and switching circuits]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[AR-Logic - Lógica digital y sistemas digitales]] · [[DIG-03 - Lenguajes de descripción de hardware y FPGA]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo convertir condiciones lógicas escritas sobre papel en una red de interruptores que tome decisiones? [[shannon-1938|Lectura de contexto]]

**Idea de base** · ¿Qué parte del pasado influye en la siguiente decisión?

Dibuja dos historias con igual entrada actual pero salidas distintas. ¿Qué bit del pasado necesitas conservar?

**Si te atascas** · [[Atlas por capas#Estado|Estado]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-dig-02 --niveles 1`.

**Para estudiar un tema concreto** · Escribe entradas, estado y salidas. Completa la tabla para un circuito pequeño y dibuja una traza temporal. ¿Qué cambia si dos señales llegan en instantes distintos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "DIG-02.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Diseña una máquina que marque si ha recibido una cantidad impar de unos.

> [!tip]- Contrasta tu respuesta después de intentarlo
> Dos estados, par inicial e impar. Un uno conmuta y un cero mantiene el estado.

Practica en la terminal con `python3 estudio.py examen --tema own-dig-02 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Lógica secuencial y máquinas de estados](https://es.wikipedia.org/wiki/Special:Search?search=L%C3%B3gica%20secuencial%20y%20m%C3%A1quinas%20de%20estados) · [[Def · Álgebra de Boole|Álgebra de Boole]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Latches and flip-flops» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Álgebra de Boole
> {'id': 'estado', 'nombre': 'Estado', 'alias': ['máquina de estados', 'autómata finito'], 'base': ['modelo'], 'ayuda': ['funcion'], 'debajo': ['bit'], 'problema': '¿Qué parte del pasado influye en la siguiente decisión?', 'mecanismo': 'Representa la información necesaria para que estado y entrada determinen el siguiente estado en un modelo determinista.', 'prueba': '¿Cuántos estados bastan para indicar si el número de pulsos fue par?', 'contraste': 'Dos. Alterna en cada pulso.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Estado'}
>
> XOR da uno en 01 y 10. OR además acepta 11.
>
> **Prueba** · Construye XOR con AND, OR y NOT y verifica cuatro casos.
>
> **Lectura de contraste** · Nand2Tetris, proyecto 1. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Clocking and timing constraints». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.AR](https://arxiv.org/list/cs.AR/recent) · [logic synthesis](https://arxiv.org/search/?query=logic+synthesis&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
