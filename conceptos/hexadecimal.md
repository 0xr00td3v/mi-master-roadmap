---
id: hexadecimal
titulo: Hexadecimal
aliases:
  - hex
  - hexadecimales
area: arquitectura-de-computadores
temario:
  - cs-ar-representation
requiere:
  - conversion-entre-bases
prueba: "Traduce 10100101 a dos cifras, recupera las luces y justifica por qué cada cifra representa cuatro posiciones."
nucleo: false
modulo: 1G
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo copio ocho luces encendidas o apagadas usando solo dos signos?"
desarrollo: leccion
---
# Hexadecimal

## Entender

### La situación

Tienes que leer por teléfono el estado de ocho luces. Ves `10100101`, donde 1 significa encendida. Quieres usar una marca por cada grupo de cuatro. **¿Bastan las diez cifras habituales para nombrar todos los grupos posibles?** Prueba con el grupo que tiene todas las luces encendidas.

> [!tip]- Pista
> Cada vez que añades una luz puedes duplicar la lista de dibujos, una vez con esa luz apagada y otra con ella encendida.

### Lo que acabas de ver

Cuatro luces dan 2 × 2 × 2 × 2 = 16 dibujos. Los numeramos del cero al quince. Después del 9 faltan seis signos. Usamos A, B, C, D, E y F. Esta escritura que agrupa de dieciséis en dieciséis se llama **hexadecimal** [1].

| Luces | Valor | Cifra | Luces | Valor | Cifra |
| --- | --- | --- | --- | --- | --- |
| 0000 | 0 | 0 | 1000 | 8 | 8 |
| 0001 | 1 | 1 | 1001 | 9 | 9 |
| 0010 | 2 | 2 | 1010 | 10 | A |
| 0011 | 3 | 3 | 1011 | 11 | B |
| 0100 | 4 | 4 | 1100 | 12 | C |
| 0101 | 5 | 5 | 1101 | 13 | D |
| 0110 | 6 | 6 | 1110 | 14 | E |
| 0111 | 7 | 7 | 1111 | 15 | F |

## Hacer

### Ejemplo resuelto

Separa `1010 | 0101`. En cada mitad, de izquierda a derecha, las tarjetas valen 8, 4, 2 y 1.

1. `1010` vale 8 + 2 = 10. Busca A.
2. `0101` vale 4 + 1 = 5. Escribe 5.
3. Envía `A5`. Al leerlo en la tabla, la otra persona recupera `1010` y `0101`.
4. Comprueba la cantidad. La A cuenta diez grupos de dieciséis y el 5 añade cinco unidades. En total, 10 × 16 + 5 = 165.

En programas se antepone a menudo `0x` para advertir que las cifras siguientes están en base dieciséis [1]. Por eso `0x10` vale dieciséis.

### Ejercicio guiado

Un equipo muestra `2D`. ¿Qué luces debes encender? ¿Qué cantidad representan si se leen juntas como un número sin signo?

> [!tip]- Pista
> Recupera cuatro lugares por cada cifra, incluso si empiezan por cero.

> [!success]- Solución
> El 2 da `0010`. D indica trece, que se forma con 8 + 4 + 1, es decir, `1101`. Juntas dan `00101101` y su valor es 2 × 16 + 13 = 45.

### Ahora tú

Escribe un octeto con exactamente dos cifras en mayúsculas. Recibes un entero. Devuelve `None` si no cabe entre 0 y 255. En Python `n // 16` cuenta grupos completos y `n % 16` cuenta las unidades sueltas. Para elegir un signo de un texto usa corchetes. En `cifras[0]` se elige el primero. Une los dos signos con `+`.

```python ejercicio
def dos_cifras(n):
    cifras = "0123456789ABCDEF"
    return ""
# --- pruebas
assert dos_cifras(0) == "00", "Conserva las dos posiciones"
assert dos_cifras(15) == "0F", "Quince aún no llena un grupo"
assert dos_cifras(16) == "10", "Primer grupo completo"
assert dos_cifras(165) == "A5", "Respeta el orden de las mitades"
assert dos_cifras(255) == "FF", "El máximo cabe justo"
assert dos_cifras(256) is None, "Se necesitarían tres cifras"
assert dos_cifras(-1) is None, "Aquí se leen cantidades sin signo"
```

> [!success]- Solución
> ```python
> def dos_cifras(n):
>     if n < 0 or n > 255:
>         return None
>     cifras = "0123456789ABCDEF"
>     return cifras[n // 16] + cifras[n % 16]
> ```

> [!warning] Error frecuente
> **Olvidar los ceros de cada mitad.** Para `10` podrías anotar `1` seguido de `0`. Eso da `10` en binario, que vale dos. Las dos mitades completas son `0001 | 0000`, que juntas valen dieciséis.

### Transferencia

Un visor de archivos muestra el octeto `41` en hexadecimal. En una tabla de texto, la A tiene asignado el número 65. ¿Es posible que el visor esté mostrando esa letra?

> [!success]- Solución
> Sí. Calcula 4 × 16 + 1 = 65. En UTF-8 ese octeto representa A [2]. El mismo octeto podría ser una medida en un archivo que guardara temperaturas. Necesitas saber cómo se interpreta el archivo.

## Profundizar

### Formalización

Si a y b son los valores de dos cifras, cada uno entre 0 y 15, el número es `16 × a + b`. Al dividir entre 16 se recuperan a como cantidad de grupos y b como resto. Como 16 es el número exacto de dibujos de cuatro bits, esta separación conserva las dos mitades [1].

### Límites

Dos cifras describen ocho bits. Si escribes esas cifras como texto, cada una ocupa su propio byte en UTF-8 [2]. El dato original cabía en un solo octeto. Acortar la escritura en papel no equivale a comprimir un archivo.

### Dónde se usa

Un visor permite comparar dos archivos byte a byte. Si una cifra cambia, la tabla indica qué grupo de cuatro bits merece revisión.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> La base dieciséis usa las cifras del 0 al 9 y de la A a la F. Cada cifra representa exactamente cuatro bits [1]. UTF-8 conserva en un byte los signos básicos del código ASCII, el acuerdo que incluye esas letras y dígitos [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Leer y escribir octetos sin perder posiciones.
- **Comprueba sin mirar.** ¿Cuánto vale `FF`? 15 × 16 + 15 = 255.
- **Si fallaste.** Repite [[conversion-entre-bases|Conversión entre bases]] con grupos de cuatro tarjetas.
- **Para qué sirve lo siguiente.** [[complemento-a-dos|Complemento a dos]] explica cómo cambia la interpretación de las mismas luces al admitir números negativos.

## Fuentes

1. [Steve Ward · Information, §3.2.1.1 Binary Integers](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté el paso entre grupos de cuatro bits y base dieciséis y la indicación de la base.
2. [Python · Unicode guide, Encodings](https://docs.python.org/3/howto/unicode.html#encodings) · inglés. Consulté la regla para posiciones menores que 128. Comprobé la A en Python.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Sistema de numeración de base 16. Cada dígito representa cuatro [[bit|bits]].
>
> **Ejemplo** · 0x2A vale 2 × 16 + 10 = 42. ¿Cómo se escribe 255?
>
> **Conecta** · [[bit|Bit]] · [[byte|Byte]] · [[endianness|Endianness]]
>
> **Practica** · [[03 · Bytes y representación]] · [[Glosario]]
>
> **Para ampliar** · [C11 N1570 §6.2.6.1 y §6.5 p7](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Potencias de dos y división entera. Dibuja el lugar que ocupa Hexadecimal en el esquema del reto.
>
> > valor → grupos de bits → bytes en memoria
>
> **Caso límite del reto** · Un valor con todos los bytes iguales no permite distinguir el orden de almacenamiento.
>
> **Pista histórica** · En On Holy Wars and a Plea for Peace (1980), Danny Cohen popularizó la terminología de los órdenes de bytes.
>
> [[Seminarios por área]]
