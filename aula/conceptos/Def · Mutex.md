---
aliases:
- exclusión mutua
---

# Mutex

Mecanismo de sincronización que admite un solo propietario a la vez para proteger una sección crítica.

**Ejemplo** · Si todos usan el mismo mutex al extraer tareas, dos consumidores no retiran simultáneamente la primera. ¿Qué falla si cada [[Def · Hilo|hilo]] usa su propio mutex?

**Conecta** · [[Def · Hilo|Hilo]] · [[Def · Carrera de datos|Carrera de datos]] · [[Def · Comportamiento indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
