---
id: "interprete-de-ordenes"
titulo: "Intérprete de órdenes"
alias: ["shell"]
unidad: "cs-os-process"
requiere: []
relaciones: {}
nucleo: false
principal: "https://missing.csail.mit.edu/2020/course-shell/"
prueba: "Explica Intérprete de órdenes con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-interprete-de-ordenes"
---
# Intérprete de órdenes

Programa que interpreta tus órdenes y organiza la ejecución de otros programas.

**Ejemplo** · En `cc a.c && ./a.out`, la shell decide si ejecuta la segunda orden según el estado de la primera. ¿Qué pasaría con dos órdenes independientes?

**Conecta** · [[Def · Compilador|Compilador]] · [[Def · Enlazador|Enlazador]] · [[Def · Bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Intérprete de órdenes en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[Buscar Intérprete de órdenes en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Int%C3%A9rprete%20de%20%C3%B3rdenes) · [[Seminarios por área]]
