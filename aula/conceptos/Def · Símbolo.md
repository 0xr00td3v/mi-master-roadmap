---
aliases:
- símbolos
- symbol
---

# Símbolo

Nombre que una herramienta asocia con una entidad del programa, por ejemplo una función.

**Ejemplo** · En la salida habitual de nm, U indica una referencia sin definir en ese archivo. ¿En qué otro objeto buscarías la definición?

**Conecta** · [[Def · Archivo objeto|Archivo objeto]] · [[Def · ELF|ELF]]

**Practica** · [[05 · Objetos y ELF]] · [[Glosario]]

**Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)

## Comprueba el contexto

**Antes** · Compilación separada. Dibuja el lugar que ocupa Símbolo en el esquema del reto.

> referencia → resolución → dirección

**Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.

**Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.

[Buscar Símbolo en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=S%C3%ADmbolo) · [[Seminarios por área]]
