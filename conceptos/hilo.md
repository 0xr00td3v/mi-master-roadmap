---
id: "hilo"
titulo: "Hilo"
alias: ["hilos", "thread"]
unidad: "cs-fpl-parallel"
requiere: ["paralelo"]
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf"
prueba: "Explica Hilo con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-hilo"
---
# Hilo

Secuencia de ejecución con pila y estado de [[Def · Registro|registros]] propios que comparte recursos del [[Def · Proceso|proceso]].

**Ejemplo** · Dos hilos pueden trabajar sobre la misma cola. ¿Qué datos de la cola modifican ambos?

**Conecta** · [[Def · Carrera de datos|Carrera de datos]] · [[Def · Mutex|Mutex]] · [[Def · Comportamiento indefinido|Comportamiento indefinido]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Hilo en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[Buscar Hilo en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Hilo) · [[Seminarios por área]]
