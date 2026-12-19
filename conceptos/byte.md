---
id: byte
titulo: Byte
aliases:
  - bytes
  - octeto
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere:
  - bit
mecanismos:
  - bit
problema: ¿Qué unidad mínima direcciona un sistema?
mecanismo: En C un byte mide un char. En la mayoría de máquinas actuales equivale a ocho bits. Verifica CHAR_BIT.
prueba: ¿Cuántos patrones caben en un octeto?
contraste: 256. Interpretarlos como números o texto requiere una convención.
nucleo: false
modulo: 1G
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Byte

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · open-std.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Unidad mínima direccionable en C. Ocupa lo mismo que un char y contiene CHAR_BIT [[bit|bits]].
>
> **Ejemplo** · Si CHAR_BIT vale 8, un byte tiene 256 patrones. ¿Por qué el entero 256 ya necesita más espacio?
>
> **Conecta** · [[bit|Bit]] · [[hexadecimal|Hexadecimal]] · [[endianness|Endianness]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Byte en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
