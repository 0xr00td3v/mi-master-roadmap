---
id: "acarreo"
titulo: "Acarreo"
alias: ["carry"]
unidad: "cs-ar-logic"
requiere: []
relaciones: {}
nucleo: false
principal: "https://www.nand2tetris.org/project02"
prueba: "Explica Acarreo con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-acarreo"
---
# Acarreo

Parte del resultado de una suma que se transmite a la posición de mayor peso siguiente.

**Ejemplo** · En 0111 + 0001 el acarreo se propaga hasta producir 1000. ¿Sale un acarreo del cuarto [[Def · Bit|bit]]?

**Conecta** · [[Def · Sumador completo|Sumador completo]] · [[Def · Registro|Registro]] · [[Def · HDL|HDL]]

**Practica** · [[07 · Lógica digital]] · [[Glosario]]

**Para ampliar** · [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02)

## Comprueba el contexto

**Antes** · Tabla de verdad. Dibuja el lugar que ocupa Acarreo en el esquema del reto.

> entradas → lógica combinacional → registro

**Caso límite del reto** · Un sumador sin almacenamiento no recuerda la suma del ciclo anterior.

**Pista histórica** · Shannon relacionó álgebra booleana y circuitos de relés en su artículo de 1938.

[Buscar Acarreo en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Acarreo) · [[Seminarios por área]]
