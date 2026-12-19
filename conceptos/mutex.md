---
id: "mutex"
titulo: "Mutex"
alias: ["exclusión mutua"]
unidad: "cs-fpl-parallel"
requiere: ["paralelo"]
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf"
prueba: "Explica Mutex con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-mutex"
---
# Mutex

Mecanismo de sincronización que admite un solo propietario a la vez para proteger una sección crítica.

**Ejemplo** · Si todos usan el mismo mutex al extraer tareas, dos consumidores no retiran simultáneamente la primera. ¿Qué falla si cada [[Def · Hilo|hilo]] usa su propio mutex?

**Conecta** · [[Def · Hilo|Hilo]] · [[Def · Carrera de datos|Carrera de datos]] · [[Def · Comportamiento indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Mutex en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[Buscar Mutex en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Mutex) · [[Seminarios por área]]
