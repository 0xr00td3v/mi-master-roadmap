---
id: own-emb-01
tipo: unidad
titulo: Microcontroladores y periféricos
orden: 3
procedencia: sintesis
codigo: EMB-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Microcontroladores y periféricos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Sistemas embebidos y tiempo real]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-ESY

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Microcontroller architecture ^t01
- Memory-mapped I/O and interrupts ^t02
- Serial buses (UART, SPI, I2C) ^t03
- Timers and watchdogs ^t04

## Fuentes para investigar

- [[white-embedded|Making Embedded Systems: Design Patterns for Great Software]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SPD-Robot - Plataformas robóticas]] · [[EMB-02 - Sistemas operativos de tiempo real]]

**Entrada** · [[Arquitectura de computadores]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué cambia si obtener una respuesta correcta demasiado tarde equivale a fallar? [[white-embedded|Lectura de contexto]]

**Idea de base** · ¿Dónde guardar un operando inmediato del cálculo?

Traza desde un pulso de reloj hasta un desbordamiento. ¿Qué cambia con el prescalador y qué permanece fijo?

**Si te atascas** · [[Atlas por capas#Registro|Registro]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-emb-01 --niveles 1`.

**Para estudiar un tema concreto** · Separa el comportamiento lógico del tiempo disponible. Traza una entrada, una interrupción y una salida. Calcula el margen cuando coinciden dos eventos. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "EMB-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un temporizador recibe 1 MHz y divide por 100. ¿Cuántos pulsos divididos forman 10 ms?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Quedan 10000 pulsos por segundo. Se necesitan 100 pulsos, o contar de 0 a 99.

Practica en la terminal con `python3 estudio.py examen --tema own-emb-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Microcontroladores y periféricos](https://es.wikipedia.org/wiki/Special:Search?search=Microcontroladores%20y%20perif%C3%A9ricos) · [[Def · Plazo de ejecución|Plazo de ejecución]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Microcontroller architecture» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Plazo de ejecución
> {'id': 'registro', 'nombre': 'Registro', 'alias': ['registro de procesador'], 'base': ['estado', 'bit'], 'ayuda': [], 'debajo': ['puerta'], 'problema': '¿Dónde guardar un operando inmediato del cálculo?', 'mecanismo': 'Un registro de datos mantiene bits que una instrucción puede consultar o cambiar. El diseño físico puede usar biestables.', 'prueba': '¿Un registro de ocho bits distingue 300 estados a la vez?', 'contraste': 'Puede codificar 256 patrones, insuficientes para identificar 300 valores distintos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Registro'}
>
> Un ciclo de 10 ms con 3 ms de lectura y 6 de cálculo deja 1 ms para salida.
>
> **Prueba** · Simula un retardo adicional de 2 ms y registra plazos perdidos.
>
> **Lectura de contraste** · FreeRTOS Kernel Book, Task Management. **Práctica relacionada** · [[06 · Procesador de juguete]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Timers and watchdogs». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SY](https://arxiv.org/list/cs.SY/recent) · [real time scheduling](https://arxiv.org/search/?query=real+time+scheduling&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
