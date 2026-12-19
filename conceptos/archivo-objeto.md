---
id: "archivo-objeto"
titulo: "Archivo objeto"
alias: ["object file", "archivos objeto"]
unidad: "cs-fpl-translation"
requiere: []
relaciones: {}
nucleo: false
principal: "https://man7.org/linux/man-pages/man5/elf.5.html"
prueba: "Explica Archivo objeto con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-archivo-objeto"
---
# Archivo objeto

Archivo con código o datos traducidos y metadatos que permiten enlazarlos.

**Ejemplo** · Un objeto reubicable puede tener una llamada cuyo destino final todavía se desconoce. ¿Cómo la identificarías con nm?

**Conecta** · [[Def · Símbolo|Símbolo]] · [[Def · ELF|ELF]]

**Practica** · [[05 · Objetos y ELF]] · [[Glosario]]

**Para ampliar** · [elf(5) · encabezado](https://man7.org/linux/man-pages/man5/elf.5.html)

## Comprueba el contexto

**Antes** · Compilación separada. Dibuja el lugar que ocupa Archivo objeto en el esquema del reto.

> referencia → resolución → dirección

**Caso límite del reto** · Un archivo con firma ELF puede ser un objeto reubicable. Encontrar la firma no demuestra que sea ejecutable.

**Pista histórica** · La ABI de System V documentó ELF para interoperar entre herramientas y arquitecturas.

[Buscar Archivo objeto en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Archivo%20objeto) · [[Seminarios por área]]
