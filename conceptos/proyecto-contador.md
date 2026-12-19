---
id: proyecto-contador
titulo: "Proyecto: un contador"
requiere:
  - asignacion
  - bucle
  - caso-de-prueba
  - sistema-binario
problema: "¿Puedo describir el mismo contador en papel, en una tabla y en un programa?"
prueba: "Con cuatro casillas, ¿qué muestra la pantalla tras 20 personas y por qué?"
modulo: 1J
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Proyecto: un contador

Este es el **proyecto de salida del ciclo básico**: construir un contador y expresar el mismo comportamiento de tres maneras, en papel, en una tabla y en un programa probado. Si puedes hacerlo y explicar por qué las tres dicen lo mismo, ya manejas estado, repetición, representación binaria y pruebas.

## Entender

### La situación

Un torniquete cuenta personas, pero su pantalla solo tiene **tres casillas binarias**, como las tres tarjetas de 4, 2 y 1. Cada persona que pasa suma uno. Cuando la pantalla está en `111` y pasa otra persona, vuelve a `000` y se enciende una luz de **vuelta completa**.

Antes de seguir, responde: **¿qué número muestra la pantalla después de que pasen 10 personas, empezando en `000`?**

> [!tip]- Pista
> Con tres casillas caben del 0 al 7. ¿Cuántas vueltas completas da antes de llegar a 10?

### Lo que vas a construir

Pasan 8 personas: vuelve a `000` con una vuelta completa. Pasan 2 más: `010`. El contador guarda un **estado** (el número de la pantalla), cambia con cada **evento** (una persona) y tiene un **límite** (tres bits). Lo vas a describir tres veces:

1. **En papel:** un dibujo de los ocho estados en círculo, con flechas «+1».
2. **En una tabla:** estado actual, evento, estado siguiente y luz de vuelta.
3. **En un programa:** una función con pruebas.

## Hacer

### Parte 1 · En papel

Dibuja los ocho estados `000`, `001`, …, `111` en círculo y une cada uno con el siguiente mediante una flecha «+1». La flecha que sale de `111` llega a `000`: márcala con la luz de vuelta. Comprueba en el dibujo tu respuesta para 10 personas.

### Parte 2 · En una tabla

Completa la tabla para los ocho estados.

| Estado | Pasa una persona → | Luz de vuelta |
| --- | --- | --- |
| `000` | `001` | no |
| `001` | `010` | no |
| … | … | … |
| `111` | `000` | sí |

> [!success]- Comprobación
> Cada fila suma uno en [[sistema-binario|binario]] con su [[acarreo|acarreo]]. Solo la última produce un acarreo que no cabe en tres casillas: esa es la luz.

### Parte 3 · En un programa con pruebas

Escribe `siguiente(estado)` que reciba el número de la pantalla (0 a 7) y devuelva **dos valores**: el estado nuevo y si se encendió la luz. Luego `tras(n)`, que diga qué muestra la pantalla tras `n` personas desde 0, usando un [[bucle|bucle]].

```python ejercicio
def siguiente(estado):
    # devuelve (estado_nuevo, vuelta) con vuelta True o False
    return estado, False

def tras(n):
    estado = 0
    # un bucle que llame a siguiente n veces
    return estado
# --- pruebas
assert siguiente(0) == (1, False), "de 000 pasa a 001 sin luz"
assert siguiente(6) == (7, False), "de 110 pasa a 111 sin luz"
assert siguiente(7) == (0, True), "de 111 vuelve a 000 y se enciende la luz"
assert tras(0) == 0, "sin personas, la pantalla sigue en 000"
assert tras(10) == 2, "tras 10 personas muestra 010"
assert tras(16) == 0, "tras 16 personas, dos vueltas completas"
assert all(0 <= tras(k) <= 7 for k in range(100)), "la pantalla nunca sale de 0 a 7"
```

> [!success]- Una solución
> ```python
> def siguiente(estado):
>     if estado == 7:
>         return 0, True
>     return estado + 1, False
>
> def tras(n):
>     estado = 0
>     for _ in range(n):
>         estado, _vuelta = siguiente(estado)
>     return estado
> ```
> Fíjate en que `tras(n)` siempre coincide con `n % 8`: es la aritmética módulo $2^3$ de la lección de acarreo.

> [!warning] Error frecuente: confiar en que el lenguaje «sabe» que son tres bits
> Escribir `estado = estado + 1` sin el `if` deja que el contador llegue a 8, 9, 10… Python no limita los enteros a tres bits, y C tampoco limita un `unsigned int`. El límite es una decisión de diseño y hay que programarlo.

### Defensa

Explica por escrito, en Obsidian o en papel, en no más de media página:

- por qué tu dibujo, tu tabla y tu programa describen el **mismo** comportamiento;
- qué prueba detectaría el error frecuente de arriba;
- qué cambiaría si la pantalla tuviera **cuatro** casillas.

Cuando tengas la defensa, regístrala: `python3 estudio.py listo proyecto-contador "Cuaderno p. X: dibujo, tabla, programa y defensa"`.

## Profundizar

### Formalización

El contador es una **máquina de estados**: un conjunto finito de estados $\{0, \dots, 7\}$, una entrada (pasa una persona) y una función de transición $\delta(s) = (s + 1) \bmod 8$, con una salida (la luz) que vale 1 solo en la transición $7 \to 0$. Tras $n$ eventos desde 0, el estado es $n \bmod 8$; se demuestra por inducción sobre $n$.

### Variante en C (opcional)

```c
#include <stdio.h>

int main(void) {
    unsigned int estado = 0;
    for (int i = 0; i < 10; i++) {
        estado = (estado + 1) & 7;   /* & 7 conserva tres bits */
    }
    printf("%u\n", estado);          /* 2 */
    return 0;
}
```

### Dónde se usa

Contadores de programa, relojes, temporizadores de microcontroladores y números de secuencia en redes, que también dan la vuelta y obligan a comparar con cuidado.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Este proyecto reúne lo visto en las lecciones de [[asignacion|asignación]], [[bucle|bucle]], [[caso-de-prueba|caso de prueba]], [[sistema-binario|sistema binario]] y [[acarreo|acarreo]]. Las fuentes de esas lecciones sostienen cada pieza: la escritura binaria y su valor [1], y la aritmética módulo $2^n$ de los tipos sin signo de C [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Criterio de salida del ciclo básico.** Dibujo, tabla y programa coinciden; las pruebas pasan; la defensa explica la equivalencia y el límite de tres bits.
- **Comprueba sin mirar.** Con cuatro casillas, ¿qué muestra la pantalla tras 20 personas? Respuesta: `0100` (4), porque $20 \bmod 16 = 4$.
- **Si fallaste.** Repasa [[acarreo|Acarreo]] (el límite), [[bucle|Bucle]] (la repetición) y [[caso-de-prueba|Caso de prueba]].
- **Para qué sirve lo siguiente.** La misma máquina de estados, construida con puertas y biestables, es un contador hardware: la verás en «La máquina del bit a la CPU».

## Fuentes

1. [Wikipedia en español · «Sistema binario»](https://es.wikipedia.org/wiki/Sistema_binario) · CC BY-SA 4.0.
2. [cppreference · C, «Arithmetic operators», apartado «Overflows»](https://en.cppreference.com/w/c/language/operator_arithmetic) · en inglés.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
