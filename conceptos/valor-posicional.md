---
id: valor-posicional
titulo: Valor posicional
requiere:
  - agrupacion-decimal
  - numero
problema: ¿Por qué la misma cifra vale distinto según dónde esté?
prueba: ¿Cuánto vale el 6 en 60 512 y por qué?
modulo: "12"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Valor posicional

## Entender

### La situación

Tienes 37 fichas. Haces montones de diez: salen 3 montones y sobran 7. Escribes **37**. Ahora tienes 307 fichas: 3 cajas de cien, ningún montón suelto de diez y 7 fichas sueltas.

Antes de seguir, piensa: **¿por qué el 3 vale treinta en 37 y trescientos en 307, si es la misma cifra?**

> [!tip]- Pista
> Fíjate en el lugar que ocupa el 3 contando desde la derecha.

### Lo que acabas de ver

La cifra sola no dice cuánto vale: lo dice **la cifra y el lugar**. La primera posición desde la derecha cuenta unidades, la segunda grupos de diez, la tercera grupos de cien. A esa forma de escribir se le llama **notación posicional**, y a lo que aporta cada cifra, **valor posicional** [1].

| Número | Centenas (100) | Decenas (10) | Unidades (1) | Cuenta |
| --- | --- | --- | --- | --- |
| 37 | | 3 | 7 | $3 \cdot 10 + 7$ |
| 307 | 3 | 0 | 7 | $3 \cdot 100 + 0 \cdot 10 + 7$ |

El **0** de 307 marca que en esa posición no hay nada, y sostiene el lugar para que el 3 siga valiendo cien [1]. Sin él escribirías 37, otra cantidad.

## Hacer

### Ejemplo resuelto

$4\,052 = 4 \cdot 1000 + 0 \cdot 100 + 5 \cdot 10 + 2 \cdot 1$. Cada posición vale **diez veces** la de su derecha: 1, 10, 100, 1000. Esos números son las potencias de diez: $10^0, 10^1, 10^2, 10^3$.

### Ejercicio guiado

Escribe 2 806 como suma de cada cifra por su posición. ¿Qué pasa si quitas el 0?

> [!success]- Solución
> $2 \cdot 1000 + 8 \cdot 100 + 0 \cdot 10 + 6 \cdot 1$. Sin el 0 queda 286: el 2 baja de miles a centenas y el 8 de centenas a decenas.

### Ahora tú, en Python

Completa la función para que reciba las cifras de un número, de izquierda a derecha, y devuelva su valor. Pista: recorre las cifras y, en cada paso, multiplica lo que llevas por diez y suma la cifra nueva.

```python ejercicio
def valor(cifras):
    total = 0
    for c in cifras:
        total = total  # cambia esta línea
    return total
# --- pruebas
assert valor([3, 7]) == 37, "[3, 7] debe valer 37"
assert valor([3, 0, 7]) == 307, "[3, 0, 7] debe valer 307: el cero sostiene el lugar"
assert valor([0]) == 0, "[0] debe valer 0"
assert valor([4, 0, 5, 2]) == 4052, "[4, 0, 5, 2] debe valer 4052"
```

> [!success]- Solución
> `total = total * 10 + c`. Al leer `[3, 0, 7]`: 0 → 3 → 30 → 307. Multiplicar por diez desplaza todo lo anterior una posición a la izquierda.

> [!warning] Error frecuente: leer el 0 como «nada que importe»
> Parece razonable porque el 0 no aporta cantidad. Pero aporta **lugar**: 307 y 37 se distinguen solo por él. Caso que lo desmiente: quita los ceros de 1 000 000 y queda 1.

### Transferencia

Un reloj muestra 1:05:09 (horas, minutos, segundos). ¿Es notación posicional? ¿Cuánto vale cada posición en segundos?

> [!success]- Solución
> Sí, pero con grupos de 60 en lugar de 10: los segundos valen 1, los minutos 60 y las horas 3 600. Total: $1 \cdot 3600 + 5 \cdot 60 + 9 = 3909$ segundos.

## Profundizar

### Formalización

En base $b$, la secuencia de cifras $d_{n-1} \dots d_1 d_0$, con $0 \le d_i < b$, vale $\sum_{i=0}^{n-1} d_i \, b^{i}$ [1]. Cada posición es una potencia de la base. Con base 10 las cifras van de 0 a 9; con base 2, solo 0 y 1.

### Límites

No todos los sistemas son posicionales: en los números romanos, X vale diez esté donde esté, y por eso operar con ellos es incómodo. El cero como marcador de posición es lo que hace sencillas las cuentas por columnas [1].

### Dónde se usa

En toda la aritmética escrita, en el reloj (base 60), en el sistema binario de las computadoras (base 2) y en el hexadecimal (base 16) con que se escriben direcciones de memoria.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En la notación posicional, lo que vale cada cifra depende de su posición, y cada posición representa una potencia de la base [1]. La base es el número de cifras distintas: diez en el sistema decimal [1]. El cero marca que en una posición no hay unidades y resulta esencial para operar con facilidad [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Descomponer un número según sus posiciones y explicar el papel del cero.
- **Comprueba sin mirar.** ¿Cuánto vale el 6 en 60 512? Respuesta: 60 000.
- **Si fallaste.** Vuelve a la actividad 9 y agrupa fichas de diez en diez.
- **Para qué sirve lo siguiente.** El [[sistema-binario|Sistema binario]] es la misma idea con grupos de dos.

## Fuentes

1. [Wikipedia en español · «Notación posicional»](https://es.wikipedia.org/wiki/Notaci%C3%B3n_posicional) · CC BY-SA 4.0. Definición, base, papel del cero y ejemplo 5, 50, 500.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
