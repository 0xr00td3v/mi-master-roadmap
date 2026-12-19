---
id: asignacion
titulo: Asignación
requiere:
  - expresion
problema: ¿Qué significa guardar un valor con un nombre?
prueba: "Tras n = 5, n = n - 2 y n = n * n, ¿cuánto vale n?"
modulo: "19"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Asignación

## Entender

### La situación

En una pizarra escribes «tazas: 3». Llega alguien con dos tazas más. Borras el 3 y escribes 5. La etiqueta «tazas» sigue igual; lo que cambió es el número que tiene al lado.

Antes de seguir, predice: si en Python escribes `tazas = 3` y en la línea siguiente `tazas = tazas + 2`, **¿cuánto vale `tazas` al final?** ¿Tiene sentido matemático `tazas = tazas + 2`?

> [!tip]- Pista
> Lee el signo `=` como «guarda en», no como «es igual a».

### Lo que acabas de ver

Vale 5. Como ecuación, $x = x + 2$ no tendría solución. Pero en Python `=` no compara: **calcula lo de la derecha y guarda el resultado con el nombre de la izquierda** [1]. A esa instrucción se le llama **asignación**, y al nombre con un valor guardado, **variable**.

| Línea | Qué se calcula | `tazas` después |
| --- | --- | --- |
| `tazas = 3` | 3 | 3 |
| `tazas = tazas + 2` | 3 + 2 = 5 | 5 |

## Hacer

### Ejemplo resuelto: traza

```python ejecutable
personas = 4
tazas = 3
faltan = personas - tazas
tazas = tazas + 2
print(faltan, tazas)
```

Imprime `1 5`. Fíjate: `faltan` vale 1 y **no cambia** cuando después cambias `tazas`. La asignación guarda un **valor calculado en ese momento**, no una fórmula que se recalcula sola.

Usar un nombre que todavía no tiene valor produce un error, `NameError` [1]. Prueba a borrar la primera línea y ejecuta.

### Ejercicio guiado: intercambiar

Tienes `a = 1` y `b = 2`. Quieres que `a` valga 2 y `b` valga 1. ¿Por qué falla `a = b` seguido de `b = a`?

> [!success]- Solución
> Tras `a = b`, las dos valen 2: el 1 se perdió. Hace falta guardarlo antes: `aux = a`, luego `a = b` y `b = aux`. Python también permite `a, b = b, a` en una sola línea.

```python ejercicio
a = 1
b = 2
# intercambia a y b
# --- pruebas
assert a == 2, "a debe valer 2"
assert b == 1, "b debe valer 1"
```

> [!warning] Error frecuente: leer `=` como igualdad
> Parece razonable porque es el mismo símbolo de matemáticas. Pero `x = x + 1` es perfectamente válido en Python y significa «aumenta x en uno». Para **comparar** se usa `==`. Caso que lo desmiente: `3 = x` es un error en Python, porque a la izquierda solo puede haber un nombre.

### Ahora tú: predice antes de ejecutar

```python ejecutable
x = 10
y = x
x = x * 2
print(x, y)
```

> [!success]- Solución
> `20 10`. `y = x` copió el valor 10 en ese momento; cambiar `x` después no afecta a `y`.

### Transferencia

Un contador de visitas empieza en 0 y suma 1 cada vez que alguien entra. Escribe las asignaciones para tres visitas y muestra el total.

> [!success]- Solución
> `visitas = 0` y después tres veces `visitas = visitas + 1`, que también se escribe `visitas += 1`. Al final, `print(visitas)` muestra 3. Este patrón es la base del proyecto contador del ciclo básico.

## Profundizar

### Formalización

El **estado** de un programa es el conjunto de nombres con sus valores en un momento dado. Cada asignación produce un estado nuevo: evalúa la expresión con el estado actual y cambia el valor de un solo nombre. Una **traza** es la lista de estados, línea a línea.

### Límites

En Python, una variable es un nombre que apunta a un objeto. Con números y textos no se nota, pero con listas sí: tras `b = a` siendo `a` una lista, cambiar `a` con `a.append(4)` también cambia `b`, porque los dos nombres apuntan a la misma lista. Lo verás con más detalle en estructuras de datos y en los punteros de C.

### Dónde se usa

En todo programa con estado: contadores, acumuladores, posición de un personaje, saldo de una cuenta. En C, además, cada variable tiene un tipo fijo y un lugar en memoria.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En Python, el signo igual (`=`) asigna un valor a una variable [1]. Si se intenta usar una variable que no tiene valor asignado, Python da un error `NameError` [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Hacer la traza de un programa con asignaciones y distinguir `=` de `==`.
- **Comprueba sin mirar.** Tras `n = 5`, `n = n - 2` y `n = n * n`, ¿cuánto vale `n`? Respuesta: 9.
- **Si fallaste.** Vuelve a la actividad 11 y haz la traza en papel, una línea cada vez.
- **Para qué sirve lo siguiente.** Con asignación y [[bucle|bucles]] construyes acumuladores y contadores.

## Fuentes

1. [Python 3 · Tutorial, §3.1.1 «Numbers»](https://docs.python.org/3/tutorial/introduction.html#numbers) · documentación oficial, en inglés. Asignación con `=` y `NameError`.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
