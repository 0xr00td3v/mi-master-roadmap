---
id: "continuidad"
titulo: "Continuidad"
alias: ["función continua", "continuo"]
unidad: "own-num-02"
requiere: ["limite", "funcion"]
relaciones: {}
nucleo: false
principal: "own-num-02"
prueba: "Si f(x)=x salvo f(0)=1, ¿es continua en cero?"
contraste: "El límite vale cero y el valor asignado vale uno. La diferencia impide la continuidad en ese punto."
problema: "¿Qué relación debe haber entre los valores vecinos y el valor en el punto?"
mecanismo: "En un punto del dominio que también es de acumulación, la continuidad exige que el límite coincida con el valor de la función. Hay que comprobar las dos cosas."
origen: "archivo"
revision: "heredado"
pagina: "idea-continuidad"
---
# Continuidad

Una [[Def · Función|función]] es **continua** en un punto si podemos hacer que sus valores se acerquen tanto como queramos al valor en ese punto controlando la distancia de las entradas.

## Reparar un hueco

Toma la función del ejemplo de [[Def · Límite]]. Para $x\ne1$ vale $x+1$. Define ahora el valor en uno. ¿Cuál de los posibles valores hace que

$$
\lim_{x\to 1}f(x)=f(1)
$$

sea verdadera? El límite exige 2. Elegir 7 mantiene los valores vecinos y produce una discontinuidad.

## Una esquina

La función $|x|$ es continua en cero porque su distancia a cero coincide con la distancia de la entrada a cero. Dibuja las dos semirrectas. Prueba si la [[Def · Derivada|derivada]] en ese punto existe comparando las pendientes laterales.
