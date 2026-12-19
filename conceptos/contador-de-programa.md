---
id: contador-de-programa
titulo: Contador de programa
aliases:
  - PC
  - program counter
area: arquitectura-de-computadores
temario:
  - cs-ar-assembly
requiere: []
lecturas:
  - "https://cs61c.org/"
prueba: Explica Contador de programa con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Contador de programa

[[registro|Registro]] que identifica la posición de ejecución según la arquitectura.

**Ejemplo** · En un emulador de instrucciones de una celda, avanzar desde 7 lleva a 8. ¿Qué debe ocurrir si se ejecuta un salto a 2?

**Conecta** · [[acumulador|Acumulador]] · [[operando|Operando]] · [[modulo|Módulo]]

**Practica** · [[06 · Procesador de juguete]] · [[Glosario]]

**Para ampliar** · [Berkeley · instrucciones y registros](https://cs61c.org/)

## Comprueba el contexto

**Antes** · Suma binaria y estado. Dibuja el lugar que ocupa Contador de programa en el esquema del reto.

> leer → decodificar → ejecutar → actualizar

**Caso límite del reto** · No toda instrucción modifica el acumulador. Una parada puede conservarlo.

**Pista histórica** · El informe sobre EDVAC de 1945 permite estudiar la idea de programa almacenado.

[[Seminarios por área]]
