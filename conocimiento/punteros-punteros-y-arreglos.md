# ¿Qué cambia al incrementar un puntero y qué cambia al incrementar el objeto?

Dibuja tres elementos de un arreglo de enteros con valores 7, 11 y 13. Sitúa p en el primero y predice el efecto de ++p y de ++(*p) en ese orden.

## Tres objetos y una referencia

En C, si declaras `int a[3] = {7,11,13}` e `int *p = a`, p contiene la dirección del primer elemento. El objeto p también tiene su propia dirección. La expresión `*p` designa el entero apuntado. Con `++p` pasa a designar el segundo y con `++(*p)` el arreglo queda en 7, 12, 13.

## La escala depende del tipo

Si cada entero ocupa cuatro bytes y el primero comienza en la dirección ilustrativa 1000, las direcciones iniciales son 1000, 1004 y 1008. La resta de dos punteros del mismo arreglo cuenta elementos. La diferencia entre el tercero y el primero vale dos.

## Límite y duración

Puedes formar `a + 3` como límite exclusivo y comparar el cursor con ese límite antes de leer. Desreferenciarlo tiene comportamiento indefinido. Una dirección guardada tampoco prolonga la vida de una variable automática cuando sales de su bloque.

## Laboratorio

Recorre el arreglo por índices y por cursores. Contrasta longitud cero, uno y tres sobre el mismo almacenamiento válido. Imprime direcciones con `%p` convirtiéndolas a `void *`. Comprueba qué cambia al sustituir int por double. Registra el tamaño real con sizeof y no presupongas cuatro bytes.

## Evidencia de dominio

Reconstruye el estado sin ejecutar el programa. Explica por qué el límite final puede calcularse y no debe leerse.
