---
id: "carrera-de-datos"
titulo: "Carrera de datos"
alias: ["data race", "carrera"]
unidad: "cs-os-concurrency"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf"
prueba: "Explica Carrera de datos con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-carrera-de-datos"
---
# Carrera de datos

En C, dos acciones concurrentes en conflicto sobre la misma ubicación, al menos una no atómica, sin el orden de sincronización requerido.

**Ejemplo** · Una lectura y una escritura ordinarias ya pueden entrar en conflicto. ¿Por qué proteger solo la escritura puede ser insuficiente?

**Conecta** · [[Def · Hilo|Hilo]] · [[Def · Mutex|Mutex]] · [[Def · Comportamiento indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Carrera de datos en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[Buscar Carrera de datos en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Carrera%20de%20datos) · [[Seminarios por área]]
