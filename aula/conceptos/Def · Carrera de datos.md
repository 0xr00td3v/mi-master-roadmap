---
aliases:
- data race
- carrera
---

# Carrera de datos

En C, dos acciones concurrentes en conflicto sobre la misma ubicación, al menos una no atómica, sin el orden de sincronización requerido.

**Ejemplo** · Una lectura y una escritura ordinarias ya pueden entrar en conflicto. ¿Por qué proteger solo la escritura puede ser insuficiente?

**Conecta** · [[Def · Hilo|Hilo]] · [[Def · Mutex|Mutex]] · [[Def · Comportamiento indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
