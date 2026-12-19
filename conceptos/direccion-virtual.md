---
id: "direccion-virtual"
titulo: "Dirección virtual"
alias: ["virtual address"]
unidad: "cs-os-memory"
requiere: ["virtual"]
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: "Explica Dirección virtual con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-direccion-virtual"
---
# Dirección virtual

Número que identifica una ubicación en el espacio de direcciones de un [[Def · Proceso|proceso]] antes de traducirla.

**Ejemplo** · Dos procesos pueden usar la dirección 35 y acceder a marcos distintos. ¿Qué información falta para identificar la ubicación física?

**Conecta** · [[Def · Página|Página]] · [[Def · Marco físico|Marco físico]] · [[Def · Desplazamiento|Desplazamiento]] · [[Def · Fallo de página|Fallo de página]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Dirección virtual en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[Buscar Dirección virtual en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Direcci%C3%B3n%20virtual) · [[Seminarios por área]]
