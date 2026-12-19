---
id: bit
titulo: Bit
aliases:
  - binario
  - bits
  - información
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere:
  - numero
recomienda:
  - logica
mecanismos:
  - puerta
problema: ¿Cómo codificar una elección entre dos alternativas?
mecanismo: Un dígito binario distingue dos valores. Puede realizarse mediante estados físicos distinguibles.
prueba: ¿Cuántas palabras distintas producen tres posiciones binarias libres?
contraste: Ocho. Cada posición duplica las combinaciones.
nucleo: false
modulo: 1G
bases_propuestas:
  - dos-estados-distinguibles
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Bit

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
> Dígito binario que puede valer cero o uno.
>
> **Ejemplo** · Tres bits admiten ocho patrones. Enuméralos. ¿Cuál es el mayor entero sin signo que representan?
>
> **Conecta** · [[byte|Byte]] · [[hexadecimal|Hexadecimal]] · [[endianness|Endianness]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Bit en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
