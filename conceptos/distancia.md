---
id: "distancia"
titulo: "Distancia"
alias: ["métrica", "valor absoluto"]
unidad: "own-mel-09"
requiere: ["numero"]
relaciones: {}
nucleo: false
principal: "own-mel-09"
prueba: "¿Cuánto separa −2 de 3?"
contraste: "Cinco unidades en ambas direcciones."
problema: "¿Qué significa estar cerca?"
mecanismo: "En la recta real usa el valor absoluto de la diferencia. La distancia no es negativa y respeta la desigualdad triangular."
origen: "archivo"
revision: "heredado"
pagina: "idea-distancia"
---
# Distancia

La **distancia** asigna un número a la separación entre dos objetos. Qué significa «cerca» depende de cómo decidas medir.

## De la recta al plano

En la recta, el desplazamiento de $a$ a $b$ es $b-a$. Invertir el sentido cambia el signo. Para medir separación usamos $d(a,b)=|b-a|$. Empieza contando pasos con [[Def · Número natural|números naturales]] y luego admite fracciones de un paso.

En el plano compara dos puntos separados tres unidades horizontales y cuatro verticales. Si puedes ir en línea recta, Pitágoras da $\sqrt{3^2+4^2}=5$. En calles perpendiculares, viajar sin diagonales cuesta $3+4=7$.

## Reglas de una métrica

Una métrica toma valores no negativos, vale cero exactamente para objetos iguales y es simétrica. La desigualdad triangular exige que pasar por un tercer punto no reduzca la distancia directa medida con la misma regla.

$$
d(x,z)\le d(x,y)+d(y,z)
$$

Prueba la distancia al cuadrado en los puntos $0,1,2$. ¿Qué regla falla? Transfiere el resultado al radio de entrada en la definición de [[Def · Límite|límite]].

> [!tip]- Comprobar
> Los extremos dan 4 y los dos tramos suman 2. El cuadrado de la distancia usual incumple la desigualdad triangular.
