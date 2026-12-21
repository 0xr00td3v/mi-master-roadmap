# ¿Qué cambiaría una refactorización que conserva el comportamiento?

Separa el analizador de memoria de la lectura de archivos. Define un contrato para texto incompleto y campos reordenados.

## Oráculo y aislamiento

Una prueba necesita una entrada controlada y una conclusión observable. Al entregar texto en memoria puedes controlar las líneas y aislar el cálculo del estado real de la máquina. Comprobar el orden de llamadas internas ata la prueba a una implementación.

## Prueba de mutación

Usa un total de 100, memoria disponible de 30 y libre de 5. La estimación esperada es 70. Sustituye temporalmente disponible por libre en una copia. Si la prueba acepta 95, el oráculo no distingue ambas definiciones. Conserva también un caso con total cero y describe la salida de error.

## Evidencia de dominio

Presenta una prueba que siga pasando tras cambiar el algoritmo y que falle ante un error introducido en el cálculo.
