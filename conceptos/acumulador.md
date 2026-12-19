---
id: "acumulador"
titulo: "Acumulador"
alias: ["accumulator"]
unidad: "cs-ar-assembly"
requiere: []
relaciones: {}
nucleo: false
principal: "https://cs61c.org/"
prueba: "Explica Acumulador con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-acumulador"
---
# Acumulador

[[Def · Registro|Registro]] que conserva el resultado parcial de una operación para usarlo en la siguiente.

**Ejemplo** · CARGA 5 y SUMA 3 dejan 8. ¿Qué sucede si inviertes las instrucciones?

**Conecta** · [[Def · Contador de programa|Contador de programa]] · [[Def · Operando|Operando]] · [[Def · Módulo|Módulo]]

**Practica** · [[06 · Procesador de juguete]] · [[Glosario]]

**Para ampliar** · [Berkeley · instrucciones y registros](https://cs61c.org/)

## Comprueba el contexto

**Antes** · Suma binaria y estado. Dibuja el lugar que ocupa Acumulador en el esquema del reto.

> leer → decodificar → ejecutar → actualizar

**Caso límite del reto** · No toda instrucción modifica el acumulador. Una parada puede conservarlo.

**Pista histórica** · El informe sobre EDVAC de 1945 permite estudiar la idea de programa almacenado.

[Buscar Acumulador en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Acumulador) · [[Seminarios por área]]
