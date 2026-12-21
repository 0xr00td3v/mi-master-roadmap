# ¿Cómo puede un token conservar su propia información y combinarla con la de otro?

Calcula a mano la salida de dos posiciones. Usa puntuaciones ya escaladas de 0 y ln(3) para la segunda consulta y valores escalares de 2 y 10.

## Proyecciones

Dada una secuencia X de n filas y d columnas, cada cabeza calcula Q, K y V mediante tres proyecciones aprendidas. Una consulta compara lo que busca con las claves de las posiciones disponibles. Los valores contienen la información que se mezcla. Con claves de dimensión dₖ, QKᵀ produce n por n puntuaciones.

## Escala y normalización

La expresión es softmax((QKᵀ / √dₖ) + M)V. Si los componentes son independientes, centrados y de varianza unitaria, la varianza de la suma de productos crece con dₖ. La división limita ese crecimiento. La normalización se realiza por fila. En el ejemplo los exponenciales son 1 y 3, los pesos 0,25 y 0,75 y la salida 8.

## Máscara y coste

En una cabeza causal la primera posición solo ve el primer valor. Su salida vale 2. Al cambiar el segundo valor a 14, la segunda salida pasa a 11 y la primera permanece en 2. Una máscara aplicada después de softmax sin renormalizar puede romper esta propiedad de suma unitaria.

## Laboratorio

Fija las proyecciones y desactiva el abandono aleatorio. Modifica únicamente el sufijo y compara las salidas del prefijo con tolerancia numérica. Duplica n y cuenta las entradas de la matriz densa. Se cuadruplican. Distingue el número de comparaciones de la memoria temporal de una implementación por bloques.

## Evidencia de dominio

Entrega las formas de los tensores, el cálculo de una fila y una prueba que detecte información futura en una máscara causal.
