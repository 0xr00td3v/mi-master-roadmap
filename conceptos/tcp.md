---
id: tcp
titulo: TCP
aliases:
  - protocolo TCP
area: redes-y-comunicaciones
temario:
  - cs-nc-reliability
requiere:
  - red
recomienda:
  - estado
mecanismos:
  - red
problema: ¿Cómo entregar un flujo ordenado pese a pérdidas?
mecanismo: "Usa números de secuencia, confirmaciones y retransmisiones, entre otros mecanismos. Puede informar un fallo si se pierde la conexión."
prueba: ¿Cada envío coincide con una lectura?
contraste: El receptor puede leer fragmentos o varios envíos juntos.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# TCP

Usa números de secuencia, confirmaciones y retransmisiones, entre otros mecanismos. Puede informar un fallo si se pierde la conexión.
