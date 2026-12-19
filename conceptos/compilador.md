---
id: compilador
titulo: Compilador
aliases:
  - compiladores
  - compilación
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere:
  - algoritmo
recomienda:
  - arbol
mecanismos:
  - cpu
  - arbol
problema: ¿Cómo pasar de expresiones a operaciones ejecutables?
mecanismo: "Un compilador analiza la estructura, comprueba reglas y genera otra representación. Un destino posible es código de máquina."
prueba: ¿Qué debe agruparse antes en 2+3×4?
contraste: El producto. Un árbol que agrupe primero la suma produciría 20 en lugar de 14.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Compilador

Traduce código de un lenguaje a otro conservando el comportamiento definido del programa.

**Ejemplo** · Con GCC, `cc -S cuenta.c` produce ensamblador. Compara dos niveles de optimización. ¿Cambia también el resultado observable?

**Conecta** · [[enlazador|Enlazador]] · [[interprete-de-ordenes|Intérprete de órdenes]] · [[bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Compilador en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[[Seminarios por área]]
