---
id: "alineacion"
titulo: "Alineación"
alias: ["alignment"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf"
prueba: "Explica Alineación con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-alineacion"
---
# Alineación

Restricción sobre las direcciones en las que puede comenzar un objeto de cierto tipo.

**Ejemplo** · Si una dirección debe ser múltiplo de cuatro y el cursor absoluto vale 13, se avanza hasta 16. ¿Cuánto espacio de relleno se consume?

**Conecta** · [[Def · Alias|Alias]] · [[Def · Arena|Arena]] · [[Def · Búfer|Búfer]]

**Practica** · [[04 · Punteros y reserva]] · [[Glosario]]

**Para ampliar** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)

## Comprueba el contexto

**Antes** · Puntero y longitud válida. Dibuja el lugar que ocupa Alineación en el esquema del reto.

> reserva → uso → último acceso → liberación

**Caso límite del reto** · Dos variables puntero distintas pueden referirse al mismo bloque. Liberar a través de una no actualiza la otra.

**Pista histórica** · El manual de C de Kernighan y Ritchie de 1978 ya estudiaba la implementación de asignadores.

[Buscar Alineación en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Alineaci%C3%B3n) · [[Seminarios por área]]
