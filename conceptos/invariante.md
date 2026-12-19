---
id: invariante
titulo: Invariante
aliases:
  - invariante de bucle
area: fundamentos-de-programacion
temario:
  - cs-sdf-algorithms
requiere:
  - prueba
  - algoritmo
mecanismos:
  - prueba
problema: ¿Qué sigue siendo cierto tras cada paso?
mecanismo: Establece la propiedad inicial y comprueba su conservación. Añade una razón separada para terminar.
prueba: ¿Mantener x positivo demuestra que el bucle terminará?
contraste: No. Repetir x=1 lo conserva indefinidamente.
nucleo: false
modulo: 1B
bases_propuestas:
  - bucle
  - logica
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Invariante

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [MIT · búsqueda](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/) · ocw.mit.edu

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Propiedad que se cumple en puntos determinados de todas las iteraciones y permite razonar sobre el resultado.
>
> **Ejemplo** · Al buscar el primer elemento mayor o igual a x, todo índice anterior al límite izquierdo contiene un valor menor que x. ¿Cómo lo preserva cada rama?
>
> **Conecta** · [[intervalo-semiabierto|Intervalo semiabierto]] · [[busqueda-binaria|Búsqueda binaria]]
>
> **Practica** · [[13 · Prueba matemática]] · [[Glosario]]
>
> **Para ampliar** · [MIT · búsqueda](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)
>
> ## Comprueba el contexto
>
> **Antes** · Orden y desigualdades. Dibuja el lugar que ocupa Invariante en el esquema del reto.
>
> > intervalo inicial → descarte → intervalo menor
>
> **Caso límite del reto** · Una secuencia desordenada puede hacer que la búsqueda descarte la respuesta correcta.
>
> **Pista histórica** · La obra de Hoare de 1969 sobre razonamiento axiomático es un antecedente para justificar bucles.
>
> [[Seminarios por área]]
