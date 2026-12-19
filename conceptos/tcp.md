---
id: "tcp"
titulo: "TCP"
alias: ["protocolo TCP"]
unidad: "cs-nc-reliability"
requiere: ["red"]
relaciones: {}
nucleo: false
principal: "cs-nc-reliability"
prueba: "¿Cada envío coincide con una lectura?"
contraste: "El receptor puede leer fragmentos o varios envíos juntos."
problema: "¿Cómo entregar un flujo ordenado pese a pérdidas?"
mecanismo: "Usa números de secuencia, confirmaciones y retransmisiones, entre otros mecanismos. Puede informar un fallo si se pierde la conexión."
origen: "archivo"
revision: "heredado"
pagina: "idea-tcp"
---
# TCP

Usa números de secuencia, confirmaciones y retransmisiones, entre otros mecanismos. Puede informar un fallo si se pierde la conexión.
