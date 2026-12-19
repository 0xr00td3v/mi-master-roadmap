---
id: fd
titulo: Descriptor de archivo
aliases:
  - file descriptor
  - fd
area: paradigmas-y-lenguajes
temario:
  - cs-fpl-scripting
requiere:
  - estado
recomienda:
  - so
mecanismos:
  - sys
problema: ¿Cómo designa un proceso un recurso abierto?
mecanismo: En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.
prueba: ¿El descriptor 4 de dos procesos identifica siempre lo mismo?
contraste: "No. Depende de sus tablas, que también pueden apuntar a una misma descripción abierta."
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Descriptor de archivo

En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.
