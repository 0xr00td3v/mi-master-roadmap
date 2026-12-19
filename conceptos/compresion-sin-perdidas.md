---
id: compresion-sin-perdidas
titulo: Compresión sin pérdidas
requiere:
  - bit
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo dicto una pulsera con menos palabras sin cambiar ninguna cuenta?"
prueba: "Abrevia AAAABBBA, recupérala y encuentra un caso en que tu regla alargue el mensaje."
---
# Compresión sin pérdidas

## Entender

### La situación

Una amiga quiere copiar tu pulsera. Usas A para una cuenta azul y B para una blanca. Lees `AAAABBBA`. **¿Cómo se lo dictarías sin nombrar cada cuenta?** Escribe tus instrucciones, tapa el original e intenta dibujar la pulsera.

> [!tip]- Pista
> Agrupa solo las cuentas seguidas del mismo color. Marca el lugar donde cambia el color.

### Lo que acabas de ver

Puedes decir «cuatro azules, tres blancas, una azul». Si al seguir esas instrucciones vuelves a obtener exactamente la pulsera, has conservado el orden y todas las cuentas.

Buscar una escritura más corta de los datos se llama **comprimir**. Recuperar el original se llama **descomprimir**. Si esa vuelta es exacta para cualquier entrada admitida, la compresión es **sin pérdidas** [1]. Cada tramo seguido de un mismo signo se llama **racha** [1].

## Hacer

### Ejemplo resuelto

Acordemos que cada tramo se escribe con una cifra del 1 al 9 seguida de una letra. Si llegan diez iguales, se empieza otro tramo después de la novena. En papel cada cifra o letra cuesta una casilla.

| Tramo leído | Anotación | Reconstrucción acumulada |
| --- | --- | --- |
| `AAAA` | `4A` | `AAAA` |
| `BBB` | `3B` | `AAAABBB` |
| `A` | `1A` | `AAAABBBA` |

`4A3B1A` usa seis casillas en lugar de ocho. La última A debe seguir al final. Fusionarla con las primeras cambiaría la pulsera.

### Ejercicio guiado

Compara `AAAAAABB` con `ABAB`. ¿En cuál ahorras casillas? Comprueba ambos resultados volviendo a dibujar las cuentas.

> [!tip]- Pista
> Cada tramo cuesta dos casillas, por corto que sea.

> [!success]- Solución
> `6A2B` ocupa cuatro casillas y recupera las ocho cuentas de `AAAAAABB`. En cambio, `1A1B1A1B` ocupa ocho para recuperar las cuatro de `ABAB`. La recuperación funciona en ambos casos, pero solo el primero ahorra espacio.

### Ahora tú

Programa la reconstrucción. Para no tener que separar las instrucciones a mano, recibirás una lista de parejas como `[(4, "A"), (3, "B")]`. El primer dato es un número entero de cuentas y el segundo una letra. Rechaza con `None` cantidades fuera de 1 a 9 o colores distintos de A y B. En Python, multiplicar un texto por una cantidad lo repite y `+` une textos.

```python ejercicio
def reconstruir(tramos):
    # Devuelve la pulsera en el orden en que se dictó.
    return ""
# --- pruebas
assert reconstruir([(4,"A"),(3,"B"),(1,"A")]) == "AAAABBBA", "Respeta la última A"
assert reconstruir([]) == "", "Sin tramos no hay cuentas"
assert reconstruir([(1,"A"),(1,"A")]) == "AA", "Tramos iguales se conservan"
assert reconstruir([(9,"B")]) == "BBBBBBBBB", "La cifra máxima es válida"
assert reconstruir([(10,"A")]) is None, "Diez necesita dos tramos"
assert reconstruir([(0,"A")]) is None, "Una racha no puede estar vacía"
assert reconstruir([(-1,"B")]) is None, "No se admiten cantidades negativas"
assert reconstruir([(1,"A"),(1,"C")]) is None, "Valida también el último color"
```

> [!success]- Solución
> ```python
> def reconstruir(tramos):
>     pulsera = ""
>     for cantidad, color in tramos:
>         if cantidad < 1 or cantidad > 9:
>             return None
>         if color not in ("A", "B"):
>             return None
>         pulsera = pulsera + color * cantidad
>     return pulsera
> ```

> [!warning] Error frecuente
> **Guardar solo el total por color.** `ABBA` y `AABB` usan dos cuentas de cada color. El inventario sirve para comprar materiales, pero no para recuperar el diseño.

### Transferencia

Una fila de luces muestra `00011110`. Usa parejas de cantidad y valor para anotarla. ¿Cómo sabes que el cero final está en el lugar correcto?

> [!success]- Solución
> Guarda `(3, 0), (4, 1), (1, 0)`. Reconstruye tres ceros, luego cuatro unos y por último un cero. Compara signo a signo con el original.

## Profundizar

### Formalización

Sea x un mensaje válido, C la regla que lo abrevia y D la que reconstruye. La condición es `D(C(x)) = x` para todo x permitido [1]. En nuestro método cada tramo recupera su letra tantas veces como indicaba su longitud. Como se copian los tramos en el orden de partida, se recupera la secuencia entera.

### Límites

Comparamos casillas de papel. Una lista de parejas de Python necesita espacio adicional. Para afirmar que un archivo ocupa menos debes comparar los bytes reales, incluyendo las instrucciones necesarias para leerlo.

### Dónde se usa

Las filas de una imagen con regiones uniformes pueden contener muchas repeticiones. Antes de elegir esta regla, prueba también una fila con colores alternados.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> La compresión sin pérdidas permite recuperar la secuencia original de bits [1]. El recuento de rachas aprovecha repeticiones consecutivas guardando el valor y la cantidad [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Probar la recuperación exacta y medir el coste por separado.
- **Comprueba sin mirar.** ¿Qué recuperas de `2A2B2A`? `AABBAA`. Ocupa seis casillas en ambos casos.
- **Si fallaste.** Repasa [[codificacion-de-texto|Codificación de texto]] y separa las instrucciones antes de leerlas.
- **Para qué sirve lo siguiente.** [[hexadecimal|Hexadecimal]] permite escribir grupos de bits con pocos signos y distinguir una abreviatura de un ahorro real de almacenamiento.

## Fuentes

1. [Steve Ward · Information, §3.3 Data Compression](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté la recuperación idéntica y el ejemplo de codificación por rachas.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
