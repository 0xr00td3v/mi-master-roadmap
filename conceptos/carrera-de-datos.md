---
id: carrera-de-datos
titulo: Carrera de datos
aliases:
  - data race
  - carrera
area: sistemas-operativos
temario:
  - cs-os-concurrency
requiere: []
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf"
prueba: Explica Carrera de datos con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Carrera de datos

En C, dos acciones concurrentes en conflicto sobre la misma ubicación, al menos una no atómica, sin el orden de sincronización requerido.

**Ejemplo** · Una lectura y una escritura ordinarias ya pueden entrar en conflicto. ¿Por qué proteger solo la escritura puede ser insuficiente?

**Conecta** · [[hilo|Hilo]] · [[mutex|Mutex]] · [[comportamiento-indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Carrera de datos en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[[Seminarios por área]]
