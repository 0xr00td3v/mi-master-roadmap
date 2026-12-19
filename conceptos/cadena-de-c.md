---
id: "cadena-de-c"
titulo: "Cadena de C"
alias: ["string"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://beej.us/guide/bgc/html/split/"
prueba: "Explica Cadena de C con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-cadena-de-c"
---
# Cadena de C

Secuencia de caracteres que termina en el primer [[Def · Byte|byte]] de valor cero, incluido ese terminador.

**Ejemplo** · El literal "sol" ocupa cuatro bytes en ASCII. ¿En qué se distingue el carácter '0' del terminador?

**Conecta** · [[Def · Puntero|Puntero]] · [[Def · Array|Array]] · [[Def · Cortocircuito|Cortocircuito]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Cadena de C en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[Buscar Cadena de C en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Cadena%20de%20C) · [[Seminarios por área]]
