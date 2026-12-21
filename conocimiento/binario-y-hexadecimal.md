# ¿Por qué 1111 + 0001 puede dar cero?

Trabaja con cuatro bits y suma 1111 + 0001. Predice el patrón almacenado, el acarreo de salida y el resultado con signo. Repite con 0111 + 0001.

## El ancho es parte del problema

En base dos, el bit i pesa 2 elevado a i. Cuatro posiciones distinguen 16 patrones. Al guardar solo cuatro bits de una suma se conserva su residuo módulo 16. En la primera operación, 15 + 1 produce 10000. El registro contiene 0000 y el acarreo vale uno.

## Dos interpretaciones del mismo circuito

En complemento a dos de cuatro bits, el bit superior pesa −8. Así, 1111 representa −1 y la suma con 1 vale 0, que cabe. En la segunda operación ambos operandos representan positivos. El patrón 1000 representa −8 en lugar de 8. Hay desbordamiento con signo sin acarreo de salida.

## Del patrón al circuito

En una columna con entradas a, b y acarreo c, la suma es a XOR b XOR c. El siguiente acarreo es uno si al menos dos entradas son uno. Se puede verificar la conservación local con a + b + c = suma + 2 × acarreo.

## Laboratorio

Construye las ocho filas de la tabla. Encadena cuatro columnas y contrasta los 256 pares posibles con la suma módulo 16. Luego compara una cadena de acarreo con una red que calcula señales de generación y propagación en paralelo. Cuenta niveles lógicos y declara qué retardo supones para cada puerta.

## Evidencia de dominio

Distingue acarreo y desbordamiento con signo usando dos contraejemplos. Justifica la extensión a ocho bits.
