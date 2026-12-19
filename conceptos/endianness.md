---
id: endianness
titulo: Endianness
aliases:
  - orden de bytes
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere: []
prueba: Explica Endianness con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Endianness

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [open-std.org](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · open-std.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Convención que asigna los [[byte|bytes]] de un valor a direcciones crecientes.
>
> **Ejemplo** · Para 0x0102 en dos octetos, little endian empieza por 02 y big endian por 01. ¿Por qué 0xABAB sería una mala prueba?
>
> **Conecta** · [[bit|Bit]] · [[byte|Byte]] · [[hexadecimal|Hexadecimal]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Endianness en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
