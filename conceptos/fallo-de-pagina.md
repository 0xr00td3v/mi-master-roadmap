---
id: "fallo-de-pagina"
titulo: "Fallo de página"
alias: ["page fault"]
unidad: "cs-os-memory"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: "Explica Fallo de página con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-fallo-de-pagina"
---
# Fallo de página

Excepción que surge cuando un acceso requiere intervención del sistema por una traducción ausente o por permisos.

**Ejemplo** · Una [[Def · Página|página]] válida aún sin asignar puede resolverse entregando memoria nueva. ¿Qué debería pasar al intentar escribir sobre una región de solo lectura?

**Conecta** · [[Def · Dirección virtual|Dirección virtual]] · [[Def · Página|Página]] · [[Def · Marco físico|Marco físico]] · [[Def · Desplazamiento|Desplazamiento]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Fallo de página en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[Buscar Fallo de página en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Fallo%20de%20p%C3%A1gina) · [[Seminarios por área]]
