---
id: reloj-digital
titulo: Reloj digital
requiere:
  - bit
modulo: "18"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo hago que un contador avance al encender una luz, sin repetir mientras sigue encendida?"
prueba: "Marca las subidas en 01100110 y explica qué pasaría si contaras todos los unos."
---
# Reloj digital

## Entender

### La situación

En un ensayo, la directora levanta una tarjeta para que todo el coro cambie de página. La deja arriba un buen rato antes de bajarla. **Si la ves arriba tres veces seguidas, ¿cuántas páginas debes pasar?** ¿Qué harías si entras en la sala y ya estaba levantada?

> [!tip]- Pista
> Distingue el momento en que la tarjeta sube de todo el tiempo que permanece arriba.

### Lo que acabas de ver

Solo pasas una página al verla subir. Si llegas tarde, te falta la observación anterior para asegurar que acaba de subir.

Con un [[bit|bit]] escribimos 0 para abajo y 1 para arriba. Un paso de 0 a 1 se llama **flanco de subida** y uno de 1 a 0, **flanco de bajada**. Una señal que vuelve a subir y bajar a intervalos regulares y marca cuándo actuar hace de **reloj digital**. El cambio que hemos elegido para actuar es el **flanco activo** [1].

## Hacer

### Ejemplo resuelto

Mira ocho lecturas seguidas. Empieza a numerarlas en cero. Compara cada casilla con la inmediatamente anterior.

| Instante | 0 | 1 | 2 | 3 | 4 | 5 | 6 | 7 |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| Señal | 0 | 1 | 1 | 0 | 0 | 1 | 1 | 0 |
| ¿Pasas página? | — | Sí | No | No | No | Sí | No | No |
| Páginas pasadas | 0 | 1 | 1 | 1 | 1 | 2 | 2 | 2 |

Hay cuatro unos, pero solo dos subidas. En el instante 2, por ejemplo, ves 1 y antes había 1. No ha ocurrido el cambio esperado.

### Ejercicio guiado

Examina `10101`. Sin información anterior, ¿en qué instantes puedes asegurar que hubo una subida? Si justo antes de empezar había un 0, ¿cambia tu respuesta?

> [!tip]- Pista
> Escribe primero las parejas vecinas. Después añade el dato anterior sin cambiar los números de las posiciones.

> [!success]- Solución
> Se ven `10`, `01`, `10` y `01`. Las subidas llegan en los instantes 2 y 4. Si sabes que antes del primer 1 había un 0, añades una subida en el instante 0 y quedan tres.

### Ahora tú

Recibes un texto de ceros y unos. Cuenta únicamente las subidas observadas. Si viene otro signo, devuelve `None`. Para recorrer las marcas en Python usa `for actual in senal`. Guarda la lectura previa en `anterior`. Al empezar, `None` indica que todavía no has visto nada.

```python ejercicio
def subidas(senal):
    # No inventes un cero antes del primer signo.
    return 0
# --- pruebas
assert subidas("01100110") == 2, "Cuenta cambios, no niveles"
assert subidas("") == 0, "Sin lecturas no se ven cambios"
assert subidas("1") == 0, "Desconocemos el estado anterior"
assert subidas("111") == subidas("000") == 0, "Un valor constante no cambia"
assert subidas("01") == 1 and subidas("10") == 0, "Importa el sentido"
assert subidas("10101") == 2, "No cuentes el uno inicial"
assert subidas("-1") is None, "El signo menos no pertenece al registro"
```

> [!success]- Solución
> ```python
> def subidas(senal):
>     anterior = None
>     total = 0
>     for actual in senal:
>         if actual not in "01":
>             return None
>         if anterior == "0" and actual == "1":
>             total = total + 1
>         anterior = actual
>     return total
> ```

> [!warning] Error frecuente
> **Sumar mientras la señal vale uno.** En `01110` eso contaría tres acciones. Solo hay una transición de abajo arriba. Una señal que permanece arriba no da nuevas órdenes.

### Transferencia

Un sensor indica con 1 que pasa una caja por una cinta y con 0 que no hay caja. ¿Cuántas entradas detectas en `00111001`? ¿Y si dos cajas van pegadas?

> [!success]- Solución
> Detectas dos subidas, en 2 y 7. Dos cajas sin separación pueden producir un solo tramo de unos. El contador no puede distinguirlas. Este sensor tampoco marca necesariamente un ritmo regular.

## Profundizar

### Formalización

El tiempo entre dos subidas consecutivas de un reloj regular se llama **periodo**. La cantidad de ciclos completos por segundo es la **frecuencia**, medida en hercios. Si el periodo dura un cuarto de segundo, en un segundo caben cuatro ciclos. Llamando T al periodo en segundos y f a la frecuencia en hercios, se cumple `f = 1 / T`. La barra indica división.

### Límites

En un circuito, el resultado necesita tiempo para llegar y estar estable antes del próximo cambio activo [1]. Acortar el periodo sin medir ese tiempo puede hacer que se guarde un dato equivocado. Contar subidas en una lista tampoco detecta cambios ocurridos entre lecturas.

### Dónde se usa

Varias partes de una máquina pueden usar una misma señal para guardar sus resultados de manera coordinada [1].

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En un sistema con un reloj compartido, los flancos activos coordinan la actualización de los elementos que guardan datos [1]. El periodo debe dejar tiempo para que el nuevo valor llegue y se estabilice antes del siguiente flanco activo [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Contar cambios observados y distinguir una lectura alta de una subida.
- **Comprueba sin mirar.** En `010101`, ¿cuántas subidas ves? Tres, en 1, 3 y 5.
- **Si fallaste.** Repasa [[dos-estados-distinguibles|Dos estados distinguibles]] y compara parejas vecinas sobre papel.
- **Para qué sirve lo siguiente.** [[biestable|Biestable]] estudia cómo conservar un valor entre cambios.

## Fuentes

1. [Computation Structures · Sequential Logic, §§8.3.3 Single Clock Synchronous Discipline y 8.3.5 Sequential Circuit Timing](https://computationstructures.org/notes/sequential_logic/notes.html) · inglés. Consulté la actualización coordinada y la restricción de tiempo entre flancos activos.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
