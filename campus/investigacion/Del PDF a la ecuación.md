# Del PDF a la ecuación

[[Articulos.pdf|Imprime las páginas 4 y 5]] · [[Observatorio arXiv]] · [[vaswani-2017]] · [[15 · Aprendizaje automático]] · [[Cuaderno.pdf|Hojas 11, 24 y 25]]

## ¿Cómo reparte su atención una palabra entre dos posiciones?

En «el gato duerme» imagina que para «duerme» solo se permite atender a «el» y «gato». Inventa dos vectores de características por posición. Los números de abajo son didácticos. No proceden de un modelo entrenado.

Abre [Vaswani y colaboradores, PDF v1](https://arxiv.org/pdf/1706.03762v1). Localiza **Scaled Dot-Product Attention** en §3.2.1, ecuación (1). Copia la expresión, cierra el documento y escribe qué operación produce los pesos y cuál combina los valores.

$$
\operatorname{Attention}(Q,K,V)=\operatorname{softmax}\!\left(\frac{QK^\top}{\sqrt{d_k}}\right)V
$$

| Símbolo | Dimensión del ejemplo | Significado |
|---|---|---|
| $Q$ | $1\times2$ | Una consulta, $q=(1,1)$ |
| $K$ | $2\times2$ | Una clave por fila, $k_1=(0,0)$ y $k_2=(1,1)$ |
| $d_k$ | Escalar | Dos componentes por clave |
| $V$ | $2\times1$ | Dos valores, 2 y 8, que se van a mezclar |

**Predice** qué valor recibirá mayor peso. Si la salida fuese 10, ¿qué propiedad de una media ponderada se habría roto?

## Tres pasos en papel

1. Multiplica componente a componente y suma. Obtienes dos puntuaciones brutas, 0 y 2. Divídelas por $\sqrt{2}$. La matriz de puntuaciones tiene una fila y dos columnas.
2. Para cada puntuación $s_i$ calcula $p_i=e^{s_i}/\sum_j e^{s_j}$. Cada peso es positivo y suman uno. Contrasta con el caso de dos claves idénticas.
3. Calcula $2p_1+8p_2$. Repite sin dividir las puntuaciones por $\sqrt{2}$. ¿Qué reparto es más concentrado?

> [!tip]- Compara tras terminar
> Con escala, $p_2=e^{\sqrt{2}}/(1+e^{\sqrt{2}})\approx0.80443$. La mezcla da aproximadamente 6,8266. Sin escala, el segundo peso sube a 0,8808 y la salida a 7,2848. Si las claves coinciden la mezcla vale 5. Con valores 2 y 8 y pesos normalizados la mezcla siempre cae entre 2 y 8.

## Verificación con Python

Escribe primero tu versión. Para comparar, ejecuta este bloque en un archivo independiente con Python 3. Restar el máximo al calcular las exponenciales evita desbordamientos habituales. Justifica algebraicamente por qué los pesos permanecen iguales.

```python
from math import exp, isclose, sqrt

def mezcla(q, claves, valores, escalar=True):
    assert len(claves) == len(valores) > 0
    assert q and all(len(k) == len(q) for k in claves)
    divisor = sqrt(len(q)) if escalar else 1
    s = [sum(x*y for x, y in zip(q, k))/divisor for k in claves]
    base = max(s)
    w = [exp(x-base) for x in s]
    total = sum(w)
    p = [x/total for x in w]
    assert isclose(sum(p), 1.0)
    return p, sum(a*b for a, b in zip(p, valores))

q = [1, 1]
claves = [[0, 0], [1, 1]]
p, y = mezcla(q, claves, [2, 8])
print(p, y)
assert isclose(y, 6.8266, abs_tol=0.0001)
assert mezcla(q, claves, [2, 8], False)[1] > y
assert mezcla(q, [q, q], [2, 8])[1] == 5
```

## ¿Por qué una raíz cuadrada?

Si los productos de componentes son independientes, con media cero y varianza uno, al sumar $d_k$ productos las varianzas se suman. La desviación típica crece como $\sqrt{d_k}$. Dividir por esa cantidad devuelve varianza uno en ese modelo. Con diferencias muy grandes entre puntuaciones, softmax se acerca a asignar todo el peso a una posición. Investiga cómo afecta eso a su derivada. El ejemplo fijo de dos posiciones ilustra el mecanismo, pero no verifica las hipótesis estadísticas.

**Defensa**. Intercambia simultáneamente claves y valores. Predice qué cambia en los pesos y en la salida. Después intercambia solo los valores. Registra la diferencia, los supuestos y la versión del artículo. El experimento cubre una consulta y una cabeza. Quedan fuera el entrenamiento, la codificación posicional y los resultados de traducción del artículo.
