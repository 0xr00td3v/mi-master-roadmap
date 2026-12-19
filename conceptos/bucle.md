---
id: bucle
titulo: Bucle
aliases:
  - loop
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere:
  - algoritmo
problema: ¿Cómo repito pasos sin seguir para siempre?
prueba: "Escribe un bucle, di qué cantidad disminuye en cada vuelta y por qué termina."
nucleo: false
modulo: "19"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Bucle

## Entender

### La situación

Repartes tazas una por una: das una, miras si quedan tazas y personas sin taza, y si sí, das otra. En la actividad 5 viste el peligro: si nunca compruebas cuándo parar, **sigues para siempre**.

Antes de seguir, escribe en papel los pasos del reparto con las palabras **mientras** y **parar**.

### Lo que acabas de ver

«**Mientras** queden tazas y personas sin taza, da una taza y cuenta un reparto». Hay tres piezas: una **condición** que se revisa antes de cada vuelta, unos **pasos** que se repiten y un **cambio** que acerca el final. Si falta el cambio, la condición nunca se vuelve falsa y el reparto no termina. Esa repetición controlada se llama **bucle**.

## Hacer

### Ejemplo resuelto: `while`

```python ejecutable
tazas = 3
sin_taza = 4
repartos = 0
while tazas > 0 and sin_taza > 0:
    tazas = tazas - 1
    sin_taza = sin_taza - 1
    repartos = repartos + 1
print("repartos:", repartos, "· quedan sin taza:", sin_taza)
```

El bucle `while` se repite **mientras** la condición siga siendo verdadera; el cuerpo es lo que va sangrado [1]. Cada vuelta resta una taza: ese es el **cambio** que garantiza el final.

### `for`: una vuelta por cada elemento

Cuando ya tienes la lista de cosas que recorrer, `for` hace una vuelta por elemento, en orden [2]:

```python ejecutable
personas = ["Ana", "Luis", "Sol", "Leo"]
for nombre in personas:
    print("taza para", nombre)
```

`range(n)` produce los números del 0 al n − 1; el final nunca se incluye [2].

### Ejercicio guiado

Escribe `suma_hasta(n)`, que devuelva $1 + 2 + \dots + n$ con un bucle.

```python ejercicio
def suma_hasta(n):
    total = 0
    # tu bucle aquí
    return total
# --- pruebas
assert suma_hasta(4) == 10, "1+2+3+4 = 10"
assert suma_hasta(1) == 1, "solo el 1"
assert suma_hasta(0) == 0, "con 0 no se suma nada"
assert suma_hasta(100) == 5050, "1+...+100 = 5050"
```

> [!success]- Solución
> `for i in range(1, n + 1): total = total + i`. Con `range(1, n)` faltaría el propio n: el final de `range` no se incluye [2].

> [!warning] Error frecuente: el bucle que no cambia nada
> `while tazas > 0: print("reparto")` parece correcto porque la condición es razonable. Pero `tazas` nunca cambia y el bucle no termina. Pruébalo en el recuadro de arriba quitando `tazas = tazas - 1`: Atlas lo detendrá a los pocos segundos.

### Ahora tú

Escribe `cuenta_pares(lista)`, que devuelva cuántos números pares hay en una lista.

```python ejercicio
def cuenta_pares(lista):
    return 0
# --- pruebas
assert cuenta_pares([1, 2, 3, 4]) == 2, "[1, 2, 3, 4] tiene 2 pares"
assert cuenta_pares([]) == 0, "lista vacía: 0"
assert cuenta_pares([0, -2, 7]) == 2, "0 y -2 son pares"
```

> [!success]- Solución
> Recorre con `for x in lista:` y suma 1 cuando `x % 2 == 0`. El 0 y los negativos también se prueban porque son casos donde una regla apresurada suele fallar.

### Transferencia

¿Cuántas veces hay que doblar por la mitad una cantidad de 1 000 para que baje de 1? Escribe un bucle `while` que lo cuente.

> [!success]- Solución
> Mientras `x >= 1`, haz `x = x / 2` y suma uno al contador. Sale 10, porque $2^{10} = 1024 > 1000$. Aquí no sabías de antemano cuántas vueltas habría: por eso `while` y no `for`.

## Profundizar

### Formalización

Un bucle `while C: S` repite S mientras C sea verdadera. Para saber que **termina**, busca una cantidad entera no negativa que **disminuya** en cada vuelta (aquí, `tazas`). Para saber que es **correcto**, busca un **invariante**: algo que sea cierto antes y después de cada vuelta. En el reparto: `repartos + tazas` siempre vale 3.

### Límites

No existe un método general que decida, para cualquier programa, si un bucle terminará. Es el problema de la parada, que verás en Teoría de la computación. Por eso conviene diseñar cada bucle con su cantidad que disminuye a la vista.

### Dónde se usa

Recorrer datos, repetir hasta que algo converja, esperar eventos (un videojuego es un bucle que dibuja una y otra vez). En C, los mismos bucles se escriben con `for` y `while`.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un bucle `while` se ejecuta mientras su condición siga siendo verdadera; en Python el cuerpo se agrupa por sangría [1]. La instrucción `for` recorre los elementos de una secuencia en el orden en que aparecen [2]. `range()` genera progresiones aritméticas cuyo final nunca se incluye, y `break` sale del bucle más interno [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Escribir bucles `while` y `for`, explicar por qué terminan y probar los casos vacío y frontera.
- **Comprueba sin mirar.** ¿Cuántas veces imprime `for i in range(2, 6): print(i)`? Respuesta: cuatro (2, 3, 4 y 5).
- **Si fallaste.** Vuelve a la actividad 5.
- **Para qué sirve lo siguiente.** Con bucles y funciones puedes probar tu regla con muchos casos: [[caso-de-prueba|Caso de prueba]].

## Fuentes

1. [Python 3 · Tutorial, §3.2 «First Steps Towards Programming»](https://docs.python.org/3/tutorial/introduction.html#first-steps-towards-programming) · documentación oficial, en inglés. `while` y sangría.
2. [Python 3 · Tutorial, §4.2 «for Statements», §4.3 «The range() Function» y `break`](https://docs.python.org/3/tutorial/controlflow.html#for-statements) · documentación oficial, en inglés.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Estructura que repite un bloque bajo una condición o recorre una colección.
>
> **Ejemplo** · En un for de C se comprueba la condición antes del cuerpo. ¿Cuántas veces se comprueba si el cuerpo se ejecuta cuatro veces y termina normalmente?
>
> **Conecta** · [[compilador|Compilador]] · [[enlazador|Enlazador]] · [[interprete-de-ordenes|Intérprete de órdenes]]
>
> **Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]
>
> **Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)
>
> ## Comprueba el contexto
>
> **Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Bucle en el esquema del reto.
>
> > fuente → objeto → ejecutable → proceso
>
> **Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.
>
> **Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.
>
> [[Seminarios por área]]
