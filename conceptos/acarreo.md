---
id: acarreo
titulo: Acarreo
aliases:
  - carry
area: diseno-digital
temario:
  - cs-ar-logic
requiere:
  - sistema-binario
problema: ¿De dónde sale el grupo de ocho?
prueba: "En 3 bits, ¿cuánto dan 110 + 011 y cuál es el acarreo de salida?"
nucleo: false
modulo: "18"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Acarreo

## Entender

### La situación: tres tarjetas

Toma tres tarjetas. En la primera escribe **4**, en la segunda **2** y en la tercera **1**. Ponlas en fila: `4 2 1`. Cada tarjeta puede estar **boca arriba** (cuenta su número) o **boca abajo** (no cuenta). Escribe 1 si está boca arriba y 0 si está boca abajo.

| Tarjetas | Marcas | Cantidad |
| --- | --- | --- |
| ninguna | `000` | 0 |
| 1 | `001` | 1 |
| 2 | `010` | 2 |
| 2 y 1 | `011` | 3 |
| 4 | `100` | 4 |
| 4 y 1 | `101` | 5 |
| 4 y 2 | `110` | 6 |
| 4, 2 y 1 | `111` | 7 |

Antes de seguir, predice: **¿cómo escribes 8 con estas tres tarjetas?**

> [!tip]- Pista
> Suma una ficha a 7. La tarjeta del 1 ya está boca arriba: dos unos forman un grupo de dos.

### Lo que acabas de ver

No puedes. Con tres tarjetas hay $2 \times 2 \times 2 = 8$ combinaciones, y ya las usaste todas para el 0 al 7. Para escribir 8 hace falta **otra posición**, una tarjeta que valga 8.

Observa qué pasa al sumar 1 a 7 posición por posición, de derecha a izquierda, igual que en la suma decimal cuando $9 + 1$ forma una decena:

```
  1 1 1      ← lo que «llevas»
    1 1 1    (7)
  + 0 0 1    (1)
  -------
  1 0 0 0    (8)
```

En la posición del 1: $1 + 1 = 2$, que es un grupo de dos. Escribes 0 y **llevas 1** a la posición siguiente. Allí pasa lo mismo, y otra vez. Ese 1 que se lleva se llama **acarreo** [1]. Es el mismo «me llevo una» de la suma decimal, pero los grupos son de dos en lugar de diez.

## Hacer

### Ejemplo resuelto: 7 + 1 con tres y con cuatro bits

- **Con tres bits** solo hay sitio para tres posiciones. El resultado que cabe es `000` y el acarreo que sale por la izquierda **no tiene dónde guardarse**. Si un circuito de tres bits suma 7 + 1, obtiene `000` y una señal de acarreo de salida igual a 1.
- **Con cuatro bits** el acarreo sí tiene posición: el resultado es `1000`, que vale 8.

La cantidad de bits no cambia la aritmética, cambia **cuánto cabe**. Con $n$ bits caben los valores del 0 al $2^n - 1$.

### Ejercicio guiado

Suma `0101` (5) y `0011` (3) en cuatro bits. Anota el acarreo de cada columna.

> [!tip]- Pista
> Columna de la derecha: $1 + 1$. Luego no olvides sumar el acarreo que llega a la siguiente.

> [!success]- Solución
> ```
>   0 1 1 1     ← acarreos
>     0 1 0 1   (5)
>   + 0 0 1 1   (3)
>   ---------
>     1 0 0 0   (8)
> ```
> Columna 1: $1+1 = 2$ → escribe 0, lleva 1. Columna 2: $0+1+1 = 2$ → 0, lleva 1. Columna 3: $1+0+1 = 2$ → 0, lleva 1. Columna 4: $0+0+1 = 1$. No sale acarreo de la cuarta columna: el 8 cabe en cuatro bits.

### Ahora tú

En cuatro bits, ¿cuánto da `1111 + 0001`? ¿Sale acarreo de la cuarta columna?

> [!success]- Solución
> `0000`, con acarreo de salida 1. Con cuatro bits caben del 0 al 15; el 16 necesitaría una quinta posición.

### Transferencia: ¿y en C?

Si escribes este programa en C, ¿qué imprime?

```c
#include <stdio.h>

int main(void) {
    unsigned int x = 7;
    printf("%u\n", x + 1);
    printf("%u\n", (x + 1) & 7);
    return 0;
}
```

> [!success]- Solución
> Imprime `8` y luego `0`. Un `unsigned int` no tiene tres bits: en los sistemas habituales tiene al menos 16, normalmente 32. C no recorta una suma a tres bits porque tú pienses en tres tarjetas. La aritmética sin signo se hace módulo $2^n$, con $n$ el ancho del **tipo** [2][3]. Para imitar el modelo de tres bits hay que pedirlo explícitamente: `& 7` conserva los tres bits de la derecha (7 es `111`), y `% 8` da lo mismo.

> [!warning] Error frecuente: «en C, 7 + 1 en tres bits da 0»
> Parece razonable después del ejemplo de las tarjetas. Pero el modelo de tres posiciones es una idea, no un tipo de C. Incluso un `unsigned char` (8 bits) se amplía a `int` antes de sumar [4]: `unsigned char c = 255; c + 1` vale 256 en la expresión, y solo vuelve a 0 si lo guardas de nuevo en un `unsigned char`. Con los enteros **con signo** es peor: desbordarlos es comportamiento indefinido [4].

## Profundizar

### Formalización

Un número de $n$ bits $b_{n-1} \dots b_1 b_0$ vale $\sum_{i=0}^{n-1} b_i \, 2^i$. Al sumar dos de ellos columna a columna, en la columna $i$ entran $a_i$, $b_i$ y el acarreo $c_i$ (con $c_0 = 0$), y salen

$$s_i = (a_i + b_i + c_i) \bmod 2, \qquad c_{i+1} = \left\lfloor \frac{a_i + b_i + c_i}{2} \right\rfloor.$$

El resultado de $n$ bits es $(a + b) \bmod 2^n$, y $c_n$ indica si la suma verdadera no cabía. Un **sumador completo** es el circuito que calcula $s_i$ y $c_{i+1}$ para una columna; encadenar $n$ de ellos da un sumador de $n$ bits [1].

### Límites del modelo

- El acarreo de salida dice que una suma **sin signo** no cabe. Para números con signo en complemento a dos, la señal correcta de desbordamiento es otra.
- Encadenar sumadores hace que el acarreo tenga que «viajar» de la derecha a la izquierda. En circuitos rápidos se usan diseños que lo anticipan; lo verás en Arquitectura de computadores.

### Dónde se usa

Cada suma que hace un procesador pasa por un sumador. Los contadores, las direcciones de memoria y los relojes binarios dan la vuelta a cero cuando se acaba su ancho, y muchos errores de software vienen de olvidar ese límite.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Al sumar en binario, cuando una posición llega a dos se escribe 0 y se lleva 1 a la posición siguiente: ese 1 es el acarreo; el proyecto 2 de Nand2Tetris construye con puertas el circuito que lo calcula [1]. En C, la aritmética de los tipos sin signo se hace módulo $2^n$, con $n$ el número de bits del tipo: sumar uno al máximo da cero [2][3]. Los tipos más estrechos que `int` se amplían a `int` antes de operar, de modo que una suma no queda limitada al ancho del dato original [4].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Sumar en binario con acarreos, decir cuánto cabe en $n$ bits y distinguir el modelo de $n$ bits del tipo real de un lenguaje.
- **Comprueba sin mirar.** En 3 bits, ¿cuánto dan `110 + 011` y su acarreo de salida? Respuesta: `001` y acarreo 1, porque $6 + 3 = 9 = 8 + 1$.
- **Si fallaste.** Vuelve a la actividad 9 (escribir cantidades con dos símbolos) y repite la tabla de las tres tarjetas.
- **Para qué sirve lo siguiente.** Con el sumador completo construirás, en el módulo 18, la unidad que suma dentro de la CPU.

## Fuentes

1. [Nand2Tetris · Proyecto 2, «Boolean Arithmetic»](https://www.nand2tetris.org/project02) · en inglés. Sumadores medio y completo construidos con puertas.
2. [cppreference · C, «Arithmetic operators», apartado «Overflows»](https://en.cppreference.com/w/c/language/operator_arithmetic) · en inglés. La aritmética sin signo se hace módulo $2^n$.
3. [GNU C Language Intro and Reference · «Unsigned Overflow»](https://www.gnu.org/software/c-intro-and-ref/manual/html_node/Unsigned-Overflow.html) · en inglés. El resultado verdadero se trunca a los $n$ bits más bajos.
4. [GNU Autoconf · «Basics of Integer Overflow»](https://www.gnu.org/software/autoconf/manual/html_node/Integer-Overflow-Basics.html) · en inglés. Los tipos más estrechos que `int` se amplían a `int` antes de calcular, y el desbordamiento con signo es comportamiento indefinido.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Parte del resultado de una suma que se transmite a la posición de mayor peso siguiente.
>
> **Ejemplo** · En 0111 + 0001 el acarreo se propaga hasta producir 1000. ¿Sale un acarreo del cuarto [[bit|bit]]?
>
> **Conecta** · [[sumador-completo|Sumador completo]] · [[registro|Registro]] · [[hdl|HDL]]
>
> **Practica** · [[07 · Lógica digital]] · [[Glosario]]
>
> **Para ampliar** · [Nand2Tetris · aritmética booleana](https://www.nand2tetris.org/project02)
>
> ## Comprueba el contexto
>
> **Antes** · Tabla de verdad. Dibuja el lugar que ocupa Acarreo en el esquema del reto.
>
> > entradas → lógica combinacional → registro
>
> **Caso límite del reto** · Un sumador sin almacenamiento no recuerda la suma del ciclo anterior.
>
> **Pista histórica** · Shannon relacionó álgebra booleana y circuitos de relés en su artículo de 1938.
>
> [[Seminarios por área]]
