---
id: "desplazamiento"
titulo: "Desplazamiento"
alias: ["offset"]
unidad: "cs-ar-assembly"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: "Explica Desplazamiento con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-desplazamiento"
---
# Desplazamiento

Distancia en unidades de dirección desde el comienzo de una región.

**Ejemplo** · Con bloques de 16 [[Def · Byte|bytes]], 35 = 2 × 16 + 3. ¿Por qué se conserva el 3 al traducir?

**Conecta** · [[Def · Dirección virtual|Dirección virtual]] · [[Def · Página|Página]] · [[Def · Marco físico|Marco físico]] · [[Def · Fallo de página|Fallo de página]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Desplazamiento en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[Buscar Desplazamiento en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Desplazamiento) · [[Seminarios por área]]
