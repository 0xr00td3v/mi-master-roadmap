---
aliases:
- compiler
---

# Compilador

Traduce código de un lenguaje a otro conservando el comportamiento definido del programa.

**Ejemplo** · Con GCC, `cc -S cuenta.c` produce ensamblador. Compara dos niveles de optimización. ¿Cambia también el resultado observable?

**Conecta** · [[Def · Enlazador|Enlazador]] · [[Def · Intérprete de órdenes|Intérprete de órdenes]] · [[Def · Bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Compilador en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[Buscar Compilador en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Compilador) · [[Seminarios por área]]
