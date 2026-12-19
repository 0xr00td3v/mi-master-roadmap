---
id: def-pagina
titulo: Página
aliases:
  - páginas
  - page
area: sistemas-operativos
temario:
  - cs-os-memory
requiere: []
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf"
prueba: Explica Página con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Página

Bloque de tamaño fijo del espacio virtual para una traducción dada.

**Ejemplo** · Con páginas de 16 [[byte|bytes]], la página 2 cubre del 32 al 47. ¿A qué página pertenece 48?

**Conecta** · [[direccion-virtual|Dirección virtual]] · [[marco-fisico|Marco físico]] · [[desplazamiento|Desplazamiento]] · [[fallo-de-pagina|Fallo de página]]

**Practica** · [[09 · Páginas y traducción]] · [[Glosario]]

**Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)

## Comprueba el contexto

**Antes** · División entera y resto. Dibuja el lugar que ocupa Página en el esquema del reto.

> dirección → página y desplazamiento → marco

**Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.

**Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.

[[Seminarios por área]]
