---
id: continuidad
titulo: Continuidad
aliases:
  - función continua
  - continuo
area: calculo-y-analisis
requiere:
  - limite
  - funcion
recomienda:
  - cuantificador
mecanismos:
  - limite
problema: ¿Qué relación debe haber entre los valores vecinos y el valor en el punto?
mecanismo: "En un punto del dominio que también es de acumulación, la continuidad exige que el límite coincida con el valor de la función. Hay que comprobar las dos cosas."
prueba: "Si f(x)=x salvo f(0)=1, ¿es continua en cero?"
contraste: El límite vale cero y el valor asignado vale uno. La diferencia impide la continuidad en ese punto.
nucleo: false
modulo: "15"
bases_propuestas:
  - limite
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Continuidad

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

Añade aquí cada fuente que uses, numerada.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Una [[funcion|función]] es **continua** en un punto si podemos hacer que sus valores se acerquen tanto como queramos al valor en ese punto controlando la distancia de las entradas.
>
> ## Reparar un hueco
>
> Toma la función del ejemplo de [[limite|Límite]]. Para $x\ne1$ vale $x+1$. Define ahora el valor en uno. ¿Cuál de los posibles valores hace que
>
> $$
> \lim_{x\to 1}f(x)=f(1)
> $$
>
> sea verdadera? El límite exige 2. Elegir 7 mantiene los valores vecinos y produce una discontinuidad.
>
> ## Una esquina
>
> La función $|x|$ es continua en cero porque su distancia a cero coincide con la distancia de la entrada a cero. Dibuja las dos semirrectas. Prueba si la [[derivada|derivada]] en ese punto existe comparando las pendientes laterales.
