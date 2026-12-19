---
id: "bufer"
titulo: "Búfer"
alias: ["buffer"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf"
prueba: "Explica Búfer con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-bufer"
---
# Búfer

Región de memoria usada para guardar datos temporalmente.

**Ejemplo** · Un búfer de 32 [[Def · Byte|bytes]] puede contener solo 5 bytes útiles. ¿Qué cantidad pasarías al escribirlos en un archivo binario?

**Conecta** · [[Def · Alias|Alias]] · [[Def · Arena|Arena]] · [[Def · Alineación|Alineación]]

**Practica** · [[04 · Punteros y reserva]] · [[Glosario]]

**Para ampliar** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)

## Comprueba el contexto

**Antes** · Puntero y longitud válida. Dibuja el lugar que ocupa Búfer en el esquema del reto.

> reserva → uso → último acceso → liberación

**Caso límite del reto** · Dos variables puntero distintas pueden referirse al mismo bloque. Liberar a través de una no actualiza la otra.

**Pista histórica** · El manual de C de Kernighan y Ritchie de 1978 ya estudiaba la implementación de asignadores.

[Buscar Búfer en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=B%C3%BAfer) · [[Seminarios por área]]
