---
id: archivo-objeto
titulo: Archivo objeto
aliases:
  - object file
  - archivos objeto
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere: []
lecturas:
  - "https://man7.org/linux/man-pages/man5/elf.5.html"
prueba: Explica Archivo objeto con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Archivo objeto

Archivo con código o datos traducidos y metadatos que permiten enlazarlos.

**Ejemplo** · Un objeto reubicable puede tener una llamada cuyo destino final todavía se desconoce. ¿Cómo la identificarías con nm?

**Conecta** · [[simbolo|Símbolo]] · [[elf|ELF]]

**Practica** · [[05 · Objetos y ELF]] · [[Glosario]]

**Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)

## Comprueba el contexto

**Antes** · Compilación separada. Dibuja el lugar que ocupa Archivo objeto en el esquema del reto.

> referencia → resolución → dirección

**Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.

**Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.

[[Seminarios por área]]
