---
id: sistema-binario
titulo: Sistema binario
requiere:
  - bit
  - valor-posicional
problema: ¿Cómo se escriben cantidades con solo dos símbolos?
prueba: Convierte 37 a binario y comprueba sumando posiciones.
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Sistema binario

## Entender

### La situación

En la actividad 9 escribiste cantidades con solo dos símbolos. Ahora una adivinanza: tienes tarjetas que valen **16, 8, 4, 2 y 1**, y puedes poner cada una boca arriba o boca abajo. ¿Qué tarjetas pones boca arriba para mostrar **13**? ¿Hay una sola forma?

> [!tip]- Pista
> Empieza por la tarjeta más grande que no se pase.

### Lo que acabas de ver

$13 = 8 + 4 + 1$, y no hay otra forma con esas tarjetas. Si escribes 1 por tarjeta boca arriba y 0 por boca abajo, en el orden 16, 8, 4, 2, 1, sale **01101**. Es la [[valor-posicional|notación posicional]] con grupos de **dos** en lugar de diez: cada posición vale el doble de la de su derecha. Eso es el **sistema binario**: base 2, cifras 0 y 1 [1].

| Posición | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- |
| 13 | 0 | 1 | 1 | 0 | 1 |
| 6 | 0 | 0 | 1 | 1 | 0 |
| 31 | 1 | 1 | 1 | 1 | 1 |

Las computadoras lo usan porque sus circuitos distinguen fácilmente **dos** estados, como apagado y encendido [1].

## Hacer

### De binario a decimal

Suma el valor de cada posición donde hay un 1 [1]. Ejemplo: $1010010_2$ tiene unos en las posiciones de 64, 16 y 2, así que vale $64 + 16 + 2 = 82$ [1].

### De decimal a binario

Divide entre 2 una y otra vez, anota los restos y léelos al revés, del último al primero [1]. Para 13:

| División | Cociente | Resto |
| --- | --- | --- |
| 13 ÷ 2 | 6 | 1 |
| 6 ÷ 2 | 3 | 0 |
| 3 ÷ 2 | 1 | 1 |
| 1 ÷ 2 | 0 | 1 |

Leídos de abajo arriba: **1101**. Cada resto dice si ese número era impar, es decir, si la posición de las unidades lleva un 1. Dividir entre 2 desplaza todo una posición.

### Ejercicio guiado

Convierte 131 a binario y comprueba el resultado sumando posiciones.

> [!success]- Solución
> Restos: 1, 1, 0, 0, 0, 0, 0, 1. Al revés: **10000011** [1]. Comprobación: $128 + 2 + 1 = 131$.

### Ahora tú, en Python

```python ejercicio
def a_binario(n):
    # Devuelve un texto con las cifras binarias de n (n >= 0).
    # Pista: n % 2 es el resto y n // 2 el cociente.
    return ""
# --- pruebas
assert a_binario(13) == "1101", "13 debe dar '1101'"
assert a_binario(131) == "10000011", "131 debe dar '10000011'"
assert a_binario(1) == "1", "1 debe dar '1'"
assert a_binario(0) == "0", "0 es un caso límite: debe dar '0', no un texto vacío"
assert a_binario(255) == "11111111", "255 son ocho unos"
```

> [!success]- Solución
> ```python
> def a_binario(n):
>     if n == 0:
>         return "0"
>     cifras = ""
>     while n > 0:
>         cifras = str(n % 2) + cifras
>         n = n // 2
>     return cifras
> ```
> El cero necesita su propia línea: el bucle no se ejecutaría y el resultado quedaría vacío. Para comprobarlo, Python trae `bin(13)`, que da `'0b1101'`.

> [!warning] Error frecuente: leer los restos en el orden en que salen
> Parece natural, porque es el orden en que los escribiste. Pero el primer resto corresponde a las **unidades**, la posición de la derecha. Caso que lo desmiente: con 6 los restos salen 0, 1, 1; leídos así darían 011, que vale 3.

### Transferencia

Con 8 bits, ¿cuál es el mayor número que puedes escribir? ¿Y cuántos números distintos en total?

> [!success]- Solución
> `11111111` vale 255, y hay 256 números distintos (del 0 al 255). Con $n$ bits caben $2^n$ valores, del 0 al $2^n - 1$.

## Profundizar

### Formalización

Un número binario $b_{n-1} \dots b_0$, con $b_i \in \{0, 1\}$, vale $\sum_i b_i \, 2^i$ [1]. Todo natural tiene una única escritura binaria sin ceros a la izquierda: el algoritmo de divisiones sucesivas la construye, y termina porque el cociente disminuye en cada paso.

### Límites

Binario es una forma de **escribir** números. El mismo patrón de bits puede significar un número, una letra o un color según la convención acordada, como en la actividad 7. Y los tipos reales de un lenguaje tienen un ancho fijo, como verás en [[acarreo|Acarreo]].

### Dónde se usa

Memoria, registros y circuitos de toda computadora; permisos de archivos en Linux (`chmod 755` son tres grupos de tres bits); direcciones de red.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> El sistema binario es un sistema de numeración en base 2, con las cifras 0 y 1 [1]. Cada cifra se multiplica por 2 elevado a su posición, contando desde 0 a la derecha, y se suman los productos [1]. Para pasar de decimal a binario se divide entre 2 repetidamente y se leen los restos del último al primero [1]. Las computadoras lo usan porque sus circuitos trabajan con dos niveles de tensión [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Convertir entre binario y decimal en los dos sentidos y decir cuánto cabe en $n$ bits.
- **Comprueba sin mirar.** ¿Cuánto vale `100101`? Respuesta: $32 + 4 + 1 = 37$.
- **Si fallaste.** Repasa [[valor-posicional|Valor posicional]] y la actividad 9.
- **Para qué sirve lo siguiente.** [[acarreo|Acarreo]]: cómo se suma en binario y qué pasa cuando no cabe.

## Fuentes

1. [Wikipedia en español · «Sistema binario»](https://es.wikipedia.org/wiki/Sistema_binario) · CC BY-SA 4.0. Definición, cálculo del valor, conversión por divisiones (ejemplos 82 y 131) y uso en computadoras.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
