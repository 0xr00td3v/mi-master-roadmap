---
id: "endianness"
titulo: "Endianness"
alias: ["orden de bytes"]
unidad: "cs-ar-representation"
requiere: []
relaciones: {}
nucleo: false
principal: "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf"
prueba: "Explica Endianness con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-endianness"
---
# Endianness

Convención que asigna los [[Def · Byte|bytes]] de un valor a direcciones crecientes.

**Ejemplo** · Para 0x0102 en dos octetos, little endian empieza por 02 y big endian por 01. ¿Por qué 0xABAB sería una mala prueba?

**Conecta** · [[Def · Bit|Bit]] · [[Def · Byte|Byte]] · [[Def · Hexadecimal|Hexadecimal]]

**Practica** · [[03 · Bytes y representación]] · [[Glosario]]

**Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)

## Comprueba el contexto

**Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Endianness en el esquema del reto.

> valor → grupos de bits → bytes en memoria

**Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.

**Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.

[Buscar Endianness en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Endianness) · [[Seminarios por área]]
