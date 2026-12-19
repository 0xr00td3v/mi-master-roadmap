---
id: "arena"
titulo: "Arena"
alias: ["asignador de arena"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf"
prueba: "Explica Arena con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-arena"
---
# Arena

Bloque del que se entregan regiones sucesivas que se recuperan juntas.

**Ejemplo** · Dos pedidos de 3 y 5 [[Def · Byte|bytes]] dejan el cursor en 8 si no hay relleno. ¿Qué referencias hay que abandonar antes de reiniciar?

**Conecta** · [[Def · Alias|Alias]] · [[Def · Alineación|Alineación]] · [[Def · Búfer|Búfer]]

**Practica** · [[04 · Punteros y reserva]] · [[Glosario]]

**Para ampliar** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)

## Comprueba el contexto

**Antes** · Puntero y longitud válida. Dibuja el lugar que ocupa Arena en el esquema del reto.

> reserva → uso → último acceso → liberación

**Caso límite del reto** · Dos variables puntero distintas pueden referirse al mismo bloque. Liberar a través de una no actualiza la otra.

**Pista histórica** · El manual de C de Kernighan y Ritchie de 1978 ya estudiaba la implementación de asignadores.

[Buscar Arena en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Arena) · [[Seminarios por área]]
