---
id: atencion
titulo: Atención
requiere:
  - representacion-distribuida
  - producto-escalar
  - exponencial
  - softmax
  - promedio-ponderado
problema: ¿Cómo mezcla un modelo la información de varias palabras para interpretar una?
prueba: "Con q = (0, 1) y claves (1, 0), (0, 1), (1, 1), ¿qué posición recibe menos peso y por qué?"
modulo: "36"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Atención

Esta lección tiene cuatro profundidades. Elige la que buscas: **Entender** (intuición, sin fórmulas), **Hacer** (el cálculo y el programa) o **Profundizar** (el artículo original y sus límites). Si te falta alguna pieza, pulsa «¿Qué necesito antes?» arriba: el camino pasa por [[promedio-ponderado|Promedio ponderado]], [[producto-escalar|Producto escalar]] y [[softmax|Softmax]].

## Entender

### La situación

Lee esta frase: **«Dejé el libro en el banco y me senté.»**

¿«Banco» es un asiento o una entidad financiera? Antes de seguir, **subraya las palabras que te ayudaron a decidirlo**.

> [!tip]- Pista
> Tapa «y me senté». ¿Sigue estando claro?

### Lo que acabas de ver

«Me senté» inclina la balanza hacia el asiento; «dejé el libro» encaja con los dos significados. Para interpretar una palabra, **mezclaste información de otras**, y no todas pesaron igual.

La atención hace algo parecido con números. Cada palabra (en realidad, cada *token*, un trozo de texto) se representa con una lista de números. Para actualizar la representación de «banco», el modelo:

1. Compara «banco» con cada palabra y obtiene una **puntuación de afinidad**.
2. Convierte las puntuaciones en **pesos** positivos que suman uno.
3. Hace un **promedio ponderado** de la información de las palabras con esos pesos.

La nueva representación de «banco» queda «inclinada» hacia lo que más pesó. Eso se llama **atención** [1].

> [!warning] Cuidado con la analogía
> Tú subrayaste por comprensión. El modelo calcula pesos con números aprendidos durante el entrenamiento. Un peso alto **no** es una explicación completa de por qué el modelo decide algo: muestra cómo se mezcló la información en un paso, entre muchos pasos y capas.

## Hacer

### Consultas, claves y valores

Cada posición aporta tres listas de números, con papeles distintos [1]:

| Papel | Pregunta que responde | Ejemplo |
| --- | --- | --- |
| **Consulta** $q$ | ¿Qué busco? | lo que «banco» necesita para aclararse |
| **Clave** $k$ | ¿Qué ofrezco para encajar con quien busca? | la etiqueta de cada palabra |
| **Valor** $v$ | ¿Qué información entrego si me eligen? | el contenido que se mezcla |

### Una fila a mano

Tres posiciones A, B y C. La consulta es $q = (1, 0)$, con dimensión $d_k = 2$.

| Posición | Clave $k$ | $q \cdot k$ | $\div \sqrt{2}$ | Peso (softmax) | Valor $v$ | Peso × valor |
| --- | --- | --- | --- | --- | --- | --- |
| A | $(1, 0)$ | 1 | 0,707 | 0,401 | 10 | 4,01 |
| B | $(0, 1)$ | 0 | 0 | 0,198 | 20 | 3,96 |
| C | $(1, 1)$ | 1 | 0,707 | 0,401 | 60 | 24,06 |
| | | | | **1,000** | | **32,03** |

Paso a paso: [[producto-escalar|productos escalares]] de la consulta con cada clave; división entre $\sqrt{d_k}$; [[softmax|softmax]] para obtener pesos; [[promedio-ponderado|promedio ponderado]] de los valores [1]. El resultado de la fila es **32,03**.

### Comprobaciones que tu cálculo debe pasar

- **Los pesos suman 1.** Aquí: $0{,}401 + 0{,}198 + 0{,}401 = 1{,}000$.
- **Puntuaciones iguales dan el promedio simple.** Con $q = (0, 0)$ todas las afinidades valen 0, los pesos son $1/3$ y el resultado es $(10 + 20 + 60)/3 = 30$.
- **El resultado queda entre el menor y el mayor valor**, porque es un promedio ponderado con pesos positivos.

### El programa

```python
import math

def softmax(puntuaciones):
    m = max(puntuaciones)                      # restar el máximo evita desbordar
    e = [math.exp(x - m) for x in puntuaciones]
    total = sum(e)
    return [x / total for x in e]

def atencion(q, claves, valores):
    d = len(q)
    puntuaciones = [sum(a * b for a, b in zip(q, k)) / math.sqrt(d) for k in claves]
    pesos = softmax(puntuaciones)
    salida = sum(p * v for p, v in zip(pesos, valores))
    return salida, pesos

claves = [(1, 0), (0, 1), (1, 1)]
valores = [10, 20, 60]

salida, pesos = atencion((1, 0), claves, valores)
assert len(pesos) == len(claves)                 # dimensiones
assert abs(sum(pesos) - 1) < 1e-12               # los pesos suman uno
assert min(valores) <= salida <= max(valores)    # queda entre los valores
print(round(salida, 2))                          # 32.03

salida, pesos = atencion((0, 0), claves, valores)
assert abs(salida - 30) < 1e-12                  # iguales → promedio simple
```

### Ejercicio guiado: excluir una posición

En un modelo que escribe texto palabra a palabra, una posición no puede mirar las palabras **futuras**. Modifica el cálculo para que B no cuente. ¿Qué resultado sale?

> [!tip]- Pista
> Mira el ejercicio de [[softmax|Softmax]] sobre $-\infty$.

> [!success]- Solución
> Pon la puntuación de B a $-\infty$ antes de softmax: los pesos pasan a $(0{,}5;\ 0;\ 0{,}5)$ y el resultado es $0{,}5 \cdot 10 + 0{,}5 \cdot 60 = 35$. A esto se le llama **máscara**. En código: `puntuaciones[1] = float("-inf")` antes de llamar a `softmax`.

### Ahora tú

Cambia los valores a vectores: $v_A = (1, 0)$, $v_B = (0, 1)$, $v_C = (1, 1)$, con la consulta $(1, 0)$ y las mismas claves. ¿Qué vector sale? Adapta el programa.

> [!success]- Solución
> Los pesos no cambian (dependen de consulta y claves). La salida es $0{,}401 \cdot (1,0) + 0{,}198 \cdot (0,1) + 0{,}401 \cdot (1,1) = (0{,}802;\ 0{,}599)$. En el programa, el promedio se hace componente a componente.

> [!warning] Error frecuente: «el peso de C es alto porque su valor es grande»
> Parece razonable porque C aporta más al resultado. Pero el peso depende solo de **consulta y clave**; el valor no interviene en el peso. C contribuye mucho (24,06) porque su peso es alto **y** su valor es grande. Prueba: cambia el valor de C a 0 y verás que su peso sigue siendo 0,401.

## Profundizar

### Lo que dice el artículo

En «Attention Is All You Need», la fórmula para muchas consultas a la vez, agrupadas en matrices, es [1]:

$$\operatorname{Attention}(Q, K, V) = \operatorname{softmax}\!\left(\frac{QK^{\top}}{\sqrt{d_k}}\right) V.$$

Cada fila de $Q$ es una consulta; tu cálculo a mano es **una fila** de esta fórmula. Los autores dividen entre $\sqrt{d_k}$ porque, con dimensiones grandes, los productos escalares crecen y empujan a softmax a regiones donde casi todo el peso va a una sola posición [1].

### Qué comprobaste y qué no

| Pieza | Qué es | ¿La comprobaste aquí? |
| --- | --- | --- |
| Mecanismo de atención | una fila: puntuaciones, softmax, promedio | **Sí**, a mano y con pruebas |
| Una cabeza | $Q$, $K$ y $V$ obtenidos multiplicando la entrada por matrices aprendidas | No: aquí te dimos $q$, $k$ y $v$ |
| Varias cabezas | varias atenciones en paralelo con matrices distintas, y sus resultados unidos | No |
| Arquitectura completa | capas con atención, redes densas, codificación de la posición, normalización | No |
| Resultados del artículo | calidad de traducción tras entrenar | No: reproducirlos exige entrenar el modelo |

Reproducir el cálculo de una fila es un primer paso real. Reproducir el entrenamiento y las cifras del artículo es otro proyecto, y queda pendiente.

### Límites

- El costo de comparar cada posición con todas crece con el cuadrado de la longitud del texto.
- Los pesos de atención no son, por sí solos, una explicación fiable de la decisión de un modelo.

### Dónde se usa

Modelos de lenguaje, traducción automática, visión (atención entre trozos de una imagen) y sistemas de búsqueda que mezclan consulta y documentos.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Una función de atención relaciona una consulta con un conjunto de pares clave-valor: el resultado es una suma ponderada de los valores, y el peso de cada valor depende de cuánto encaja la consulta con su clave [1]. En la atención de producto escalar escalado, la afinidad es el producto escalar de la consulta con cada clave, dividido entre $\sqrt{d_k}$, y softmax convierte esas afinidades en pesos [1]. El Transformer es una arquitectura basada solo en mecanismos de atención, sin recurrencia ni convoluciones [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular a mano una fila de atención, programarla con pruebas, aplicar una máscara y situar tu cálculo en la fórmula del artículo.
- **Comprueba sin mirar.** Con $q = (0, 1)$ y las mismas claves y valores, ¿qué posición recibe menos peso? Respuesta: A, porque $q \cdot k_A = 0$ mientras que B y C dan 1.
- **Si fallaste.** Repasa [[producto-escalar|Producto escalar]] si fallaste las puntuaciones, [[softmax|Softmax]] si fallaste los pesos y [[promedio-ponderado|Promedio ponderado]] si fallaste la suma final.
- **Para qué sirve lo siguiente.** Varias cabezas, codificación posicional y la arquitectura [[transformer|Transformer]] completa.

## Fuentes

1. [Vaswani y otros · «Attention Is All You Need», arXiv:1706.03762v7 (2 de agosto de 2023), §3.2 y §3.2.1, ecuación (1), p. 4](https://arxiv.org/pdf/1706.03762v7#page=4) · en inglés. Consultado: definición de atención, producto escalar escalado y motivo del factor $1/\sqrt{d_k}$. No consultado: experimentos ni entrenamiento.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
