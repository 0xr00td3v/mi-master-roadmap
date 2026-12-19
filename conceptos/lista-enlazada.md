---
id: lista-enlazada
titulo: Lista enlazada
aliases:
  - linked list
area: algoritmos-y-estructuras-de-datos
requiere:
  - puntero
problema: ¿Cómo guardar una secuencia que crece sin mover los elementos ya guardados?
mecanismo: Cada nodo guarda un valor y la dirección del siguiente; insertar cambia punteros en lugar de copiar.
prueba: ¿Por qué acceder al elemento i cuesta más en una lista enlazada que en un array?
contraste: Hay que recorrer i nodos desde el inicio; el array calcula la dirección directamente.
modulo: 1B
bases_propuestas:
  - tipo
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Lista enlazada

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [opendatastructures.org](https://opendatastructures.org/) · opendatastructures.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Secuencia de nodos en la que cada uno guarda un valor y un [[puntero|puntero]] al siguiente. Insertar o eliminar en una posición conocida no mueve los demás elementos, pero llegar a la posición i exige recorrer la lista.
