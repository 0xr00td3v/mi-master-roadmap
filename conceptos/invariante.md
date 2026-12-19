---
id: "invariante"
titulo: "Invariante"
alias: ["invariante de bucle"]
unidad: "cs-sdf-algorithms"
requiere: ["prueba", "algoritmo"]
relaciones: {}
nucleo: false
principal: "cs-sdf-algorithms"
prueba: "¿Mantener x positivo demuestra que el bucle terminará?"
contraste: "No. Repetir x=1 lo conserva indefinidamente."
problema: "¿Qué sigue siendo cierto tras cada paso?"
mecanismo: "Establece la propiedad inicial y comprueba su conservación. Añade una razón separada para terminar."
origen: "archivo"
revision: "heredado"
pagina: "idea-invariante"
---
# Invariante

Propiedad que se cumple en puntos determinados de todas las iteraciones y permite razonar sobre el resultado.

**Ejemplo** · Al buscar el primer elemento mayor o igual a x, todo índice anterior al límite izquierdo contiene un valor menor que x. ¿Cómo lo preserva cada rama?

**Conecta** · [[Def · Intervalo semiabierto|Intervalo semiabierto]] · [[Def · Búsqueda binaria|Búsqueda binaria]]

**Practica** · [[13 · Prueba matemática]] · [[Glosario]]

**Para ampliar** · [MIT · búsqueda](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Comprueba el contexto

**Antes** · Orden y desigualdades. Dibuja el lugar que ocupa Invariante en el esquema del reto.

> intervalo inicial → descarte → intervalo menor

**Caso límite del reto** · Una secuencia desordenada puede hacer que la búsqueda descarte la respuesta correcta.

**Pista histórica** · La obra de Hoare de 1969 sobre razonamiento axiomático es un antecedente para justificar bucles.

[Buscar Invariante en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Invariante) · [[Seminarios por área]]
