---
id: codificacion-de-texto
titulo: Codificación de texto
requiere:
  - bit
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo puedo enviar letras si solo puedo hacer dos marcas?"
prueba: "Escribe SOS usando la tabla acordada y explica qué hacer cuando una pareja queda incompleta."
---
# Codificación de texto

## Entender

### La situación

Una amiga al otro lado del patio puede ver dos tarjetas que levantas a la vez. Cada una muestra 0 o 1. Quieres enviar las letras S y O, y además un espacio. **¿Te alcanza con las dos tarjetas?** Dibuja todas las parejas posibles, cuidando el orden.

> [!tip]- Pista
> Anota todas las que empiezan por 0. Después repite empezando por 1.

### Lo que acabas de ver

Salen cuatro parejas. Puedes acordar una para cada signo y dejar una libre.

| Signo que quieres enviar | Pareja que muestras |
| --- | --- |
| S | `00` |
| O | `01` |
| Espacio | `10` |
| Sin asignar | `11` |

Sustituir cada signo por su pareja se llama **codificar**. Hacer el camino de vuelta se llama **decodificar**. Aquí todas las parejas ocupan dos [[bit|bits]] y cada una tiene a lo sumo un significado [1]. El acuerdo es nuestro. Para intercambiar texto entre programas existen reglas compartidas [2].

## Hacer

### Ejemplo resuelto

Para enviar `SOS`, busca S y muestra `00`. Sigue O y muestras `01`. La última S vuelve a dar `00`. Al juntar las tres parejas queda `000100`.

Comprueba la vuelta desde el comienzo. Separa `00 | 01 | 00` y busca cada pareja en la tabla. Recuperas S, O y S. Si se pierde un cero inicial, recibes `00 | 10 | 0` y queda una marca suelta.

### Ejercicio guiado

Recibes `001001`. ¿Qué está entre la primera letra y la última? ¿Qué harías con `0011`?

> [!tip]- Pista
> Separa primero, incluso cuando haya muchos ceros juntos. Compara la tercera y la cuarta fila de la tabla.

> [!success]- Solución
> `00 | 10 | 01` da `S O`, con un espacio. En `00 | 11` la segunda pareja no tiene significado asignado. Pide repetir el mensaje antes de adivinar la letra.

### Ahora tú

En Python, completa el envío. Un texto se escribe entre comillas. `" "` contiene un espacio y `""` está vacío. Recorre las letras en orden, añade cada pareja al final mediante `+` y entrega el texto obtenido con `return`. Para un signo desconocido devuelve `None`, la marca de que no hay resultado válido.

```python ejercicio
def enviar(texto):
    # Usa solo la tabla del patio.
    return ""
# --- pruebas
assert enviar("SOS") == "000100", "Conserva el orden y los ceros iniciales"
assert enviar("") == "", "Sin letras no se envían marcas"
assert enviar(" ") == "10", "El espacio también se envía"
assert enviar("SS") == "0000", "No elimines repeticiones"
assert enviar("S O") == "001001", "Conserva la separación"
assert enviar("S0") is None, "Cero y la letra O son distintos"
assert enviar("-1") is None, "No hay signos numéricos en esta tabla"
```

> [!success]- Solución
> ```python
> def enviar(texto):
>     marcas = ""
>     for signo in texto:
>         if signo == "S":
>             marcas = marcas + "00"
>         elif signo == "O":
>             marcas = marcas + "01"
>         elif signo == " ":
>             marcas = marcas + "10"
>         else:
>             return None
>     return marcas
> ```

> [!warning] Error frecuente
> **Quitar ceros iniciales porque parecen relleno.** Al leer una cantidad, `0001` y `1` valen lo mismo. Al enviar `SO` necesitas las cuatro marcas de `00 | 01`. Con `1` ni siquiera completas una pareja.

### Transferencia

Un marcador necesita anunciar gol, falta, descanso y final. ¿Puedes aprovechar el mismo equipo? ¿Qué pasa si añades un quinto aviso y mantienes dos tarjetas por aviso?

> [!success]- Solución
> Asigna en ese orden `00`, `01`, `10` y `11`. Ya se usaron todas las parejas. Un quinto aviso obligaría a repetir alguna, así que hay que cambiar el acuerdo, por ejemplo usando tres tarjetas.

## Profundizar

### Formalización

Llama k al número de marcas de cada grupo. Cada marca admite dos opciones. Al agregar una marca se duplica el número de grupos posibles. Se escribe `2^k`, que aquí significa multiplicar k factores iguales a dos. Para que el receptor invierta la operación, dos signos distintos deben recibir grupos distintos [1]. Si se conoce el inicio del mensaje, basta separar cada k marcas y consultar la tabla.

### Límites

Una pareja sin asignar puede revelar algunos fallos. Otros pasan inadvertidos. Si `00` cambia a `01`, recibes una O válida en lugar de S.

### Dónde se usa

Cuando dos programas guardan y abren un texto, ambos necesitan saber cómo se transformaron los signos en datos [2].

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un código de longitud fija reserva un grupo distinto para cada mensaje [1]. En el intercambio de texto, las reglas de codificación determinan cómo representar el texto de Unicode mediante unidades de almacenamiento [2].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Construir una tabla, enviar un texto y comprobar que puedes recuperarlo.
- **Comprueba sin mirar.** ¿Qué dice `0100`? O seguida de S, porque se lee `01 | 00`.
- **Si fallaste.** Vuelve a la actividad 8 y enumera las cuatro parejas.
- **Para qué sirve lo siguiente.** [[punto-de-codigo|Punto de código]] permite identificar los signos sin inventar una tabla nueva para cada conversación.

## Fuentes

1. [Steve Ward · Information, §3.2.1 Fixed-length encodings](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté la cantidad de combinaciones y la asignación única a cada mensaje.
2. [Python · Unicode guide, Encodings](https://docs.python.org/3/howto/unicode.html#encodings) · inglés. Consulté el paso del texto a su forma almacenada.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
