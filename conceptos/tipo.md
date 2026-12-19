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
problema: ¿Cómo saber qué significan unos bytes?
mecanismo: "Un tipo fija el conjunto de valores posibles, cuántos bytes ocupan y qué operaciones admiten."
prueba: "Los mismos cuatro bytes, ¿pueden ser un int y un float con valores distintos?"
contraste: "Sí: el patrón de bits es igual, pero cada tipo lo interpreta con una codificación diferente."
modulo: "19"
bases_propuestas:
  - expresion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Tipo de dato

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un tipo de dato define qué valores puede tomar un dato y qué operaciones admite. [2] Ejemplos habituales son los enteros, los de coma flotante (float, double), los caracteres y los booleanos. [2] El compilador usa los tipos para comprobar que el código manipula los datos de forma válida y para saber cómo interpretar los bits guardados. [2] Se pueden crear tipos compuestos, como un array de enteros o un registro con nombre y fecha. [2]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [§6.2.5](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · open-std.org
2. [Tipo de dato](https://es.wikipedia.org/wiki/Tipo_de_dato) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Un **tipo** asocia a unos bytes un conjunto de valores, una representación y las operaciones válidas. En C, `sizeof` informa del tamaño de un tipo en bytes y el tipo de un puntero decide cuánto avanza `p+1`.
