---
id: comportamiento-indefinido
titulo: Comportamiento indefinido
aliases:
  - undefined behavior
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere:
  - c
  - tipo
prueba: Explica Comportamiento indefinido con un ejemplo propio y un caso límite.
nucleo: false
modulo: 1A
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Comportamiento indefinido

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
> Situación para la que el estándar de C no impone requisitos sobre el comportamiento del programa.
>
> **Ejemplo** · Leer fuera de un [[array|array]] podría parecer funcionar. ¿Por qué repetir la prueba mil veces no demuestra que el acceso sea válido?
>
> **Conecta** · [[hilo|Hilo]] · [[carrera-de-datos|Carrera de datos]] · [[mutex|Mutex]]
>
> **Practica** · [[10 · Concurrencia y tareas]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Intercalación de operaciones. Dibuja el lugar que ocupa Comportamiento indefinido en el esquema del reto.
>
> > tomar bloqueo → modificar estado → liberar
>
> **Caso límite del reto** · Si dos trabajadores protegen el mismo contador con bloqueos distintos, sus secciones todavía pueden solaparse.
>
> **Pista histórica** · Dijkstra publicó en 1965 una solución al problema del control de programación concurrente.
>
> [[Seminarios por área]]
