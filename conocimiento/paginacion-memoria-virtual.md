# ¿Cómo se conserva el desplazamiento al traducir una dirección?

Divide un espacio virtual de 16 bits en páginas de 4 KiB. Traduce 0x3A7C si la página 3 reside en el marco 9. Predice qué ocurre al cruzar 0x3FFF.

## Por qué se separan los bits

Una página contiene 4096 bytes, exactamente 2 elevado a 12. Al dividir la dirección por 4096, el cociente selecciona la página y los doce bits bajos retienen el resto. El mapeo sustituye el número de página por el número de marco. Dentro de cada bloque se mantiene el mismo orden de bytes.

## Traducción trabajada

La dirección 0x3A7C se descompone en página 3 y desplazamiento 0xA7C. Con marco 9 y permiso de lectura, el resultado es 0x9A7C. La siguiente dirección después de 0x3FFF requiere consultar la página 4. Su marco podría estar lejos del 9.

## Camino rápido y excepciones

La TLB guarda traducciones recientes. Si falta una traducción pero la tabla contiene una entrada presente y permitida, basta recuperarla. Una página ausente exige intervención del sistema. Una escritura sobre una página de solo lectura puede provocar una excepción aun cuando el marco esté presente.

## Coste y laboratorio

Con direcciones virtuales de 32 bits, páginas de 4 KiB y entradas de cuatro bytes, una tabla plana consume 4 MiB. Simula una TLB inicialmente vacía de dos entradas con reemplazo LRU sobre las páginas 3, 4, 3, 5, 4. Hay un acierto. Repite con tres entradas y explica por qué cambia el resultado. Declara todas las páginas presentes para aislar la variable.

## Evidencia de dominio

Entrega la traza con página, desplazamiento, marco y permisos. Distingue un fallo de TLB de una página ausente.
