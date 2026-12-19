---
id: funcion-con-parametros
titulo: Función con parámetros
requiere:
  - funcion-de-programa
problema: ¿Cómo reutilizo la misma regla con datos distintos?
prueba: "¿Qué vale x tras x = f(5, 9) si f muestra el resultado con print en lugar de devolverlo?"
modulo: "19"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Función con parámetros

## Entender

### La situación

En la actividad 12 corregiste una regla: si hay más personas que tazas, faltan `personas - tazas`; si no, faltan cero. Ahora la profesora de un colegio te pide lo mismo con **estudiantes y sillas**: 30 estudiantes, 27 sillas. Y mañana, en otra aula, 25 estudiantes y 28 sillas.

Antes de seguir, responde en papel: **¿qué cambia entre el problema de las tazas y el de las sillas, y qué se queda igual?**

> [!tip]- Pista
> Mira los pasos que haces, no los nombres de las cosas. ¿Dependen los pasos de que sean tazas o sillas?

### Lo que acabas de ver

Los **pasos** son los mismos: comparar dos cantidades y restar si la primera es mayor. Lo que cambia son **los datos** que entran (30 y 27, o 25 y 28) y, como consecuencia, **el resultado** que sale (3, o 0).

Cuando unos pasos se repiten con datos distintos, conviene **darles un nombre** y escribirlos una sola vez. A ese procedimiento con nombre se le llama **función**. A los huecos por donde entran los datos se les llama **parámetros**. Al resultado que la función entrega a quien la usó se le llama **valor de retorno**.

| Idea cotidiana | Nombre técnico | En el ejemplo |
| --- | --- | --- |
| Los pasos con un nombre | función | `faltan` |
| Los huecos para los datos | parámetros | `grupo`, `disponibles` |
| Los datos concretos de hoy | argumentos | `30`, `27` |
| Lo que la regla entrega | valor de retorno | `3` |

## Hacer

### Ejemplo resuelto

```python
def faltan(grupo, disponibles):
    if grupo > disponibles:
        return grupo - disponibles
    return 0

print(faltan(30, 27))   # aula de hoy
print(faltan(25, 28))   # aula de mañana
```

Línea a línea:

1. `def faltan(grupo, disponibles):` define una función llamada `faltan` con dos parámetros [1]. Todavía no calcula nada: solo guarda la regla.
2. Las líneas sangradas son el cuerpo. `return` entrega un valor y **termina** la función [1].
3. `faltan(30, 27)` **llama** a la función: `grupo` vale 30 y `disponibles` vale 27. Como 30 > 27, devuelve 3.
4. `faltan(25, 28)`: 25 no es mayor que 28, así que se salta el primer `return` y llega a `return 0`.

Salida:

```
3
0
```

### Mostrar no es devolver

Compara estas dos funciones:

```python
def faltan_y_muestra(grupo, disponibles):
    print(max(grupo - disponibles, 0))

def faltan(grupo, disponibles):
    return max(grupo - disponibles, 0)
```

Las dos hacen aparecer un 3 en pantalla si escribes `faltan_y_muestra(30, 27)` o `print(faltan(30, 27))`. Pero solo la segunda **entrega** el 3 para seguir calculando:

```python
total = faltan(30, 27) + faltan(25, 28)          # 3 + 0 → 3
total = faltan_y_muestra(30, 27) + 1             # error
```

La segunda línea falla con `TypeError: unsupported operand type(s) for +: 'NoneType' and 'int'`. Una función sin `return` devuelve `None` [1], y no se puede sumar `None` con un número.

> [!warning] Error frecuente: «si se ve en pantalla, la función lo devolvió»
> Parece razonable porque en ambos casos aparece el número. Pero `print` envía texto a la pantalla y la función sigue devolviendo `None`. Prueba que lo desmiente: intenta sumar el resultado a otro número.

### Ejercicio guiado

Escribe `sobran(grupo, disponibles)`, que devuelva cuántas sillas quedan libres. Pruébala con (30, 27), (25, 28) y (10, 10). En la web, escribe dentro del recuadro y pulsa «Comprobar»: unas pruebas automáticas te dicen qué caso falla.

```python ejercicio
def sobran(grupo, disponibles):
    # Escribe aquí tu regla
    return 0
# --- pruebas
assert sobran(30, 27) == 0, "30 estudiantes y 27 sillas: no sobra ninguna"
assert sobran(25, 28) == 3, "25 estudiantes y 28 sillas: sobran 3"
assert sobran(10, 10) == 0, "frontera: ni faltan ni sobran"
assert sobran(0, 5) == 5, "aula vacía: sobran todas"
```

> [!tip]- Pista
> Es la misma comparación, pero al revés. ¿Cuándo sobran sillas?

> [!success]- Solución
> ```python
> def sobran(grupo, disponibles):
>     if disponibles > grupo:
>         return disponibles - grupo
>     return 0
> ```
> Resultados: 0, 3 y 0. El caso (10, 10) comprueba la frontera: ni faltan ni sobran.

### Ahora tú

Escribe `reparto(grupo, disponibles)` que **use** `faltan` y `sobran` y devuelva un texto: `"faltan 3"`, `"sobran 3"` o `"justo"`. No repitas las restas: llama a las otras dos funciones.

```python ejercicio
def faltan(grupo, disponibles):
    return max(grupo - disponibles, 0)

def sobran(grupo, disponibles):
    return max(disponibles - grupo, 0)

def reparto(grupo, disponibles):
    # Usa faltan y sobran
    return "justo"
# --- pruebas
assert reparto(30, 27) == "faltan 3", "30 y 27 debe dar 'faltan 3'"
assert reparto(25, 28) == "sobran 3", "25 y 28 debe dar 'sobran 3'"
assert reparto(10, 10) == "justo", "10 y 10 debe dar 'justo'"
```

> [!success]- Una solución
> ```python
> def reparto(grupo, disponibles):
>     if faltan(grupo, disponibles) > 0:
>         return "faltan " + str(faltan(grupo, disponibles))
>     if sobran(grupo, disponibles) > 0:
>         return "sobran " + str(sobran(grupo, disponibles))
>     return "justo"
> ```
> Fíjate en que `reparto` solo funciona porque `faltan` y `sobran` **devuelven** números. Si los imprimieran, no podría compararlos con `> 0`.

### Transferencia

Una tienda vende cuadernos a 4 500 pesos. Escribe `precio(cantidad)` y úsala para calcular cuánto pagan dos clientes que compran 3 y 7 cuadernos, y la suma de los dos.

> [!success]- Solución
> `def precio(cantidad): return cantidad * 4500`. `precio(3)` da 13 500, `precio(7)` da 31 500 y `precio(3) + precio(7)` da 45 000. La suma solo es posible porque `precio` devuelve el número.

## Profundizar

### Formalización

Una función de programa asocia a cada combinación válida de argumentos un valor de retorno, siguiendo pasos. Se parece a una función matemática (a cada entrada, una salida), con dos diferencias importantes:

- Una función de programa puede **no terminar** o **fallar** para ciertas entradas (por ejemplo, si le pasas un texto donde espera un número).
- Puede tener **efectos** además del valor de retorno, como mostrar algo en pantalla o escribir un archivo. A una función sin efectos, cuyo resultado depende solo de sus argumentos, se la llama *función pura*.

Cuando quieras que otra persona use tu función sin leer su interior, necesitarás describir qué recibe, qué devuelve y en qué condiciones funciona. Esa descripción se llama **firma** o **especificación**, y la verás en el módulo «Diseñar antes de programar».

### Límites del ejemplo

`faltan("30", 27)` provoca un error, porque compara un texto con un número. Nuestra regla supone cantidades enteras no negativas. Decidir qué hacer con entradas fuera de ese dominio (rechazarlas, convertirlas o avisar) es parte del diseño.

### Dónde se usa

Toda biblioteca de programación está hecha de funciones con parámetros: `len(lista)`, `max(a, b)` o `print(texto)`. Dividir un programa en funciones pequeñas que devuelven valores permite probar cada pieza por separado, y es la base de la descomposición funcional y de las pruebas unitarias.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En Python, `def` introduce la definición de una función: un nombre, la lista de parámetros entre paréntesis y un cuerpo sangrado [1]. La instrucción `return` termina la función y entrega un valor; si no hay `return`, la función entrega `None` [1]. Mostrar un resultado con `print` no es lo mismo que devolverlo: la guía de Python contrasta una función que imprime una serie con otra que la devuelve en una lista para usarla después [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Definir una función con parámetros, llamarla con argumentos distintos y usar su valor de retorno dentro de otra expresión.
- **Comprueba sin mirar.** ¿Qué valor tiene `x` tras `x = faltan(5, 9)`? ¿Y tras `x = faltan_y_muestra(5, 9)`? Respuesta: 0 y `None`.
- **Si fallaste.** Repasa la actividad 11 (asignación y `print`) y vuelve a la sección «Mostrar no es devolver».
- **Para qué sirve lo siguiente.** Con funciones puedes escribir la especificación y las pruebas de una pieza antes de programarla (módulo 1J).

## Fuentes

1. [Python 3 · Tutorial, §4.8 «Defining Functions»](https://docs.python.org/3/tutorial/controlflow.html#defining-functions) · documentación oficial, en inglés. Consultada: definición con `def`, parámetros, `return` y el valor `None`.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
