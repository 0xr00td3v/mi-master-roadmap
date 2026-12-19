---
id: interprete-de-ordenes
titulo: Intérprete de órdenes
aliases:
  - shell
area: sistemas-operativos
temario:
  - cs-os-process
requiere: []
lecturas:
  - "https://missing.csail.mit.edu/2020/course-shell/"
prueba: Explica Intérprete de órdenes con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Intérprete de órdenes

Programa que interpreta tus órdenes y organiza la ejecución de otros programas.

**Ejemplo** · En `cc a.c && ./a.out`, la shell decide si ejecuta la segunda orden según el estado de la primera. ¿Qué pasaría con dos órdenes independientes?

**Conecta** · [[compilador|Compilador]] · [[enlazador|Enlazador]] · [[bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Intérprete de órdenes en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[[Seminarios por área]]
