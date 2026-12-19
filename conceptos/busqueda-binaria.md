---
id: "busqueda-binaria"
titulo: "Búsqueda binaria"
alias: ["binary search"]
unidad: "cs-al-foundational"
requiere: []
relaciones: {}
nucleo: false
principal: "https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/"
prueba: "Explica Búsqueda binaria con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-busqueda-binaria"
---
# Búsqueda binaria

Procedimiento que usa una condición monótona para descartar aproximadamente la mitad de los candidatos en cada paso.

**Ejemplo** · Para [1, 4, 4, 9] y objetivo 4, busca la primera posición válida. ¿Por qué no conviene terminar al encontrar el segundo 4?

**Conecta** · [[Def · Invariante|Invariante]] · [[Def · Intervalo semiabierto|Intervalo semiabierto]]

**Practica** · [[13 · Prueba matemática]] · [[Glosario]]

**Para ampliar** · [MIT · búsqueda](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/)

## Comprueba el contexto

**Antes** · Orden y desigualdades. Dibuja el lugar que ocupa Búsqueda binaria en el esquema del reto.

> intervalo inicial → descarte → intervalo menor

**Caso límite del reto** · Una secuencia desordenada puede hacer que la búsqueda descarte la respuesta correcta.

**Pista histórica** · La obra de Hoare de 1969 sobre razonamiento axiomático es un antecedente para justificar bucles.

[Buscar Búsqueda binaria en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=B%C3%BAsqueda%20binaria) · [[Seminarios por área]]
