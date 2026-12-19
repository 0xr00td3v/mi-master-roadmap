---
id: tabla-hash
titulo: Tabla hash
aliases:
  - tabla de dispersión
  - hash table
area: algoritmos-y-estructuras-de-datos
requiere:
  - array
  - funcion
problema: ¿Cómo encontrar un valor por su clave sin recorrer todo?
mecanismo: Una función hash convierte la clave en un índice del array; las colisiones se resuelven con listas o sondeo.
prueba: "Si dos claves distintas dan el mismo índice, ¿se pierde una de ellas?"
contraste: "No, si la tabla resuelve colisiones; sí se degrada el tiempo si hay demasiadas."
modulo: 1B
bases_propuestas:
  - funcion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Tabla hash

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
> Estructura que guarda pares clave-valor en un [[array|array]] usando una función hash para calcular el índice. Con una buena función y suficiente espacio, buscar, insertar y borrar cuestan tiempo constante en promedio.
