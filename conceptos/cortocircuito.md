---
id: cortocircuito
titulo: Cortocircuito
aliases:
  - short circuit
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere: []
lecturas:
  - "https://beej.us/guide/bgc/html/split/"
prueba: Explica Cortocircuito con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Cortocircuito

Regla que omite evaluar el segundo [[operando|operando]] lógico cuando el primero determina el resultado.

**Ejemplo** · En C, si i vale n, la expresión `i < n && s[i]` evita leer s[n]. ¿Qué riesgo introduces al invertir los operandos?

**Conecta** · [[puntero|Puntero]] · [[array|Array]] · [[cadena-de-c|Cadena de C]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Cortocircuito en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[[Seminarios por área]]
