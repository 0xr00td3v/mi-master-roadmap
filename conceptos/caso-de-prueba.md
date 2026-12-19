---
id: caso-de-prueba
titulo: Caso de prueba
requiere:
  - especificacion-por-ejemplos
problema: ¿Cómo sé que mi regla sigue bien después de cambiarla?
prueba: "Escribe tres casos de prueba para valor_absoluto, incluida la frontera."
modulo: 1J
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Caso de prueba

## Entender

### La situación

En la actividad 12 tu regla funcionaba con 4 personas y 3 tazas, pero fallaba con 4 personas y 9 tazas. Probar «el caso de siempre» no bastaba. Encontraste el error probando a propósito **cero**, **igualdad**, **falta** y **exceso**.

Antes de seguir, piensa: **si mañana cambias la regla, ¿cómo sabrás en un segundo que no rompiste ninguno de esos casos?**

### Lo que acabas de ver

Escribiendo cada caso **con su resultado esperado** y comprobándolos todos automáticamente. Cada pareja «entrada → salida esperada» es un **caso de prueba**. Un conjunto de casos que se ejecuta solo protege tu regla cada vez que la cambias.

| Caso | personas | tazas | faltan (esperado) | Por qué está |
| --- | --- | --- | --- | --- |
| falta | 4 | 3 | 1 | el caso normal |
| exceso | 4 | 9 | 0 | aquí falló la primera regla |
| igualdad | 5 | 5 | 0 | frontera |
| cero | 0 | 3 | 0 | nadie en la mesa |

## Hacer

### Ejemplo resuelto: `assert`

En Python, `assert condición, "mensaje"` no hace nada si la condición es verdadera y se detiene con un `AssertionError` y tu mensaje si es falsa [1]:

```python ejecutable
def faltan(personas, tazas):
    return personas - tazas          # la regla de la actividad 11

assert faltan(4, 3) == 1, "falta: 4 y 3"
assert faltan(4, 9) == 0, "exceso: 4 y 9"
assert faltan(5, 5) == 0, "igualdad: 5 y 5"
print("todas pasan")
```

Ejecútalo: la segunda prueba falla y te dice cuál. Corrige la regla en el recuadro y vuelve a ejecutar hasta ver «todas pasan».

### Ejercicio guiado: escribe tú las pruebas

Esta función debería devolver el **mayor** de tres números, pero tiene un error. Escribe pruebas que lo encuentren y luego corrígela.

```python ejecutable
def mayor(a, b, c):
    if a > b and a > c:
        return a
    if b > a and b > c:
        return b
    return c

assert mayor(1, 2, 3) == 3
# añade aquí casos con números repetidos
print("pasan las pruebas escritas")
```

> [!success]- Solución
> `mayor(5, 5, 1)` devuelve 1: con `a == b`, ninguna comparación estricta es verdadera y se llega a `return c`. La prueba `assert mayor(5, 5, 1) == 5` lo detecta. Una corrección es usar `>=`; otra, `return max(a, b, c)`.

> [!warning] Error frecuente: probar solo lo que ya sabes que funciona
> Parece suficiente porque «el programa da bien». Pero los errores viven en los bordes: vacío, cero, iguales, máximo y negativos. Caso que lo desmiente: el `mayor` de arriba pasa todas las pruebas con números distintos.

### Ahora tú

Escribe `es_bisiesto(año)`. Un año es bisiesto si es divisible entre 4, salvo los divisibles entre 100, que solo lo son si también son divisibles entre 400. Las pruebas ya están escritas: elige tus propios casos para pensar antes de mirarlas.

```python ejercicio
def es_bisiesto(año):
    return False
# --- pruebas
assert es_bisiesto(2024) == True, "2024 es divisible entre 4: bisiesto"
assert es_bisiesto(2023) == False, "2023 no es divisible entre 4"
assert es_bisiesto(1900) == False, "1900 es divisible entre 100 y no entre 400: no es bisiesto"
assert es_bisiesto(2000) == True, "2000 es divisible entre 400: bisiesto"
```

> [!success]- Solución
> `return año % 4 == 0 and (año % 100 != 0 or año % 400 == 0)`. Los cuatro casos cubren las cuatro ramas de la regla: cada una necesita su prueba.

### Transferencia

Para una función que busca una palabra en una lista, ¿qué casos de prueba escribirías antes de programarla?

> [!success]- Una respuesta
> Lista vacía, palabra al principio, al final, ausente, repetida y diferencias de mayúsculas. Escribirlos antes te obliga a decidir qué **debería** pasar en cada uno, y eso es parte del diseño.

## Profundizar

### Formalización

Un caso de prueba es una pareja (entrada, resultado esperado). Una prueba **pasa** si la función devuelve el esperado. Las pruebas pueden **mostrar** que hay errores, pero no que no los haya: para eso hace falta una [[demostracion-por-casos|demostración]] o comprobar todas las entradas posibles. Elegir casos en las **fronteras** entre los grupos de entradas que se tratan distinto es la técnica de las clases de equivalencia y valores límite.

### Límites

`assert` se desactiva si Python se ejecuta con la opción `-O` [1]. Por eso sirve para pruebas y comprobaciones internas, no para validar datos de usuarios en un programa real.

### Dónde se usa

Todo software serio tiene una batería de pruebas que se ejecuta con cada cambio. Este mismo Atlas comprueba sus fichas, su grafo y su web con más de cincuenta pruebas antes de cada subida.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> La instrucción `assert expresión` lanza `AssertionError` si la expresión es falsa; con una segunda expresión, esta se usa como mensaje del error [1]. Las aserciones se omiten cuando Python se ejecuta con optimización (`-O`) [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Escribir casos de prueba con resultado esperado, elegir fronteras y leer qué prueba falla.
- **Comprueba sin mirar.** Escribe tres pruebas para `valor_absoluto(x)`. Una respuesta: 5 → 5, −5 → 5 y 0 → 0.
- **Si fallaste.** Vuelve a la actividad 12.
- **Para qué sirve lo siguiente.** Escribir las pruebas **antes** del código es la base de «Diseñar antes de programar» (módulo 1J).

## Fuentes

1. [Python 3 · Referencia del lenguaje, §7.3 «The assert statement»](https://docs.python.org/3/reference/simple_stmts.html#the-assert-statement) · documentación oficial, en inglés.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
