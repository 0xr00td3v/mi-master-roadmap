---
id: simbolo
titulo: Símbolo
aliases:
  - símbolos
  - symbol
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere: []
lecturas:
  - "https://man7.org/linux/man-pages/man5/elf.5.html"
prueba: Explica Símbolo con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Símbolo

Nombre que una herramienta asocia con una entidad del programa, por ejemplo una función.

**Ejemplo** · En la salida habitual de nm, U indica una referencia sin definir en ese archivo. ¿En qué otro objeto buscarías la definición?

**Conecta** · [[archivo-objeto|Archivo objeto]] · [[elf|ELF]]

**Practica** · [[05 · Objetos y ELF]] · [[Glosario]]

**Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)

## Comprueba el contexto

**Antes** · Compilación separada. Dibuja el lugar que ocupa Símbolo en el esquema del reto.

> referencia → resolución → dirección

**Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.

**Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.

[[Seminarios por área]]
