---
id: promedio-ponderado
titulo: Promedio ponderado
requiere:
  - producto
  - fraccion
problema: ¿Cómo combinar valores cuando no todos cuentan lo mismo?
prueba: "Valores 10 y 20 con pesos 0,9 y 0,1: ¿cuánto da y por qué queda cerca de 10?"
modulo: "12"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Promedio ponderado

## Entender

### La situación

Mezclas dos jarras de agua. Una está a 4 °C y la otra a 8 °C. Si usas **la misma cantidad** de cada una, la mezcla queda a 6 °C, justo en el medio. Pero ahora usas **un cuarto** de litro de la fría y **tres cuartos** de la templada.

Antes de seguir, predice: **¿la mezcla quedará por debajo de 6 °C, justo en 6 °C o por encima?**

> [!tip]- Pista
> ¿De cuál de las dos jarras hay más agua en la mezcla?

### Lo que acabas de ver

Queda por encima, más cerca de 8 °C, porque domina la jarra templada. La cuenta es:

$$0{,}25 \cdot 4 + 0{,}75 \cdot 8 = 1 + 6 = 7.$$

Cada valor contribuye **en proporción a su peso**. Esto se llama **promedio ponderado**: un promedio en el que no todos los valores cuentan lo mismo [1]. Los números 0,25 y 0,75 son los **pesos**.

Intercambia ahora los pesos: tres cuartos de la fría y un cuarto de la templada.

$$0{,}75 \cdot 4 + 0{,}25 \cdot 8 = 3 + 2 = 5.$$

Los mismos dos valores dan 7 o 5 según los pesos. **Los pesos deciden hacia dónde se inclina el resultado.**

```
4 ────────────●───────── 8      pesos 0,25 y 0,75 → 7
4 ────●───────────────── 8      pesos 0,75 y 0,25 → 5
4 ─────────●──────────── 8      pesos 0,5 y 0,5   → 6
```

## Hacer

### Ejemplo resuelto: una nota final

Un curso tiene tres evaluaciones: un taller que vale el 20 %, un parcial el 30 % y un final el 50 %. Sacaste 4,0, 3,0 y 4,5.

$$0{,}20 \cdot 4{,}0 + 0{,}30 \cdot 3{,}0 + 0{,}50 \cdot 4{,}5 = 0{,}8 + 0{,}9 + 2{,}25 = 3{,}95.$$

Comprobación de sentido: los pesos suman $0{,}2 + 0{,}3 + 0{,}5 = 1$, y el resultado (3,95) queda entre la nota más baja (3,0) y la más alta (4,5), como debe ser.

### Ejercicio guiado

Tres votos valen 3, 1 y 0 puntos, con pesos 0,5, 0,3 y 0,2. ¿Cuál es el promedio ponderado?

> [!tip]- Pista
> Multiplica cada valor por su peso y suma. ¿Suman uno los pesos?

> [!success]- Solución
> $0{,}5 \cdot 3 + 0{,}3 \cdot 1 + 0{,}2 \cdot 0 = 1{,}5 + 0{,}3 + 0 = 1{,}8$. Los pesos suman 1, así que no hace falta dividir.

### Ahora tú: pesos que no suman uno

Con pesos 3 y 1 (no fracciones) para los valores 7 y 9, ¿cuánto da? Escribe la cuenta completa.

> [!success]- Solución
> $\dfrac{3 \cdot 7 + 1 \cdot 9}{3 + 1} = \dfrac{30}{4} = 7{,}5$. Si los pesos no suman uno, hay que **dividir entre su suma** [1]. Es lo mismo que convertirlos antes en 0,75 y 0,25.

> [!warning] Error frecuente: olvidar dividir
> $3 \cdot 7 + 1 \cdot 9 = 30$ no puede ser un promedio de 7 y 9: queda fuera del intervalo entre ellos. Un promedio ponderado con pesos positivos **siempre** cae entre el menor y el mayor de los valores. Si te sale fuera, falta dividir o hay un peso negativo.

### Transferencia

Un sistema recomienda una película mezclando la opinión de tres amigos: 5, 2 y 4 estrellas. Confías más en el primero: le das peso 2 y a los otros peso 1. ¿Qué puntuación sale? ¿Y si confías por igual en los tres?

> [!success]- Solución
> $\dfrac{2 \cdot 5 + 1 \cdot 2 + 1 \cdot 4}{4} = \dfrac{16}{4} = 4$. Con pesos iguales sale el promedio de siempre: $\dfrac{5 + 2 + 4}{3} = 3{,}67$, aproximadamente [1].

## Profundizar

### Formalización

Dados valores $x_1, \dots, x_n$ y pesos no negativos $w_1, \dots, w_n$ con suma positiva,

$$\bar{x}_w = \frac{\sum_{i=1}^{n} w_i x_i}{\sum_{i=1}^{n} w_i}.$$

Si se **normalizan** los pesos, $\alpha_i = w_i / \sum_j w_j$, entonces $\alpha_i \ge 0$, $\sum_i \alpha_i = 1$ y $\bar{x}_w = \sum_i \alpha_i x_i$ [1]. Una combinación así se llama **combinación convexa**: el resultado siempre queda «entre» los valores. Los valores pueden ser números o **vectores**: el promedio ponderado de vectores se hace componente a componente.

### Límites

Los pesos expresan una decisión: alguien eligió que el final valga el 50 %. Cambiar los pesos cambia la conclusión, como viste con 7 y 5. Por eso, cuando un sistema automático elige los pesos, hay que preguntar **cómo** los eligió.

### Dónde se usa

Notas de un curso, índices de precios, mezclas en química y, en inteligencia artificial, el mecanismo de **atención**: cada palabra de un texto se representa como un promedio ponderado de información de las demás palabras, con pesos que el modelo calcula en cada caso. Para llegar ahí te falta convertir puntuaciones cualesquiera en pesos que sumen uno: eso hace [[softmax|Softmax]].

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un promedio ponderado multiplica cada valor por un peso que indica su importancia, suma esos productos y divide entre la suma de los pesos [1]. Si los pesos ya suman uno, basta sumar cada valor por su peso [1]. Cuando todos los pesos son iguales, el promedio ponderado coincide con el promedio de siempre [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular un promedio ponderado, normalizar pesos y comprobar que el resultado cae entre los valores.
- **Comprueba sin mirar.** Valores 10 y 20 con pesos 0,9 y 0,1: ¿más cerca de 10 o de 20? Calcula. Respuesta: 11.
- **Si fallaste.** Repasa [[fraccion|Fracción]] y [[producto|Multiplicación]].
- **Para qué sirve lo siguiente.** [[softmax|Softmax]] fabrica los pesos; la [[atencion|Atención]] los usa para mezclar información.

## Fuentes

1. [Wikipedia en español · «Media ponderada»](https://es.wikipedia.org/wiki/Media_ponderada) · CC BY-SA 4.0. Definición, pesos normalizados y caso de pesos iguales.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
