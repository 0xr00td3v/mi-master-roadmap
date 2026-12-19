---
id: "cortocircuito"
titulo: "Cortocircuito"
alias: ["short circuit"]
unidad: "cs-sdf-fundamentals"
requiere: []
relaciones: {}
nucleo: false
principal: "https://beej.us/guide/bgc/html/split/"
prueba: "Explica Cortocircuito con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-cortocircuito"
---
# Cortocircuito

Regla que omite evaluar el segundo [[Def · Operando|operando]] lógico cuando el primero determina el resultado.

**Ejemplo** · En C, si i vale n, la expresión `i < n && s[i]` evita leer s[n]. ¿Qué riesgo introduces al invertir los operandos?

**Conecta** · [[Def · Puntero|Puntero]] · [[Def · Array|Array]] · [[Def · Cadena de C|Cadena de C]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Cortocircuito en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[Buscar Cortocircuito en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Cortocircuito) · [[Seminarios por área]]
