---
id: "registro"
titulo: "Registro"
alias: ["registro de procesador"]
unidad: "own-dig-03"
requiere: ["estado", "bit"]
relaciones: {"parte_de": ["cpu"]}
nucleo: false
principal: "own-dig-03"
prueba: "¿Un registro de ocho bits distingue 300 estados a la vez?"
contraste: "Puede codificar 256 patrones, insuficientes para identificar 300 valores distintos."
problema: "¿Dónde guardar un operando inmediato del cálculo?"
mecanismo: "Un registro de datos mantiene bits que una instrucción puede consultar o cambiar. El diseño físico puede usar biestables."
origen: "archivo"
revision: "heredado"
pagina: "idea-registro"
---
# Registro

Elemento de almacenamiento digital que retiene una palabra de [[Def · Bit|bits]].

**Ejemplo** · Un registro de ocho bits puede conservar la salida del sumador entre ciclos. ¿Por qué una puerta sin memoria no basta?

**Conecta** · [[Def · Sumador completo|Sumador completo]] · [[Def · Acarreo|Acarreo]] · [[Def · HDL|HDL]]

**Practica** · [[07 · Lógica digital]] · [[Glosario]]

**Para ampliar** · [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02)

## Comprueba el contexto

**Antes** · Tabla de verdad. Dibuja el lugar que ocupa Registro en el esquema del reto.

> entradas → lógica combinacional → registro

**Caso límite del reto** · Un sumador sin almacenamiento no recuerda la suma del ciclo anterior.

**Pista histórica** · Shannon relacionó álgebra booleana y circuitos de relés en su artículo de 1938.

[Buscar Registro en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Registro) · [[Seminarios por área]]
