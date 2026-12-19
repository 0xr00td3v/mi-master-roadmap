---
id: elf
titulo: ELF
aliases:
  - Executable and Linkable Format
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere: []
prueba: Explica ELF con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# ELF

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [man7.org](https://man7.org/linux/man-pages/man5/elf.5.html) · man7.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Formato que describe [[archivo-objeto|archivos objeto]], ejecutables, bibliotecas compartidas y volcados de memoria en muchos sistemas Unix.
>
> **Ejemplo** · Un .o y un ejecutable pueden empezar por los mismos cuatro [[byte|bytes]]. ¿Qué indica el campo Type de readelf -h en cada caso?
>
> **Conecta** · [[archivo-objeto|Archivo objeto]] · [[simbolo|Símbolo]]
>
> **Practica** · [[05 · Objetos y ELF]] · [[Glosario]]
>
> **Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)
>
> ## Comprueba el contexto
>
> **Antes** · Compilación separada. Dibuja el lugar que ocupa ELF en el esquema del reto.
>
> > referencia → resolución → dirección
>
> **Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.
>
> **Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.
>
> [[Seminarios por área]]
