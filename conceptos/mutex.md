---
id: mutex
titulo: Mutex
area: paradigmas-y-lenguajes
temario:
  - cs-fpl-parallel
requiere:
  - paralelo
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf"
prueba: Explica Mutex con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Mutex

Mecanismo de sincronización que admite un solo propietario a la vez para proteger una sección crítica.

**Ejemplo** · Si todos usan el mismo mutex al extraer tareas, dos consumidores no retiran simultáneamente la primera. ¿Qué falla si cada [[hilo|hilo]] usa su propio mutex?

**Conecta** · [[hilo|Hilo]] · [[carrera-de-datos|Carrera de datos]] · [[comportamiento-indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Mutex en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[[Seminarios por área]]
