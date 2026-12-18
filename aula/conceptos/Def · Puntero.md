---
aliases:
- pointer
---

# Puntero

Valor que puede señalar un objeto, una función o la posición inmediatamente posterior a un [[Def · Array|array]]. También puede ser nulo.

**Ejemplo** · Si p apunta al primer entero de un array de tres, p+1 apunta al segundo. ¿Por qué puedes formar p+3 pero no leer su contenido?

**Conecta** · [[Def · Array|Array]] · [[Def · Cadena de C|Cadena de C]] · [[Def · Cortocircuito|Cortocircuito]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Puntero en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[Buscar Puntero en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Puntero) · [[Seminarios por área]]
