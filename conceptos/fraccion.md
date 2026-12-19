---
id: "fraccion"
titulo: "Fracción"
alias: ["racional", "fracciones", "proporciones"]
unidad: "cs-dm-analytics"
requiere: ["numero", "division"]
relaciones: {}
nucleo: false
principal: "cs-dm-analytics"
prueba: "¿Es un medio siempre mayor que un tercio en cantidad física?"
contraste: "Solo si comparas partes de la misma unidad o conoces sus tamaños."
problema: "¿Cómo representar una parte sin depender del tamaño del corte?"
mecanismo: "El denominador positivo fija partes iguales de la unidad y el numerador cuántas tomas. Multiplicar ambos por el mismo entero positivo preserva la razón."
origen: "archivo"
revision: "heredado"
pagina: "idea-fraccion"
---
# Fracción

Una **fracción** $a/b$ expresa una razón entre enteros con denominador distinto de cero. Para interpretar partes de un todo con $b$ positivo, primero fija qué cuenta como una unidad.

## Por qué cambia la escritura

Corta una hoja en dos partes iguales y pinta una. Divide cada parte por la mitad. Ahora dos de cuatro partes están pintadas y la superficie coloreada sigue siendo la misma.

$$
\frac{a}{b}=\frac{ka}{kb},\qquad b\ne0,\quad k\ne0.
$$

## El problema de dividir por cero

Para determinar $a/b$ busca una solución única de $bq=a$. Si $b=0$ y $a\ne0$, no hay solución. Si ambos son cero, cualquier número sirve. En ninguno de los dos casos queda determinado un único cociente.

En la [[Def · Derivada|derivada]], explica por qué se toman pasos no nulos mientras el paso tiende a cero.
