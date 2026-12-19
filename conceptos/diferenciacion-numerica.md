---
id: "diferenciacion-numerica"
titulo: "Diferenciación numérica"
alias: []
unidad: "own-num-02"
requiere: ["derivada", "algebra"]
relaciones: {}
nucleo: true
principal: "https://fncbook.com/finitediffs/"
prueba: "¿Qué pasa con el error al dividir h por dos?"
contraste: "El término h² se reduce a un cuarto. Con precisión finita acaba dominando el redondeo."
problema: "¿Cómo estimar la velocidad a partir de muestras?"
mecanismo: "Compara valores a ambos lados. La diferencia central divide f(x+h) − f(x−h) por 2h. Para x³ en 2 se obtiene 12+h²."
origen: "ia"
revision: "borrador"
pagina: "idea-diferenciacion-numerica"
---
# Diferenciación numérica

Compara valores a ambos lados. La diferencia central divide f(x+h) − f(x−h) por 2h. Para x³ en 2 se obtiene 12+h².

## Taller guiado

> Propuesta de IA para contrastar con la lectura principal.

Con muestras a ambos lados del instante de interés se puede estimar la inclinación sin conocer una fórmula cerrada.

**Construye** · Expande (2+h)³ y (2−h)³. Resta y divide por 2h. Compara h=1, 1/2 y 1/4 con la derivada exacta.

**Investiga** · Compara con la diferencia hacia delante. ¿Cómo elegirías el paso si cada medida incluye ruido?
