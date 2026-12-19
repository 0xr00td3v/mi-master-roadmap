---
id: "sql"
titulo: "SQL"
alias: ["SQLite", "bases de datos", "base de datos", "consulta SQL"]
unidad: "cs-dm-core"
requiere: ["relacion", "logica"]
relaciones: {}
nucleo: false
principal: "cs-dm-core"
prueba: "¿Añadir un índice cambia el conjunto de identificadores en un filtro determinista sobre los mismos datos?"
contraste: "Los identificadores deben coincidir. Sin ORDER BY puede cambiar el orden observado."
problema: "¿Cómo pedir datos sin fijar un procedimiento de búsqueda?"
mecanismo: "Una consulta declara columnas, fuentes y condiciones. En SQLite se traduce a un programa de máquina virtual que ejecuta el plan escogido."
origen: "archivo"
revision: "heredado"
pagina: "idea-sql"
---
# SQL

Una consulta declara columnas, fuentes y condiciones. En SQLite se traduce a un programa de máquina virtual que ejecuta el plan escogido.
