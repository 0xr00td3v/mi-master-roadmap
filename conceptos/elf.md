---
id: "elf"
titulo: "ELF"
alias: ["Executable and Linkable Format"]
unidad: "cs-fpl-translation"
requiere: []
relaciones: {}
nucleo: false
principal: "https://man7.org/linux/man-pages/man5/elf.5.html"
prueba: "Explica ELF con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-elf"
---
# ELF

Formato que describe [[Def · Archivo objeto|archivos objeto]], ejecutables, bibliotecas compartidas y volcados de memoria en muchos sistemas Unix.

**Ejemplo** · Un .o y un ejecutable pueden empezar por los mismos cuatro [[Def · Byte|bytes]]. ¿Qué indica el campo Type de readelf -h en cada caso?

**Conecta** · [[Def · Archivo objeto|Archivo objeto]] · [[Def · Símbolo|Símbolo]]

**Practica** · [[05 · Objetos y ELF]] · [[Glosario]]

**Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)

## Comprueba el contexto

**Antes** · Compilación separada. Dibuja el lugar que ocupa ELF en el esquema del reto.

> referencia → resolución → dirección

**Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.

**Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.

[Buscar ELF en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=ELF) · [[Seminarios por área]]
