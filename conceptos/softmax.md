---
id: softmax
titulo: Softmax
requiere:
  - exponencial
  - fraccion
problema: ¿Cómo convertir puntuaciones cualesquiera en pesos positivos que sumen uno?
prueba: "¿Qué devuelve softmax de (5, 5) y por qué?"
modulo: 2D
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Softmax

## Entender

### La situación

Tres candidatos a delegado reciben puntuaciones de un jurado: **2**, **1** y **0**. Quieres repartir 100 caramelos de modo que el mejor puntuado reciba más, el peor menos, **nadie reciba cero** y se repartan **todos**.

Antes de seguir, intenta: **¿podrías usar las puntuaciones directamente como proporciones?**

> [!tip]- Pista
> El tercero tiene 0. ¿Qué le tocaría? ¿Y si las puntuaciones fueran −1, −2 y −3?

### Lo que acabas de ver

Usarlas tal cual falla: un 0 da cero caramelos, y una puntuación negativa daría caramelos negativos. Hace falta un paso previo que convierta **cualquier** número en uno **positivo** y que conserve el orden. La exponencial $e^x$ hace exactamente eso: siempre es positiva y crece cuando $x$ crece.

| Puntuación | $e^{x}$ | Peso = $e^{x}$ / suma |
| --- | --- | --- |
| 2 | 7,389 | 0,665 |
| 1 | 2,718 | 0,245 |
| 0 | 1,000 | 0,090 |
| **suma** | **11,107** | **1,000** |

Después divides cada exponencial entre la suma de todas. Así los pesos **suman uno** y puedes repartir: 66, 25 y 9 caramelos, más o menos. Esta receta, «exponencial y luego dividir entre la suma», se llama **softmax** [1][2].

## Hacer

### Ejemplo resuelto: sumar una constante no cambia nada

Calcula softmax de $(12, 11, 10)$, que son las puntuaciones anteriores más 10.

Las exponenciales son enormes ($e^{12} \approx 162\,755$), pero el resultado es **el mismo**: 0,665, 0,245 y 0,090. ¿Por qué? Porque

$$\frac{e^{x_i + c}}{\sum_j e^{x_j + c}} = \frac{e^{c}\, e^{x_i}}{e^{c} \sum_j e^{x_j}} = \frac{e^{x_i}}{\sum_j e^{x_j}}.$$

Softmax solo mira **las diferencias** entre puntuaciones. Los programas aprovechan esto restando el máximo antes de calcular exponenciales, para no desbordar la memoria con números gigantes.

### Ejercicio guiado

Calcula softmax de $(3, 3, 3)$ sin calculadora.

> [!tip]- Pista
> Las tres exponenciales son iguales. ¿Qué fracción de la suma es cada una?

> [!success]- Solución
> $(1/3, 1/3, 1/3)$. Con puntuaciones iguales, softmax reparte por igual, sea cual sea el valor común.

### Ahora tú: excluir una opción

Quieres que la segunda opción **no reciba nada**. Si le pones puntuación $-\infty$, ¿qué pasa con softmax de $(1, -\infty, 1)$?

> [!success]- Solución
> $e^{-\infty} = 0$, así que los pesos son $(0{,}5;\ 0;\ 0{,}5)$. Así se **enmascaran** posiciones en la atención: se les da puntuación $-\infty$ para que su peso sea exactamente cero. Si **todas** fueran $-\infty$, la suma sería 0 y la división no estaría definida: un programa debe evitar ese caso.

> [!warning] Error frecuente: «softmax elige el mayor»
> Parece razonable por el nombre. Pero softmax no elige: da peso a **todos**, más al mayor. Con $(2, 1, 0)$ el mayor solo se lleva el 66,5 %. Si multiplicas las puntuaciones por 10, el reparto se concentra mucho más en el mayor; si las divides, se reparte más. Es una versión «suave» de elegir el mayor, no el máximo [2].

### Transferencia

Un clasificador de fotos da puntuaciones $(4, 1, 1)$ para «gato», «perro» y «conejo». ¿Qué probabilidad le asigna a «gato»? Usa $e^3 \approx 20{,}09$.

> [!success]- Solución
> Resta 1 a todas (no cambia nada): $(3, 0, 0)$. Exponenciales $(20{,}09;\ 1;\ 1)$, suma 22,09. «Gato»: $20{,}09 / 22{,}09 \approx 0{,}91$. Que el modelo diga 0,91 no garantiza que acierte el 91 % de las veces: eso habría que medirlo con datos.

## Profundizar

### Formalización

Para $\mathbf{z} \in \mathbb{R}^K$,

$$\operatorname{softmax}(\mathbf{z})_i = \frac{e^{z_i}}{\sum_{j=1}^{K} e^{z_j}}, \qquad i = 1, \dots, K.$$

Cada componente es positiva y la suma es 1 [1]: el resultado es una distribución de probabilidad sobre $K$ opciones [2]. Es invariante si se suma la misma constante a todas las componentes. Con $K = 2$ se reduce a la función logística $1/(1 + e^{-(z_1 - z_2)})$.

### Límites

- Las salidas **parecen** probabilidades, pero que un modelo esté bien **calibrado** (que acierte con la frecuencia que dice) es una propiedad que se comprueba con datos, no una consecuencia de la fórmula.
- Con puntuaciones muy grandes, una sola opción se queda casi con todo el peso y las demás reciben pesos casi nulos. En el Transformer, por eso los productos escalares se dividen entre $\sqrt{d_k}$ antes de softmax [3].

### Dónde se usa

Última capa de los clasificadores, aprendizaje por refuerzo (elegir acciones con cierta probabilidad) y la [[atencion|Atención]], donde convierte puntuaciones de afinidad en los pesos de un [[promedio-ponderado|promedio ponderado]] [3].

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> La función softmax toma un vector de números reales y devuelve otro vector de componentes positivas que suman uno, dividiendo la exponencial de cada componente entre la suma de todas las exponenciales [1][2]. Por eso convierte puntuaciones cualesquiera en una distribución de probabilidad, y suele ser la última capa de una red neuronal que clasifica [2]. Su nombre engaña: se parece más a una versión suave de «cuál es el mayor» (arg max) que al máximo [2]. En el Transformer, softmax convierte los productos escalares entre consulta y claves en los pesos de la atención [3].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular softmax de un vector pequeño, explicar por qué los pesos son positivos y suman uno, y usar $-\infty$ para excluir una opción.
- **Comprueba sin mirar.** ¿Qué devuelve softmax de $(0, 0)$? ¿Y de $(5, 5)$? Respuesta: $(0{,}5;\ 0{,}5)$ en los dos casos.
- **Si fallaste.** Repasa [[exponencial|Exponencial]] y [[promedio-ponderado|Promedio ponderado]].
- **Para qué sirve lo siguiente.** En la [[atencion|Atención]], las puntuaciones salen de un [[producto-escalar|producto escalar]] y softmax las vuelve pesos.

## Fuentes

1. [Wolfram MathWorld · «Softmax Function»](https://mathworld.wolfram.com/SoftmaxFunction.html) · en inglés. Definición y propiedad «componentes positivas que suman 1».
2. [Wikipedia en inglés · «Softmax function»](https://en.wikipedia.org/wiki/Softmax_function) · CC BY-SA 4.0. Distribución de probabilidad, uso como última capa y relación con arg max.
3. [Vaswani y otros · «Attention Is All You Need», arXiv:1706.03762v7, §3.2.1, ecuación (1)](https://arxiv.org/pdf/1706.03762v7#page=4) · en inglés.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
