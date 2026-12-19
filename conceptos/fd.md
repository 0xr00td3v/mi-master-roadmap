---
id: "fd"
titulo: "Descriptor de archivo"
alias: ["file descriptor", "fd"]
unidad: "cs-fpl-scripting"
requiere: ["estado"]
relaciones: {}
nucleo: false
principal: "cs-fpl-scripting"
prueba: "¿El descriptor 4 de dos procesos identifica siempre lo mismo?"
contraste: "No. Depende de sus tablas, que también pueden apuntar a una misma descripción abierta."
problema: "¿Cómo designa un proceso un recurso abierto?"
mecanismo: "En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso."
origen: "archivo"
revision: "heredado"
pagina: "idea-fd"
---
# Descriptor de archivo

En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.
