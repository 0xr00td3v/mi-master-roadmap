---
id: archivo
titulo: Archivo
aliases:
  - sistema de archivos
  - disco
area: sistemas-operativos
temario:
  - cs-os-files
requiere:
  - byte
recomienda:
  - fd
mecanismos:
  - sys
  - almacenamiento
problema: ¿Cómo conservar una secuencia de datos identificable?
mecanismo: Un sistema de archivos asocia nombres con objetos y organiza bloques. Una lectura puede satisfacerse en memoria.
prueba: ¿Cada lectura del programa es una lectura del disco?
contraste: La caché del sistema puede contener ya los bytes pedidos.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Archivo

Un sistema de archivos asocia nombres con objetos y organiza bloques. Una lectura puede satisfacerse en memoria.
