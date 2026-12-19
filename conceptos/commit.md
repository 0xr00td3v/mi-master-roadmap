---
id: commit
titulo: Commit
aliases:
  - revisión Git
area: fundamentos-de-programacion
temario:
  - cs-sdf-practices
requiere: []
lecturas:
  - "https://docs.kernel.org/process/submitting-patches.html"
prueba: Explica Commit con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Commit

Objeto de Git que registra una instantánea del árbol, sus padres cuando existen y metadatos del cambio.

**Ejemplo** · Dos commits pueden apuntar al mismo árbol y tener mensajes distintos. ¿Coincidirán sus identificadores?

**Conecta** · [[parche|Parche]] · [[subsistema|Subsistema]]

**Practica** · [[12 · Primera contribución a Linux]] · [[Glosario]]

**Para ampliar** · [Linux · preparar cambios](https://docs.kernel.org/process/submitting-patches.html)

## Comprueba el contexto

**Antes** · Diferencia entre dos versiones. Dibuja el lugar que ocupa Commit en el esquema del reto.

> caso reproducible → cambio → revisión → prueba

**Caso límite del reto** · Una compilación satisfactoria no demuestra que el comportamiento reportado se haya corregido.

**Pista histórica** · En 2005 comenzó el desarrollo de Git para atender las necesidades del proyecto Linux.

[[Seminarios por área]]
