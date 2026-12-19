---
id: pagina
titulo: Página de SQLite
aliases:
  - página de base de datos
  - páginas de SQLite
area: gestion-de-datos
temario:
  - cs-dm-internals
requiere:
  - byte
recomienda:
  - archivo
mecanismos:
  - archivo
  - cache
problema: ¿Cómo agrupar varias claves para leerlas juntas?
mecanismo: SQLite divide un archivo de base de datos en páginas de tamaño fijo. Algunos tipos contienen celdas de árboles y otros guardan datos adicionales.
prueba: ¿La página 1 comienza directamente con un árbol?
contraste: Los primeros 100 bytes son la cabecera del archivo SQLite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Página de SQLite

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
> SQLite divide un archivo de base de datos en páginas de tamaño fijo. Algunos tipos contienen celdas de árboles y otros guardan datos adicionales.
