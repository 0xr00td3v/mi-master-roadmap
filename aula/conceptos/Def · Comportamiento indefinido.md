---
aliases:
- undefined behavior
---

# Comportamiento indefinido

Situación para la que el estándar de C no impone requisitos sobre el comportamiento del programa.

**Ejemplo** · Leer fuera de un [[Def · Array|array]] podría parecer funcionar. ¿Por qué repetir la prueba mil veces no demuestra que el acceso sea válido?

**Conecta** · [[Def · Hilo|Hilo]] · [[Def · Carrera de datos|Carrera de datos]] · [[Def · Mutex|Mutex]]

**Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]

**Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)

## Comprueba el contexto

**Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Comportamiento indefinido en el esquema del reto.

> tomar bloqueo → modificar estado → liberar

**Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.

**Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.

[Buscar Comportamiento indefinido en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Comportamiento%20indefinido) · [[Seminarios por área]]
