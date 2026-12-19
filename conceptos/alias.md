---
id: "alias"
titulo: "Alias"
alias: ["aliasing"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf"
prueba: "Explica Alias con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-alias"
---
# Alias

Dos expresiones son alias cuando permiten acceder al mismo objeto.

**Ejemplo** · Tras copiar q = p, cambiar el objeto mediante q afecta lo que se lee mediante p. ¿Por qué hacer p = NULL no actualiza q?

**Conecta** · [[Def · Arena|Arena]] · [[Def · Alineación|Alineación]] · [[Def · Búfer|Búfer]]

**Practica** · [[04 · Punteros y reserva]] · [[Glosario]]

**Para ampliar** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)

## Comprueba el contexto

**Antes** · Puntero y longitud válida. Dibuja el lugar que ocupa Alias en el esquema del reto.

> reserva → uso → último acceso → liberación

**Caso límite del reto** · Dos variables puntero distintas pueden referirse al mismo bloque. Liberar a través de una no actualiza la otra.

**Pista histórica** · El manual de C de Kernighan y Ritchie de 1978 ya estudiaba la implementación de asignadores.

[Buscar Alias en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Alias) · [[Seminarios por área]]
