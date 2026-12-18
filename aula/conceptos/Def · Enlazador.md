---
aliases:
- linker
---

# Enlazador

Une [[Def · Archivo objeto|archivos objeto]] y resuelve referencias entre [[Def · Símbolo|símbolos]] para producir otro objeto, una biblioteca o un ejecutable.

**Ejemplo** · Si main llama a suma pero olvidas enlazar suma.o, compilar main.c puede funcionar. ¿En qué paso aparecerá la referencia pendiente?

**Conecta** · [[Def · Compilador|Compilador]] · [[Def · Intérprete de órdenes|Intérprete de órdenes]] · [[Def · Bucle|Bucle]]

**Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]

**Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)

## Comprueba el contexto

**Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Enlazador en el esquema del reto.

> fuente → objeto → ejecutable → proceso

**Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.

**Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.

[Buscar Enlazador en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Enlazador) · [[Seminarios por área]]
