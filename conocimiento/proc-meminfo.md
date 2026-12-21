# ¿Cuánta memoria puede usar un proceso nuevo sin recurrir al intercambio?

Usa una captura con MemTotal de 8000 kB, MemFree de 500 kB y MemAvailable de 3000 kB. Compara dos definiciones de memoria ocupada.

## Libre y recuperable

MemFree cuenta memoria sin usar. Linux puede recuperar parte de la caché de archivos y de otras estructuras. MemAvailable estima cuánto podría emplearse en nuevas aplicaciones sin intercambio, teniendo en cuenta reservas y costes de recuperación. No toda la caché es inmediatamente recuperable.

## Diseño de Syswatch

La diferencia entre total y libre vale 7500 kB. Si la pregunta es qué parte del total no se estima disponible, la diferencia correcta es 5000 kB, un 62,5 %. La segunda cifra es una estimación. No corresponde a la suma de memoria residente de los procesos.

## Prueba

Permuta las líneas, añade campos desconocidos y elimina MemAvailable. El resultado de las dos primeras pruebas debe coincidir. En la última, el monitor debe marcar la estimación como ausente. Sustituir el dato por cero indicaría falsamente una ocupación del 100 %.

## Evidencia de dominio

Guarda las tres entradas originales y la etiqueta de cada métrica. Rechaza un total nulo y comunica la ausencia de MemAvailable.
