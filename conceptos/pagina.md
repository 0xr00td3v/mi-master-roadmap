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
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Página de SQLite

SQLite divide un archivo de base de datos en páginas de tamaño fijo. Algunos tipos contienen celdas de árboles y otros guardan datos adicionales.
