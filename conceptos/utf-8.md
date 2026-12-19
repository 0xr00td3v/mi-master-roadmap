---
id: utf-8
titulo: UTF-8
requiere:
  - punto-de-codigo
  - byte
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Por qué cabe ABC en tres bytes y año se queda fuera?"
prueba: "Calcula el tamaño de año, reconstruye la palabra y explica qué falla si cortas la ñ."
---
# UTF-8

## Entender

### La situación

Tu pulsera muestra un mensaje corto. Solo puedes enviar tres [[byte|bytes]] para el texto. Probaste `ABC` y funcionó. Ahora quieres enviar `año`. **¿Apostarías a que también cabe?** Escribe tu predicción antes de mirar la tabla.

> [!tip]- Pista
> Que la pantalla muestre tres letras no indica cuánto ocupa cada una al enviarla.

### Lo que acabas de ver

Las letras a y o usan una casilla de ocho bits cada una. La ñ necesita dos. Las reglas que seguimos para pasar de [[punto-de-codigo|puntos de código]] a grupos de ocho bits se llaman **UTF-8**. El 8 indica el tamaño de cada unidad. Un signo puede necesitar varias unidades [1].

| Texto | Valores de los bytes, en orden | Cuántos |
| --- | --- | --- |
| `A` | 65 | 1 |
| `ñ` | 195, 177 | 2 |
| `€` | 226, 130, 172 | 3 |
| `😀` | 240, 159, 152, 128 | 4 |

## Hacer

### Ejemplo resuelto

Escribe las partes de `año`, dejando juntos los dos valores de la ñ. Quedan `97 | 195 177 | 111`. El coste es 1 + 2 + 1 = 4 bytes. Si solo mandas tres llegan la a y la ñ, pero falta la o.

En Python, `encode` transforma el texto en bytes y `decode` recupera el texto [2]. `list` permite ver los valores por separado y `len` cuenta los elementos. Ejecuta la ida y la vuelta.

```python ejecutable
texto = "año"
datos = texto.encode("utf-8")
print(list(datos), len(datos))
print(datos.decode("utf-8") == texto)
```

Verás los cuatro valores y después `True`, que indica que recuperaste exactamente el original.

### Ejercicio guiado

¿Caben `té` y `A€`, por separado, en el mismo límite de tres bytes?

> [!tip]- Pista
> La t y la A ocupan un byte cada una. La é ocupa dos. Busca el euro en la tabla.

> [!success]- Solución
> `té` ocupa 1 + 2 = 3 y cabe justo. `A€` ocupa 1 + 3 = 4 y se pasa, aunque también tenga dos letras.

### Ahora tú

Implementa la decisión para un texto válido y un límite entero en bytes. Devuelve `True` si cabe completo y `False` si no cabe o si el límite es negativo. `<=` significa «menor o igual».

```python ejercicio
def cabe(texto, limite):
    # La pulsera reserva solo el espacio del mensaje.
    return False
# --- pruebas
assert cabe("", 0), "El mensaje vacío no consume bytes"
assert not cabe("", -1), "No hay tamaños negativos"
assert cabe("ABC", 3), "Tres letras básicas caben justo"
assert not cabe("año", 3), "La ñ necesita dos bytes"
assert cabe("año", 4), "Acepta el tamaño exacto"
assert not cabe("😀", 3), "No cortes una secuencia de cuatro"
assert cabe("😀", 4), "El símbolo completo sí cabe"
assert cabe("\u00ea", 2) and not cabe("e\u0302", 2), "Cuenta la escritura recibida"
```

> [!success]- Solución
> ```python
> def cabe(texto, limite):
>     return len(texto.encode("utf-8")) <= limite
> ```

> [!warning] Error frecuente
> **Recortar a ciegas.** Al probar con `ABC` parece que puedes detenerte en cualquier byte. Si de la ñ solo envías 195, el receptor espera otro byte. La lectura estricta de ese fragmento falla. Decide antes qué signos completos quieres conservar.

### Transferencia

Una etiqueta permite diez bytes. ¿Cuánto queda libre después de guardar `Añ€😀`? ¿Se puede añadir un espacio?

> [!success]- Solución
> La tabla da 1 + 2 + 3 + 4 = 10. No queda nada libre y un espacio necesita otro byte.

## Profundizar

### Formalización

Para cada punto permitido, UTF-8 produce de uno a cuatro bytes [1]. Para el texto completo se juntan esos grupos en orden y su tamaño es la suma de los tamaños individuales. El primer byte permite identificar el inicio de un grupo y los siguientes tienen marcas distintas de las iniciales [1]. Eso ayuda a localizar los límites.

### Límites

Aquí se cuenta solo el contenido, sin información adicional del archivo. Las dos escrituras de la ê vistas antes ocupan dos y tres bytes respectivamente. La forma visible no resuelve el cálculo.

### Dónde se usa

Al validar un formulario con un límite de almacenamiento conviene medir lo que realmente se enviará.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> UTF-8 usa unidades de ocho bits y una longitud variable [1]. En Python se puede convertir texto a bytes mediante `encode` y reconstruirlo con `decode` usando la misma codificación [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Medir el tamaño real y comprobar la recuperación exacta.
- **Comprueba sin mirar.** ¿Caben dos é en tres bytes? No, ocupan cuatro.
- **Si fallaste.** Vuelve a [[byte|Byte]] y dibuja una casilla por cada valor de la tabla.
- **Para qué sirve lo siguiente.** En [[pixel|Píxel]] cambiarás de texto a imagen y decidirás qué representa cada grupo de bits.

## Fuentes

1. [Unicode 16.0 · Chapter 2, §2.5 Encoding Forms, UTF-8](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/) · inglés. Consulté el tamaño de unidad y la distinción entre inicio y continuación.
2. [Python · Unicode guide, Encodings, The String Type y Converting to Bytes](https://docs.python.org/3/howto/unicode.html) · inglés. Leí las conversiones de ida y vuelta y el tratamiento de errores.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
