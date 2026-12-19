---
id: hilo
titulo: Hilo
aliases:
  - hilos
  - thread
area: sistemas-operativos
requiere:
  - paralelo
prueba: Explica Hilo con un ejemplo propio y un caso límite.
nucleo: false
modulo: 1C
bases_propuestas:
  - proceso
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Hilo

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
> Secuencia de ejecución con pila y estado de [[registro|registros]] propios que comparte recursos del [[proceso|proceso]].
>
> **Ejemplo** · Dos hilos pueden trabajar sobre la misma cola. ¿Qué datos de la cola modifican ambos?
>
> **Conecta** · [[carrera-de-datos|Carrera de datos]] · [[mutex|Mutex]] · [[comportamiento-indefinido|Comportamiento indefinido]]
>
> **Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Hilo en el esquema del reto.
>
> > tomar bloqueo → modificar estado → liberar
>
> **Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.
>
> **Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.
>
> [[Seminarios por área]]
