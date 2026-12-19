---
id: punto-de-codigo
titulo: Punto de código
requiere:
  - codificacion-de-texto
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo descubro por qué dos letras que se ven iguales se guardan de forma distinta?"
prueba: "Compara ê escrita de una pieza y e seguida del acento separado. Muestra los números de ambas."
---
# Punto de código

## Entender

### La situación

Copias el nombre de un café en dos formularios. En ambos ves `ê`, pero un programa cuenta una pieza en el primero y dos en el segundo. **¿Cómo podría formarse esa letra usando dos piezas?** Prueba a dibujarla sin levantar el lápiz para la letra y añadiendo luego el sombrerito.

> [!tip]- Pista
> Imagina un sello con la letra completa y otros dos sellos que puedes superponer.

### Lo que acabas de ver

Puedes guardar la letra completa o guardar una e y después una marca que se coloca sobre ella [1]. Para distinguir qué se guardó necesitamos mirar los números asignados, aunque el dibujo coincida.

**Unicode** es el acuerdo que organiza esos números. Una posición numerada en ese espacio se llama **punto de código**. El signo abstracto, por ejemplo la letra a, es un **carácter**. El dibujo concreto que eligió la imprenta para mostrarlo es un **glifo** [1]. Una posición puede estar reservada o sin asignar [2].

## Hacer

### Ejemplo resuelto

Busca los dos signos de `a♞` en la tabla de la guía de Python [1].

| Signo | Número habitual | Etiqueta de Unicode |
| --- | --- | --- |
| a | 97 | U+0061 |
| ♞ | 9822 | U+265E |

La etiqueta empieza por `U+`. Después se escribe el número agrupando de dieciséis en dieciséis. Tras el 9 se usan A, B, C, D, E y F para los valores del diez al quince [4]. Así, `61` en esa escritura vale seis grupos de dieciséis más uno, es decir, 97. El signo + pertenece a la etiqueta.

En Python, `ord` busca el número de una pieza y `chr` hace el camino contrario [3]. Compruébalo.

```python ejecutable
print(ord("a"), ord("♞"))
print(chr(97) + chr(9822))
```

La primera línea muestra `97 9822` y la segunda reconstruye `a♞`.

### Ejercicio guiado

La primera escritura de ê tiene la etiqueta U+00EA. La otra usa U+0065 y U+0302 [1]. ¿Qué lista de números esperarías obtener en cada caso?

> [!tip]- Pista
> Python permite escribir una pieza por su etiqueta. Dentro de comillas, `\u` seguida de cuatro cifras de base dieciséis identifica esa pieza.

> [!success]- Solución
> La primera da `[234]`. La segunda da `[101, 770]`, donde 101 corresponde a la e y 770 al acento. En Python puedes escribirlas sin depender del teclado como `"\u00ea"` y `"e\u0302"`. Compara las dos con tu programa del siguiente paso.

### Ahora tú

Obtén los números de cualquier texto en orden. En Python `[]` crea una lista vacía y `append` agrega un resultado al final. `ord` recibe una pieza cada vez [3].

```python ejercicio
def numeros(texto):
    # Devuelve una lista de números en el orden de lectura del texto guardado.
    return []
# --- pruebas
assert numeros("a♞") == [97, 9822], "Conserva el orden de los signos"
assert numeros("") == [], "El texto vacío no contiene piezas"
assert numeros("\u0000") == [0], "Un punto con valor cero cuenta"
assert numeros("AA") == [65, 65], "Mantén las repeticiones"
assert numeros("-1") == [45, 49], "Lee texto, no una cantidad negativa"
assert numeros("\u00ea") == [234], "La letra completa ocupa una posición"
assert numeros("e\u0302") == [101, 770], "Conserva el acento separado"
assert numeros("😀") == [128512], "Las etiquetas pueden superar cuatro cifras"
```

> [!success]- Solución
> ```python
> def numeros(texto):
>     resultado = []
>     for pieza in texto:
>         resultado.append(ord(pieza))
>     return resultado
> ```

> [!warning] Error frecuente
> **Suponer que un dibujo siempre equivale a un número.** Con la a parece funcionar, pero en `e\u0302` la marca se une visualmente a la letra y los dos números siguen guardados [1].

### Transferencia

En un catálogo aparecen `I` y `Ⅰ`. La segunda representa el número romano uno. ¿Cambiar de letra de imprenta garantiza que los datos pasen a ser idénticos?

> [!success]- Solución
> No. La I latina tiene el número 73 y el uno romano, 8544. Cambiar el dibujo deja esos números intactos. Decide si tu catálogo necesita conservar la diferencia antes de sustituir signos.

## Profundizar

### Formalización

Las posiciones van desde U+0000 hasta U+10FFFF, de 0 a 1 114 111 inclusive [1]. Una secuencia es una lista que conserva el orden y las repeticiones. Dos secuencias coinciden exactamente cuando tienen la misma longitud y coinciden posición por posición. La igualdad visual es otra pregunta.

### Límites

Hay posiciones que Unicode reserva para formar parejas en otra manera de almacenar texto. Se llaman sustitutos y no se pueden intercambiar como caracteres independientes en UTF-8 [2]. Tener un número dentro del intervalo tampoco garantiza que haya un dibujo disponible.

### Dónde se usa

En un buscador, inspeccionar los números permite descubrir por qué falla una comparación exacta de palabras que parecen iguales.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Unicode distingue el signo de su dibujo y le asigna una posición numérica cuando lo codifica [1]. La misma letra visible puede resultar de secuencias diferentes [1]. Hay posiciones reservadas que no corresponden a caracteres independientes [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Examinar una palabra y separar su apariencia de los números guardados.
- **Comprueba sin mirar.** ¿Qué reconstruye `chr(97)`? La letra a [3].
- **Si fallaste.** Repasa la tabla de [[codificacion-de-texto|Codificación de texto]] y escribe una fila por cada pieza.
- **Para qué sirve lo siguiente.** [[byte|Byte]] prepara la pregunta de cuánto espacio ocupan esos números.

## Fuentes

1. [Python · Unicode guide, Definitions, Encodings y Comparing Strings](https://docs.python.org/3/howto/unicode.html) · inglés. Leí el ejemplo de ê, las etiquetas de a y del caballo, el intervalo y la distinción entre carácter y dibujo.
2. [Unicode 16.0 · Chapter 2, §2.4 Code Points and Characters](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/) · inglés. Consulté las clases de posiciones y las restricciones de los sustitutos.
3. [Python · Built-in functions, chr y ord](https://docs.python.org/es/3/library/functions.html#chr) · documentación en español con apartados en inglés. Verifiqué ambos sentidos de conversión.
4. [Steve Ward · Information, §3.2.1.1 Binary Integers](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté las dieciséis cifras.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
