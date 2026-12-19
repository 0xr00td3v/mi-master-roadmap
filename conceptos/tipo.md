---
id: tipo
titulo: Tipo de dato
aliases:
  - tipo
  - data type
area: fundamentos-de-programacion
requiere:
  - byte
  - conjunto
lecturas:
  - "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf §6.2.5"
problema: ¿Cómo saber qué significan unos bytes?
mecanismo: "Un tipo fija el conjunto de valores posibles, cuántos bytes ocupan y qué operaciones admiten."
prueba: "Los mismos cuatro bytes, ¿pueden ser un int y un float con valores distintos?"
contraste: "Sí: el patrón de bits es igual, pero cada tipo lo interpreta con una codificación diferente."
estado_redaccion: borrador
autor_esqueleto: ia
---
# Tipo de dato

Un **tipo** asocia a unos bytes un conjunto de valores, una representación y las operaciones válidas. En C, `sizeof` informa del tamaño de un tipo en bytes y el tipo de un puntero decide cuánto avanza `p+1`.
