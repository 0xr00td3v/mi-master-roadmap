---
id: byte
titulo: Byte
aliases:
  - bytes
  - octeto
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere:
  - bit
mecanismos:
  - bit
problema: "¿Cuánto espacio reservo si tengo nueve respuestas de sí o no?"
mecanismo: En C un byte mide un char. En la mayoría de máquinas actuales equivale a ocho bits. Verifica CHAR_BIT.
prueba: "Calcula cuánto ocupan 17 marcas agrupadas de ocho en ocho y justifica el espacio que sobra."
contraste: 256. Interpretarlos como números o texto requiere una convención.
nucleo: false
modulo: 1G
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
desarrollo: leccion
---
# Byte

## Entender

### La situación

Al entrar en un museo te dan una tira de papel con ocho casillas. En cada una marcas si visitaste o no una sala. Hoy recorres un edificio con nueve salas y hay que registrar una respuesta para todas. **¿Cuántas tiras pides? ¿Cuántas casillas quedarán sin usar?**

> [!tip]- Pista
> Dibuja una tira completa y trata de colocar la respuesta de la última sala.

### Lo que acabas de ver

Necesitas dos tiras. Usas ocho casillas en la primera y una en la segunda. Quedan siete libres.

Cada casilla con dos posibilidades guarda un [[bit|bit]]. Un grupo de ocho bits se llama **octeto**. Al estudiar archivos y texto en esta lección, un **byte** equivale a un octeto [1]. En el lenguaje de programación C hay un matiz que veremos al final [2].

## Hacer

### Ejemplo resuelto

¿Cuántas marcas distintas caben en una tira completa? Distingue el número de preguntas del número de hojas de respuestas posibles.

| Casillas disponibles | Respuestas completas posibles |
| --- | --- |
| Una | `0` o `1` |
| Dos | `00`, `01`, `10` o `11` |
| Tres | Ocho combinaciones |
| Ocho | 256 combinaciones |

Cada casilla nueva duplica las combinaciones. Multiplicar ocho veces el factor 2 da 256. Si numeras las combinaciones desde cero, el último número es 255 [3]. Por ejemplo, `01000001` activa las tarjetas 64 y 1. Como cantidad vale 65. Para interpretarlo como respuesta del museo necesitas saber qué sala corresponde a cada posición.

### Ejercicio guiado

Guarda 17 respuestas en grupos de ocho, sin compartir un grupo con otra encuesta. ¿Qué queda disponible?

> [!tip]- Pista
> Calcula primero cuántas respuestas caben en dos grupos completos.

> [!success]- Solución
> Dos grupos guardan 16 respuestas. Para la restante necesitas un tercero. Hay 24 casillas en total y 24 menos 17 da 7 libres.

### Ahora tú

Programa cuántos octetos hacen falta para guardar n bits juntos. Recibes una cantidad entera. Si es menor que cero, devuelve `None` para señalar el dato imposible. En Python, `n // 8` cuenta grupos completos y `n % 8` cuenta lo que queda sin agrupar. `return` entrega la respuesta.

```python ejercicio
def octetos(n):
    # Calcula el mínimo de grupos que permite guardar todas las respuestas.
    return 0
# --- pruebas
assert octetos(1) == 1, "Una marca ya necesita espacio"
assert octetos(0) == 0, "Una encuesta vacía no ocupa casillas"
assert octetos(7) == octetos(8) == 1, "Ocho caben justo"
assert octetos(9) == 2, "La novena necesita otro grupo"
assert octetos(16) == 2, "No reserves un grupo vacío al final"
assert octetos(17) == 3, "No pierdas la última respuesta"
assert octetos(-1) is None, "No existen cantidades negativas de casillas"
```

> [!success]- Solución
> ```python
> def octetos(n):
>     if n < 0:
>         return None
>     completos = n // 8
>     if n % 8 == 0:
>         return completos
>     return completos + 1
> ```

> [!warning] Error frecuente
> **Usar 256 como valor máximo.** Hay 256 posibilidades, pero la primera ya representa el cero. El mayor valor es `11111111`, que vale 255. Para 256 hace falta escribir `100000000`, con nueve posiciones.

### Transferencia

Una lámpara tiene ocho interruptores. Una foto de sus posiciones se guarda como un octeto. ¿Alcanza un octeto para registrar también si está enchufada, aunque todos los interruptores puedan moverse libremente?

> [!success]- Solución
> No. Cada combinación de interruptores admite dos situaciones de conexión. Hace falta una novena marca y, si se guarda por separado en grupos completos, un segundo octeto.

## Profundizar

### Formalización

Llama n a la cantidad de bits, q al número de octetos que se llenan y r a la cantidad que queda fuera. Entonces `n = 8 × q + r`, donde r puede valer de 0 a 7. Si r vale cero, bastan q octetos. En cualquier otro caso hacen falta q más uno. Un grupo menos dejaría fuera al menos una respuesta.

### Límites

En C, un byte es una unidad de almacenamiento que puede identificarse mediante su propia dirección, como una casa por su número. El nombre `char` designa un tipo de dato que ocupa un byte. La medida `sizeof(char)` da 1 porque cuenta bytes. La constante `CHAR_BIT` indica cuántos bits contiene uno y debe ser al menos 8 [2]. Aquí la regla de las ocho casillas corresponde específicamente a octetos.

### Dónde se usa

Un dispositivo puede guardar las respuestas juntas para ahorrar espacio. Debe conservar también cuántas eran reales, o no podrá distinguir un «no» de una casilla de relleno.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> La guía de texto de Python usa bytes de ocho bits [1]. En C, la cantidad de bits por byte depende de la implementación y tiene un mínimo de ocho [2]. Con ocho posiciones binarias hay 256 combinaciones, numerables de 0 a 255 [3].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular espacio en octetos y distinguir cantidad de combinaciones de valor máximo.
- **Comprueba sin mirar.** ¿Cuántos octetos completos reservas para 25 bits? Cuatro, pues tres guardan solo 24.
- **Si fallaste.** Vuelve a la actividad 8 para contar combinaciones y dibuja las tiras para calcular espacio.
- **Para qué sirve lo siguiente.** [[utf-8|UTF-8]] permite calcular por qué dos textos con igual número de letras pueden ocupar cantidades distintas de bytes.

## Fuentes

1. [Python · Unicode guide, Encodings](https://docs.python.org/3/howto/unicode.html#encodings) · inglés. Consulté la representación en bytes de ocho bits.
2. [ISO/IEC JTC1/SC22/WG14 · N1570, borrador de C11, §§3.6, 5.2.4.2.1 y 6.5.3.4](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · inglés. Leí la definición de byte, el límite mínimo de CHAR_BIT y el tamaño de char.
3. [Steve Ward · Information, §3.2.1.1 Binary Integers](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté el intervalo de números sin signo representable con una cantidad fija de bits.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Unidad mínima direccionable en C. Ocupa lo mismo que un char y contiene CHAR_BIT [[bit|bits]].
>
> **Ejemplo** · Si CHAR_BIT vale 8, un byte tiene 256 patrones. ¿Por qué el entero 256 ya necesita más espacio?
>
> **Conecta** · [[bit|Bit]] · [[hexadecimal|Hexadecimal]] · [[endianness|Endianness]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Byte en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
