---
id: array
titulo: Array
aliases:
  - arreglo
  - vector de C
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere:
  - memoria
  - numero
mecanismos:
  - memoria
problema: ¿Cómo calcular dónde empieza un elemento?
mecanismo: Un array en C tiene elementos consecutivos de un tipo. El desplazamiento en bytes es el índice por el tamaño del elemento.
prueba: ¿A cuántos bytes del inicio queda el tercer entero si ocupa cuatro bytes?
contraste: Ocho. Los índices comienzan en cero.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Array

Secuencia contigua de elementos del mismo tipo con índices que en C comienzan en cero.

**Ejemplo** · Para tres enteros los índices válidos son 0, 1 y 2. ¿Qué índice se alcanza si la condición del [[bucle|bucle]] usa i <= 3?

**Conecta** · [[puntero|Puntero]] · [[cadena-de-c|Cadena de C]] · [[cortocircuito|Cortocircuito]]

**Practica** · [[02 · C y contratos]] · [[Glosario]]

**Para ampliar** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/)

## Comprueba el contexto

**Antes** · Índices y condiciones booleanas. Dibuja el lugar que ocupa Array en el esquema del reto.

> base + índice → elemento → comparación

**Caso límite del reto** · Un array lleno de letras sin terminador no es una cadena de C. Disponer de una dirección no demuestra que la lectura sea válida.

**Pista histórica** · El estándar ANSI C de 1989 formalizó interfaces portables entre implementaciones de C.

[[Seminarios por área]]
