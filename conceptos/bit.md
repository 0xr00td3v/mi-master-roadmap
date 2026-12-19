---
id: "bit"
titulo: "Bit"
alias: ["binario", "bits", "información"]
unidad: "cs-ar-representation"
requiere: ["numero"]
relaciones: {}
nucleo: false
principal: "cs-ar-representation"
prueba: "¿Cuántas palabras distintas producen tres posiciones binarias libres?"
contraste: "Ocho. Cada posición duplica las combinaciones."
problema: "¿Cómo codificar una elección entre dos alternativas?"
mecanismo: "Un dígito binario distingue dos valores. Puede realizarse mediante estados físicos distinguibles."
origen: "archivo"
revision: "heredado"
pagina: "idea-bit"
---
# Bit

Dígito binario que puede valer cero o uno.

**Ejemplo** · Tres bits admiten ocho patrones. Enuméralos. ¿Cuál es el mayor entero sin signo que representan?

**Conecta** · [[Def · Byte|Byte]] · [[Def · Hexadecimal|Hexadecimal]] · [[Def · Endianness|Endianness]]

**Practica** · [[03 · Bytes y representación]] · [[Glosario]]

**Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)

## Comprueba el contexto

**Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Bit en el esquema del reto.

> valor → grupos de bits → bytes en memoria

**Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.

**Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.

[Buscar Bit en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Bit) · [[Seminarios por área]]
