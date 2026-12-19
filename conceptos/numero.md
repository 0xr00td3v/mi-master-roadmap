---
id: "numero"
titulo: "Número natural"
alias: ["números", "número", "aritmética", "conteo"]
unidad: "own-mel-01"
requiere: ["conjunto"]
relaciones: {"contrasta_con": ["real"]}
nucleo: true
principal: "nota-f4-numero-y-representacion"
prueba: "¿Por qué empezar en cero?"
contraste: "Es la cantidad de miembros del conjunto vacío en esta convención."
problema: "¿Qué permanece al cambiar cinco piedras por cinco fichas?"
mecanismo: "La cardinalidad finita se conserva con un emparejamiento uno a uno y exhaustivo."
origen: "archivo"
revision: "heredado"
pagina: "idea-numero"
---
# Número natural

Un **número natural** permite expresar cuántos objetos tiene una colección finita. Aquí incluimos el cero entre los naturales.

## Antes de las cifras

Reparte una ficha por cada libro. Si cada libro tiene exactamente una ficha y no sobra ninguna, las dos colecciones tienen la misma cantidad. Esa [[Def · Relación|correspondencia]] permite comparar cantidades aunque desconozcas el nombre del número.

## Del vacío al sucesor

Partimos de $0$, la cantidad de elementos del [[Def · Conjunto|conjunto]] vacío. Agregar un objeto distinto a una colección con $n$ elementos da su sucesor, $n+1$. Especificar una operación por su valor inicial y su regla de sucesión permite reconstruir la suma.

$$
a+0=a,\qquad a+(b+1)=(a+b)+1.
$$

Calcula $2+3$ aplicando solo esas reglas. Después escribe el resultado como cinco puntos, como 5 y como 101 en base dos. ¿Qué se mantuvo igual?

## Un límite del modelo

Si unes dos colecciones que comparten un ejemplar, sumar los tamaños lo cuenta dos veces. Decide cuándo debes contar objetos y cuándo apariciones. Continúa con [[F4 · Número y representación]].

## En papel

[[F4 · Número y representación]]

## Taller guiado

> Propuesta de IA para contrastar con la lectura principal.

Cambia de sitio cinco piedras. Establece una correspondencia uno a uno con cinco marcas sin volver a contar.

**Construye** · Escribe cinco en base dos y base diez. Explica qué propiedad permanece invariante cuando cambia el numeral.

**Investiga** · Busca el primer natural que no puedes representar con ocho bits sin signo y explica el desbordamiento.
