---
id: "byte"
titulo: "Byte"
alias: ["bytes", "octeto"]
unidad: "cs-ar-representation"
requiere: ["bit"]
relaciones: {}
nucleo: false
principal: "cs-ar-representation"
prueba: "¿Cuántos patrones caben en un octeto?"
contraste: "256. Interpretarlos como números o texto requiere una convención."
problema: "¿Qué unidad mínima direcciona un sistema?"
mecanismo: "En C un byte mide un char. En la mayoría de máquinas actuales equivale a ocho bits. Verifica CHAR_BIT."
origen: "archivo"
revision: "heredado"
pagina: "idea-byte"
---
# Byte

Unidad mínima direccionable en C. Ocupa lo mismo que un char y contiene CHAR_BIT [[Def · Bit|bits]].

**Ejemplo** · Si CHAR_BIT vale 8, un byte tiene 256 patrones. ¿Por qué el entero 256 ya necesita más espacio?

**Conecta** · [[Def · Bit|Bit]] · [[Def · Hexadecimal|Hexadecimal]] · [[Def · Endianness|Endianness]]

**Practica** · [[03 · Bytes y representación]] · [[Glosario]]

**Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)

## Comprueba el contexto

**Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Byte en el esquema del reto.

> valor → grupos de bits → bytes en memoria

**Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.

**Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.

[Buscar Byte en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Byte) · [[Seminarios por área]]
