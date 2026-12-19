---
id: acumulador
titulo: Acumulador
aliases:
  - accumulator
area: arquitectura-de-computadores
temario:
  - cs-ar-assembly
requiere: []
lecturas:
  - "https://cs61c.org/"
prueba: Explica Acumulador con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Acumulador

[[registro|Registro]] que conserva el resultado parcial de una operación para usarlo en la siguiente.

**Ejemplo** · CARGA 5 y SUMA 3 dejan 8. ¿Qué sucede si inviertes las instrucciones?

**Conecta** · [[contador-de-programa|Contador de programa]] · [[operando|Operando]] · [[modulo|Módulo]]

**Practica** · [[06 · Procesador de juguete]] · [[Glosario]]

**Para ampliar** · [Berkeley · instrucciones y registros](https://cs61c.org/)

## Comprueba el contexto

**Antes** · Suma binaria y estado. Dibuja el lugar que ocupa Acumulador en el esquema del reto.

> leer → decodificar → ejecutar → actualizar

**Caso límite del reto** · No toda instrucción modifica el acumulador. Una parada puede conservarlo.

**Pista histórica** · El informe sobre EDVAC de 1945 permite estudiar la idea de programa almacenado.

[[Seminarios por área]]
