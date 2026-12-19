---
id: enlazador
titulo: Enlazador
aliases:
  - linker
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere: []
lecturas:
  - "https://missing.csail.mit.edu/2020/course-shell/"
prueba: Explica Enlazador con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Enlazador

Une [[archivo-objeto|archivos objeto]] y resuelve referencias entre [[simbolo|símbolos]] para producir otro objeto, una biblioteca o un ejecutable.

**Ejemplo** · Si main llama a suma pero olvidas enlazar suma.o, compilar main.c puede funcionar. ¿En qué paso aparecerá la referencia pendiente?

**Conecta** · [[compilador|Compilador]] · [[interprete-de-ordenes|Intérprete de órdenes]] · [[bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Enlazador en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[[Seminarios por área]]
