---
id: mutex
titulo: Mutex
area: computacion-paralela-y-distribuida
requiere:
  - paralelo
prueba: Explica Mutex con un ejemplo propio y un caso límite.
nucleo: false
modulo: 1C
bases_propuestas:
  - exclusion-mutua
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Mutex

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [pages.cs.wisc.edu](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf) · pages.cs.wisc.edu

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Mecanismo de sincronización que admite un solo propietario a la vez para proteger una sección crítica.
>
> **Ejemplo** · Si todos usan el mismo mutex al extraer tareas, dos consumidores no retiran simultáneamente la primera. ¿Qué falla si cada [[hilo|hilo]] usa su propio mutex?
>
> **Conecta** · [[hilo|Hilo]] · [[carrera-de-datos|Carrera de datos]] · [[comportamiento-indefinido|Comportamiento indefinido]]
>
> **Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Mutex en el esquema del reto.
>
> > tomar bloqueo → modificar estado → liberar
>
> **Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.
>
> **Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.
>
> [[Seminarios por área]]
