# ¿Qué permisos necesita realmente un monitor de recursos?

En un laboratorio local diseña una matriz con un lector de métricas y un exportador. Usa archivos ficticios de entrada y un directorio de resultados separado.

## Autoridad efectiva

Una operación legítima determina el recurso, la acción y la duración necesarios. Leer una captura y escribir un informe son capacidades independientes. Si ambos módulos comparten una identidad con permiso de escritura sobre las capturas, un fallo del exportador podría destruir la evidencia de entrada.

## Comprobación

Verifica que el lector puede abrir la captura pero no reemplazarla. Considera también los permisos del directorio que la contiene. El exportador debe crear su informe sin modificar entradas ni datos ajenos. Guarda los resultados esperados y observados para cada combinación.

## Evidencia de dominio

Justifica cada permiso concedido y prueba que las operaciones no previstas se deniegan sin perder la funcionalidad requerida.
