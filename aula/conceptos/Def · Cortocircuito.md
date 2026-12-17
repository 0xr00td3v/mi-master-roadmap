---
aliases:
- short circuit
---

# Cortocircuito

Regla que omite evaluar el segundo [[Def · Operando|operando]] lógico cuando el primero determina el resultado.

**Ejemplo** · En C, si i vale n, la expresión `i < n && s[i]` evita leer s[n]. ¿Qué riesgo introduces al invertir los operandos?

**Conecta** · [[Def · Puntero|Puntero]] · [[Def · Array|Array]] · [[Def · Cadena de C|Cadena de C]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)
