---
id: sql
titulo: SQL
aliases:
  - SQLite
  - bases de datos
  - base de datos
  - consulta SQL
area: gestion-de-datos
temario:
  - cs-dm-core
requiere:
  - relacion
  - logica
recomienda:
  - conjunto
mecanismos:
  - plan
  - relacion
problema: ¿Cómo pedir datos sin fijar un procedimiento de búsqueda?
mecanismo: "Una consulta declara columnas, fuentes y condiciones. En SQLite se traduce a un programa de máquina virtual que ejecuta el plan escogido."
prueba: ¿Añadir un índice cambia el conjunto de identificadores en un filtro determinista sobre los mismos datos?
contraste: Los identificadores deben coincidir. Sin ORDER BY puede cambiar el orden observado.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# SQL

Una consulta declara columnas, fuentes y condiciones. En SQLite se traduce a un programa de máquina virtual que ejecuta el plan escogido.
