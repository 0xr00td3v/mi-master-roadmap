---
id: "pagina"
titulo: "Página de SQLite"
alias: ["página de base de datos", "páginas de SQLite"]
unidad: "cs-dm-internals"
requiere: ["byte"]
relaciones: {}
nucleo: false
principal: "cs-dm-internals"
prueba: "¿La página 1 comienza directamente con un árbol?"
contraste: "Los primeros 100 bytes son la cabecera del archivo SQLite."
problema: "¿Cómo agrupar varias claves para leerlas juntas?"
mecanismo: "SQLite divide un archivo de base de datos en páginas de tamaño fijo. Algunos tipos contienen celdas de árboles y otros guardan datos adicionales."
origen: "archivo"
revision: "heredado"
pagina: "idea-pagina"
---
# Página de SQLite

SQLite divide un archivo de base de datos en páginas de tamaño fijo. Algunos tipos contienen celdas de árboles y otros guardan datos adicionales.
