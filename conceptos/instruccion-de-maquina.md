---
id: instruccion-de-maquina
titulo: Instrucción de máquina
requiere:
  - bit
modulo: "18"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo distingue una máquina qué debe hacer y con qué cantidad?"
prueba: "Interpreta 0011, 0110 y 1001 con la tabla de la lección. Anota el resultado de cada paso."
---
# Instrucción de máquina

## Entender

### La situación

En un juego de tienda hay una pizarra con el total y tarjetas como «suma dos» o «quita uno». El total actual es dos. Te entregan una tarjeta que solo dice «uno». **¿Puedes decidir qué escribir?** Imagina dos respuestas razonables.

> [!tip]- Pista
> Prueba a sumar uno y después vuelve a empezar desde dos para quitar uno.

### Lo que acabas de ver

Podrías terminar con tres o con uno. El número por sí solo no identifica la acción. Para que alguien siga la tarjeta sin preguntar, reservemos una parte para la acción y otra para la cantidad.

Una orden que la máquina interpreta según unas reglas acordadas se llama **instrucción de máquina**. A cada parte de la orden la llamamos **campo**. La parte que elige la acción se llama **código de operación** [1]. Nuestra tienda usará cuatro marcas, cada una de un [[bit|bit]]. Es un diseño para practicar.

| Primeras dos marcas | Acción |
| --- | --- |
| `00` | Borra el total anterior y escribe la cantidad nueva |
| `01` | Suma la cantidad al total |
| `10` | Resta la cantidad del total |
| `11` | Orden sin asignar. Detén el juego y pide aclaración |

Las dos últimas marcas dan la cantidad. `00` vale cero, `01` uno, `10` dos y `11` tres. Esa cantidad sobre la que se actúa recibe el nombre de **operando**.

## Hacer

### Ejemplo resuelto

La pizarra empieza en dos. Para cada tarjeta separa las dos primeras marcas, busca la acción y lee la cantidad de la derecha. Copia el resultado como punto de partida de la tarjeta siguiente.

| Tarjeta | Antes | Acción | Cantidad | Después |
| --- | --- | --- | --- | --- |
| `00 11` | 2 | Reemplazar | 3 | 3 |
| `01 10` | 3 | Sumar | 2 | 3 + 2 = 5 |
| `10 01` | 5 | Restar | 1 | 5 − 1 = 4 |

La primera orden deja tres aunque antes hubiera otro valor. La segunda y la tercera necesitan conocer el total anterior. Esta tabla que sigue los cambios paso a paso es una **traza**.

### Ejercicio guiado

Tapa la solución. Ejecuta `0000`, `0111` y `1011`. ¿Por qué las dos últimas tarjetas tienen efectos distintos si ambas terminan en `11`?

> [!tip]- Pista
> Señala con el dedo el lado de la tarjeta que elige la acción.

> [!success]- Solución
> La primera escribe cero. La segunda suma tres y deja tres. La tercera resta tres y vuelve a cero. `11` a la derecha vale tres. Solo a la izquierda significa «sin asignar».

### Ahora tú

Programa un solo paso. Recibes el total entero y una tarjeta como texto sin espacios. Devuelve el nuevo total o `None` si la orden no está definida, no mide cuatro signos o contiene algo distinto de 0 y 1. En Python `len` cuenta signos, `tarjeta[:2]` toma los dos primeros y `tarjeta[2:]` el resto. `int(texto, 2)` lee cifras en base dos. Se admiten totales negativos.

```python ejercicio
def paso(total, tarjeta):
    # Aplica exactamente una tarjeta de la tienda.
    return None
# --- pruebas
assert paso(2, "0011") == 3, "La primera acción reemplaza"
assert paso(3, "0110") == 5, "Suma dos al total recibido"
assert paso(5, "1001") == 4, "Resta uno del total actualizado"
assert paso(3, "1011") == 0, "Al quitar todo se llega a cero"
assert paso(0, "1011") == -3, "El resultado puede ser negativo"
assert paso(-1, "0100") == -1, "Sumar cero conserva el total"
assert paso(2, "1100") is None, "No inventes una acción"
assert paso(0, "") is None and paso(0, "00000") is None, "Comprueba la longitud"
assert paso(0, "01-1") is None, "No aceptes signos dentro de la cantidad"
```

> [!success]- Solución
> ```python
> def paso(total, tarjeta):
>     if len(tarjeta) != 4:
>         return None
>     for marca in tarjeta:
>         if marca not in "01":
>             return None
>     accion = tarjeta[:2]
>     cantidad = int(tarjeta[2:], 2)
>     if accion == "00":
>         return cantidad
>     if accion == "01":
>         return total + cantidad
>     if accion == "10":
>         return total - cantidad
>     return None
> ```

> [!warning] Error frecuente
> **Leer la tarjeta como una sola cantidad.** `0110` representa seis cuando se interpreta como número. En este juego se separa en `01 | 10` y significa «suma dos». Para decidir cuál lectura usar hace falta conocer el acuerdo.

### Transferencia

Un ascensor de juguete usa las mismas tarjetas. Reemplazar significa ir a una planta concreta y sumar significa subir. Está en la planta dos. ¿Cómo le ordenas ir a la planta uno? ¿Y subir una planta?

> [!success]- Solución
> `00 01` fija el destino en uno. `01 01` sube desde dos hasta tres. Aunque el operando es idéntico, una orden fija el destino y la otra usa la posición previa.

## Profundizar

### Formalización

Llama t al total anterior y n a la cantidad de la derecha. La acción `00` produce n, `01` produce `t + n` y `10` produce `t − n`. La combinación `11` se rechaza antes de modificar la pizarra. La lista de operaciones y las reglas para leerlas forman parte del acuerdo que se conoce como **arquitectura del conjunto de instrucciones** [1].

### Límites

Las cuatro marcas limitan la orden que puedes dar, pero en el juego suponemos que la pizarra puede guardar cualquier entero. Una máquina real tiene límites de almacenamiento. En la máquina educativa Beta, las instrucciones tienen 32 bits y pueden identificar lugares donde leer datos y escribir el resultado [1]. Su tabla de acciones es diferente.

### Dónde se usa

Al comprobar un programa se puede separar la lectura de la orden de su efecto. Si se eligió mal la suma, revisa las primeras marcas. Si se sumó una cantidad incorrecta, revisa las últimas y el total de partida.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En Beta las instrucciones se dividen en campos. El código de operación indica la acción y cómo leer los demás campos [1]. Una orden de suma puede especificar dos lugares de origen y uno para el resultado [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Interpretar una orden, detectar una combinación reservada y reconstruir una secuencia de cambios.
- **Comprueba sin mirar.** ¿Cuánto deja `0100` si empezaste en dos? Dos, porque suma cero.
- **Si fallaste.** Repasa [[sistema-binario|Sistema binario]] y dibuja una separación entre acción y cantidad.
- **Para qué sirve lo siguiente.** [[contador-de-programa|Contador de programa]] estudia cómo se localiza la próxima instrucción.

## Fuentes

1. [Computation Structures · Instruction Set Architectures, §§14.8 Beta Instructions y 14.8.1 Encoding Binary Operations](https://computationstructures.org/notes/isas/notes.html) · inglés. Consulté los campos, el código de operación y el ejemplo ADD de Beta. Las tarjetas de la tienda son un modelo propio.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
