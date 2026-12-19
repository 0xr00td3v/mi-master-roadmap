---
id: "priv"
titulo: "Mínimo privilegio"
alias: ["seguridad", "permisos"]
unidad: "cs-ar-security"
requiere: ["contrato"]
relaciones: {}
nucleo: false
principal: "cs-ar-security"
prueba: "¿Un visor de informes necesita modificar originales?"
contraste: "Si solo consulta, el permiso de escritura excede su tarea."
problema: "¿Cómo limitar el daño accidental?"
mecanismo: "Asigna a cada función solo los recursos, acciones y duración que necesita."
origen: "archivo"
revision: "heredado"
pagina: "idea-priv"
---
# Mínimo privilegio

Cada tarea debe recibir solo los permisos necesarios.

**Ejemplo** · Un visor de informes necesita leer los informes pero no modificarlos.

**Prueba** · Dibuja una matriz de operaciones permitidas y denegadas con roles ficticios.

**Para ampliar** · Saltzer y Schroeder, The Protection of Information in Computer Systems, principios · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=M%C3%ADnimo%20privilegio)

[[11 · Laboratorio xv6]] · [[Seminarios por área]] · [[Glosario]]
