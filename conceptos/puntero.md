---
id: puntero
titulo: Puntero
aliases:
  - punteros
  - pointer
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere:
  - objeto
  - direccion
  - tipo
  - array
recomienda:
  - array
mecanismos:
  - memoria
  - virtual
problema: ¿Cómo referirse a un objeto sin copiarlo?
mecanismo: "Un puntero a objeto en C puede designar un objeto mediante su dirección. Su validez depende del tipo, los límites y la vida del objeto."
prueba: ¿Requiere necesariamente una MMU?
contraste: También existen punteros en microcontroladores sin traducción virtual.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Puntero

Valor que puede señalar un objeto, una función o la posición inmediatamente posterior a un [[array|array]]. También puede ser nulo.

**Ejemplo** · Si p apunta al primer entero de un array de tres, p+1 apunta al segundo. ¿Por qué puedes formar p+3 pero no leer su contenido?

**Conecta** · [[array|Array]] · [[cadena-de-c|Cadena de C]] · [[cortocircuito|Cortocircuito]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Puntero en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[[Seminarios por área]]
