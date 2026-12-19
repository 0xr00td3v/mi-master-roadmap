---
id: "marco-fisico"
titulo: "Marco físico"
alias: ["marco", "page frame"]
unidad: "cs-os-memory"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: "Explica Marco físico con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-marco-fisico"
---
# Marco físico

Bloque de memoria física que puede alojar una [[Def · Página|página]] del tamaño correspondiente.

**Ejemplo** · Si los marcos tienen 16 [[Def · Byte|bytes]], el marco 5 empieza en 80. ¿Dónde termina?

**Conecta** · [[Def · Dirección virtual|Dirección virtual]] · [[Def · Página|Página]] · [[Def · Desplazamiento|Desplazamiento]] · [[Def · Fallo de página|Fallo de página]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Marco físico en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[Buscar Marco físico en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Marco%20f%C3%ADsico) · [[Seminarios por área]]
