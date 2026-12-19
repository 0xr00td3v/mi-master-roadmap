---
id: indice
titulo: Índice
aliases:
  - índices
  - índice de base de datos
  - index
area: gestion-de-datos
temario:
  - cs-dm-internals
requiere:
  - orden
recomienda:
  - btree
mecanismos:
  - btree
problema: ¿Cómo localizar filas sin recorrerlas todas?
mecanismo: Una estructura auxiliar traduce claves en accesos a filas o datos. Seguimos un índice ordenado en SQLite. Mantenerlo cuesta espacio y escrituras.
prueba: ¿Un índice siempre reduce el coste?
contraste: Leer casi todas las filas puede hacer preferible recorrer la tabla.
nucleo: false
modulo: "29"
bases_propuestas:
  - modelo-relacional
  - arbol
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Índice

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

Añade aquí cada fuente que uses, numerada.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Una estructura auxiliar acelera ciertas consultas a cambio de espacio y mantenimiento.
>
> **Ejemplo** · Un índice ordenado por apellido permite buscar un rango de apellidos. No ordena por edad.
>
> **Prueba** · Contrasta EXPLAIN QUERY PLAN con y sin índice en una tabla sintética.
>
> **Para ampliar** · SQLite Query Planner §1.3 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=%C3%8Dndice)
>
> [[05 · Objetos y ELF]] · [[Seminarios por área]] · [[Glosario]]
