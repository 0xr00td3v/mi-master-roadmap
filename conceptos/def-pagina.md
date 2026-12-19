---
id: "def-pagina"
titulo: "Página"
alias: ["páginas", "page"]
unidad: "cs-os-memory"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: "Explica Página con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-pagina"
---
# Página

Bloque de tamaño fijo del espacio virtual para una traducción dada.

**Ejemplo** · Con páginas de 16 [[Def · Byte|bytes]], la página 2 cubre del 32 al 47. ¿A qué página pertenece 48?

**Conecta** · [[Def · Dirección virtual|Dirección virtual]] · [[Def · Marco físico|Marco físico]] · [[Def · Desplazamiento|Desplazamiento]] · [[Def · Fallo de página|Fallo de página]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Página en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[Buscar Página en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=P%C3%A1gina) · [[Seminarios por área]]
