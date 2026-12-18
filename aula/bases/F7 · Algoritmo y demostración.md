# ¿Qué convierte una instrucción en un procedimiento fiable?

[[F6 · Funciones y cambio|Anterior]] · [[Antes de programar]] · [[01 · Terminal y primer programa|Después de la defensa]]

Cuatro lectores tienen 0, 1, 2 y 3 préstamos. Escribe instrucciones para obtener el total usando solo una tarjeta visible y un contador. Decide qué hacer cuando la pila esté vacía.

## De la acción a una prueba

Para este problema un algoritmo debe indicar pasos ejecutables y terminar para toda pila finita válida. Una especificación dice qué resultado esperas. Un procedimiento propone cómo llegar. Exigir «suma bien» deja al ejecutor todo el trabajo.

1. Inicializa el total en cero.
2. Mientras haya tarjetas pendientes, lee una, añade su cantidad al total y pásala al montón de leídas.
3. Entrega el total.

Dibuja tres columnas con las pendientes, las leídas y el total. Simula una ronda sin mirar los pasos. ¿Cómo convencerías a otra persona de que funciona también para una pila de cien?

> [!tip]- Prueba por invariante
> Al principio el total es la suma de las leídas, pues no hay ninguna. Incorporar una tarjeta cambia ambas sumas en la misma cantidad. Al terminar todas están leídas, así que el total satisface la especificación. Las pendientes disminuyen de una en una sin bajar de cero. Esto último demuestra terminación para una pila finita. En el ejemplo el total es 6.

## ¿Por qué estudiar límites?

Introduce un contador que solo admita valores de 0 a 7 y agrega una tarjeta con 4. ¿Qué parte de tu prueba dependía de la aritmética disponible? Distingue el objeto matemático del dispositivo. Decide si rechazar el caso, ampliar el contador o definir otra operación.

**Raíz histórica** · En [[turing-1936]], Turing formalizó pasos de cálculo y límites de procedimientos mecánicos. Su modelo estudia qué se puede computar incluso antes de escoger una máquina física. Lee el inicio y contrasta «calcular» con «calcular eficientemente».

**Defensa F7** · Repite con una pila vacía y otra con cantidades desordenadas. Exhibe un error que dé la respuesta correcta en la primera. Explica qué cambia al sumar índices en vez de datos. Después contrasta con [[01 · Terminal y primer programa]], donde las cantidades coinciden con los índices, y [[13 · Prueba matemática]].
