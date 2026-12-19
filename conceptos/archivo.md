---
id: "archivo"
titulo: "Archivo"
alias: ["sistema de archivos", "disco"]
unidad: "cs-os-files"
requiere: ["byte"]
relaciones: {}
nucleo: false
principal: "cs-os-files"
prueba: "¿Cada lectura del programa es una lectura del disco?"
contraste: "La caché del sistema puede contener ya los bytes pedidos."
problema: "¿Cómo conservar una secuencia de datos identificable?"
mecanismo: "Un sistema de archivos asocia nombres con objetos y organiza bloques. Una lectura puede satisfacerse en memoria."
origen: "archivo"
revision: "heredado"
pagina: "idea-archivo"
---
# Archivo

Un sistema de archivos asocia nombres con objetos y organiza bloques. Una lectura puede satisfacerse en memoria.
