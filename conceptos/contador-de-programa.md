---
id: "contador-de-programa"
titulo: "Contador de programa"
alias: ["PC", "program counter"]
unidad: "cs-ar-assembly"
requiere: []
relaciones: {}
nucleo: false
principal: "https://cs61c.org/"
prueba: "Explica Contador de programa con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-contador-de-programa"
---
# Contador de programa

[[Def · Registro|Registro]] que identifica la posición de ejecución según la arquitectura.

**Ejemplo** · En un emulador de instrucciones de una celda, avanzar desde 7 lleva a 8. ¿Qué debe ocurrir si se ejecuta un salto a 2?

**Conecta** · [[Def · Acumulador|Acumulador]] · [[Def · Operando|Operando]] · [[Def · Módulo|Módulo]]

**Practica** · [[06 · Procesador de juguete]] · [[Glosario]]

**Para ampliar** · [Berkeley · instrucciones y registros](https://cs61c.org/)

## Comprueba el contexto

**Antes** · Suma binaria y estado. Dibuja el lugar que ocupa Contador de programa en el esquema del reto.

> leer → decodificar → ejecutar → actualizar

**Caso límite del reto** · No toda instrucción modifica el acumulador. Una parada puede conservarlo.

**Pista histórica** · El informe sobre EDVAC de 1945 permite estudiar la idea de programa almacenado.

[Buscar Contador de programa en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Contador%20de%20programa) · [[Seminarios por área]]
