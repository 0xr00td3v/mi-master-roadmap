---
id: bit
titulo: Bit
aliases:
  - binario
  - bits
  - información
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere:
  - numero
recomienda:
  - logica
mecanismos:
  - puerta
problema: ¿Cuántas cosas distintas puedo distinguir con marcas de sí o no?
mecanismo: Un dígito binario distingue dos valores. Puede realizarse mediante estados físicos distinguibles.
prueba: ¿Cuántos bits hacen falta para dar 100 códigos distintos y por qué?
contraste: Ocho. Cada posición duplica las combinaciones.
nucleo: false
modulo: 1G
desarrollo: leccion
bases_propuestas:
  - dos-estados-distinguibles
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Bit

## Entender

### La situación

En la actividad 7 una marca podía significar «ya tiene taza» o «está esperando». En la 8 contaste cuántos mensajes salen con dos marcas. Ahora: con **tres** interruptores de luz, cada uno encendido o apagado, ¿cuántas combinaciones distintas puedes formar? ¿Y con diez?

> [!tip]- Pista
> Cada interruptor nuevo puede estar en dos posiciones por cada combinación que ya tenías.

### Lo que acabas de ver

Con uno hay 2 combinaciones; con dos, $2 \times 2 = 4$; con tres, 8; con diez, 1 024. Cada interruptor es la unidad mínima de información: algo que distingue **dos** posibilidades. Se le llama **bit**, de *binary digit* (dígito binario), y sus dos valores se escriben 0 y 1 [1]. Con $n$ bits hay $2^n$ combinaciones distintas [1].

| Bits | Combinaciones |
| --- | --- |
| 1 | 2 |
| 2 | 4 |
| 3 | 8 |
| 8 | 256 |

## Hacer

### Ejemplo resuelto

Un semáforo de tres luces (rojo, amarillo, verde), cada una encendida o apagada, puede mostrar $2^3 = 8$ patrones. En la calle se usan menos: cuántos patrones **caben** es una cosa, y cuáles **significan algo** es un acuerdo distinto, como en la actividad 7.

### Ejercicio guiado

¿Cuántos bits necesitas como mínimo para dar un código distinto a cada uno de 30 estudiantes?

> [!success]- Solución
> 5 bits: $2^4 = 16$ no alcanza y $2^5 = 32$ sí. Sobran dos códigos sin usar.

### Ahora tú, en Python

```python ejercicio
def bits_necesarios(n):
    # Menor cantidad de bits para dar un código distinto a n cosas (n >= 1).
    return 0
# --- pruebas
assert bits_necesarios(2) == 1, "2 cosas: basta 1 bit"
assert bits_necesarios(30) == 5, "30 estudiantes: 5 bits"
assert bits_necesarios(32) == 5, "frontera: 32 caben justo en 5 bits"
assert bits_necesarios(33) == 6, "33 ya necesitan 6"
assert bits_necesarios(1) == 0, "una sola cosa no necesita distinguir nada: 0 bits"
```

> [!success]- Solución
> ```python
> def bits_necesarios(n):
>     b = 0
>     while 2 ** b < n:
>         b = b + 1
>     return b
> ```
> El caso de 1 elemento da 0 bits: si solo hay una posibilidad, no hace falta información para saber cuál es.

> [!warning] Error frecuente: «8 bits valen hasta 256»
> Parece natural porque hay 256 combinaciones. Pero una de ellas es el 0, así que el mayor número sin signo es 255. Caso que lo desmiente: con 1 bit hay 2 combinaciones y el mayor número es 1.

### Transferencia

Un **byte** son 8 bits en casi todas las máquinas actuales; un **octeto** son siempre exactamente 8 [1]. ¿Cuántos valores distintos guarda un byte? ¿Y dos bytes juntos?

> [!success]- Solución
> 256 y $256 \times 256 = 65\,536$. Por eso un número de dos bytes sin signo llega hasta 65 535.

## Profundizar

### Formalización

Un bit es una variable que toma un valor de $\{0, 1\}$. Una secuencia de $n$ bits es un elemento de $\{0,1\}^n$, que tiene $2^n$ elementos. Para distinguir $N$ posibilidades hacen falta al menos $\lceil \log_2 N \rceil$ bits. Ese número reaparece en teoría de la información, búsqueda binaria y árboles.

### Límites

«Bit» tiene dos sentidos: una **cifra binaria** de un registro y una **cantidad de información**. Coinciden cuando las dos posibilidades son igual de probables; si una es mucho más probable, la cantidad de información media es menor. Esa precisión llega con la entropía de Shannon.

### Dónde se usa

En todo almacenamiento y transmisión: un bit puede ser una tensión alta o baja, un punto magnetizado en un sentido u otro, o un pulso de luz [1]. La capacidad de la memoria y la velocidad de una red se miden en bits y bytes.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un bit es un dígito binario, la unidad mínima de información, que toma uno de dos valores, 0 o 1 [1]. Con $n$ bits se representan $2^n$ valores distintos: 2 bits dan 4 y 8 bits dan 256 [1]. Un byte suele tener 8 bits, aunque históricamente varió, mientras que un octeto tiene siempre 8 [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Contar combinaciones de $n$ bits y calcular cuántos bits hacen falta para $N$ cosas.
- **Comprueba sin mirar.** ¿Cuántos bits para 100 códigos distintos? Respuesta: 7, porque $2^6 = 64 < 100 \le 128 = 2^7$.
- **Si fallaste.** Vuelve a las actividades 7 y 8.
- **Para qué sirve lo siguiente.** Con bits y [[valor-posicional|posiciones]] se escriben números: [[sistema-binario|Sistema binario]].

## Fuentes

1. [Wikipedia en español · «Bit»](https://es.wikipedia.org/wiki/Bit) · CC BY-SA 4.0. Definición, $2^n$ combinaciones, byte y octeto, analogía de la bombilla.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Dígito binario que puede valer cero o uno.
>
> **Ejemplo** · Tres bits admiten ocho patrones. Enuméralos. ¿Cuál es el mayor entero sin signo que representan?
>
> **Conecta** · [[byte|Byte]] · [[hexadecimal|Hexadecimal]] · [[endianness|Endianness]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Bit en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
