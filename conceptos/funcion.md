---
id: "funcion"
titulo: "Función"
alias: ["funciones", "function"]
unidad: "own-mel-06"
requiere: ["relacion"]
relaciones: {"se_aplica_en": ["derivada"]}
nucleo: true
principal: "nota-f6-funciones-y-cambio"
prueba: "¿Puede haber dos entradas con la misma salida?"
contraste: "Sí. La inyectividad es una exigencia adicional."
problema: "¿Cuándo una entrada determina una salida?"
mecanismo: "Exige una salida para cada entrada del dominio y que sea única."
origen: "archivo"
revision: "heredado"
pagina: "idea-funcion"
---
# Función

Una **función** asocia a cada elemento de su dominio exactamente un valor de su codominio. Es una [[Def · Relación|relación]] que cumple existencia y unicidad.

## Una tabla antes de una fórmula

Usa dos ejemplares de biblioteca y dos lectores. La regla «lector que tiene ahora el ejemplar» solo define una función si cada ejemplar considerado tiene un único lector. Si hay ejemplares libres, restringe el dominio a los prestados o añade un estado libre.

## La importancia del dominio

Considera $f(x)=x^2$. Sobre los reales, $1$ y $-1$ producen la misma salida. La función existe, pero su inversa tendría que decidir entre esas dos entradas.

$$
f:[0,\infty)\to[0,\infty),\quad f(x)=x^2,\qquad f^{-1}(y)=\sqrt{y}.
$$

Aquí el dominio restringido permite recuperar una entrada única. Dibuja ambas situaciones y distingue codominio de imagen.

## Un cambio de escala

Compara $f(3+h)$ con $f(3)$. ¿Qué cambia al dividir la diferencia por $h$? Conecta la pendiente media con [[Def · Límite]] y [[Def · Derivada]].

## En papel

[[F6 · Funciones y cambio]]

## Taller guiado

> Propuesta de IA para contrastar con la lectura principal.

La relación entre un ejemplar y su prestatario actual puede dejar entradas sin imagen. ¿Cómo representarías un ejemplar libre?

**Construye** · Ensaya con tres ejemplares. Decide si restringes el dominio o añades un valor especial al codominio. Justifica tu decisión.

**Investiga** · Analiza cómo un programa expresa funciones parciales y resultados ausentes.
