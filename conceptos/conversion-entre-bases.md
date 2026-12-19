---
id: conversion-entre-bases
titulo: Conversión entre bases
requiere:
  - sistema-binario
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo compruebo que dos pantallas muestran la misma cantidad de entradas?"
prueba: "Lee 10110 en grupos de dos, explica cada paso y reconstruye la escritura original."
---
# Conversión entre bases

## Entender

### La situación

En la taquilla quedan 22 entradas. El panel que acabas de montar muestra `10110`. El manual dice que usa las tarjetas de la actividad 9, donde cada lugar vale el doble del de la derecha. **¿Debes corregir el panel?** Haz una predicción antes de levantar las tarjetas.

> [!tip]- Pista
> Escribe debajo de cada cifra el valor de su tarjeta, empezando por 1 a la derecha.

### Lo que acabas de ver

| Tarjeta | 16 | 8 | 4 | 2 | 1 |
| --- | --- | --- | --- | --- | --- |
| Panel | 1 | 0 | 1 | 1 | 0 |
| Aporta | 16 | 0 | 4 | 2 | 0 |

Al juntar 16, 4 y 2 obtienes 22. El panel está bien. En nuestra escritura habitual hacemos un grupo nuevo cada diez unidades del lugar anterior. En el panel bastan dos. Ese tamaño de agrupación es la **base**. La escritura de diez en diez se llama decimal y la de dos en dos, [[sistema-binario|binaria]] [1]. **Convertir** cambia la escritura conservando la cantidad.

## Hacer

### Ejemplo resuelto

¿Cómo leer `101101` cuando ya no tienes las tarjetas? Cada vez que agregas una cifra a la derecha, todas las anteriores pasan a valer el doble. Duplica lo que llevas y añade la cifra nueva.

| Cifra que llega | Cálculo | Cantidad hasta aquí |
| --- | --- | --- |
| 1 | 0 × 2 + 1 | 1 |
| 0 | 1 × 2 + 0 | 2 |
| 1 | 2 × 2 + 1 | 5 |
| 1 | 5 × 2 + 1 | 11 |
| 0 | 11 × 2 + 0 | 22 |
| 1 | 22 × 2 + 1 | 45 |

Comprueba con tarjetas. Están activas 32, 8, 4 y 1, que juntas dan 45.

### Ejercicio guiado

Escribe 19 en el panel y vuelve a leerlo de izquierda a derecha.

> [!tip]- Pista
> Busca primero la tarjeta más grande que puedas pagar con 19. Usa cada tarjeta una sola vez.

> [!success]- Solución
> Toma 16 y quedan 3. Salta 8 y 4. Toma 2 y queda 1. Toma 1 y queda 0. Las decisiones dan `10011`. Al duplicar y añadir en cada paso se obtiene 1, 2, 4, 9 y finalmente 19.

### Ahora tú

Programa la lectura de un panel. Recibes texto entre comillas. `for cifra in texto` recorre sus signos, `int(cifra)` convierte un dígito en cantidad y `*` multiplica. Devuelve `None`, que significa «sin resultado», si no hay cifras o si alguna es distinta de 0 y 1. Solo admitimos cantidades sin signo.

```python ejercicio
def leer_panel(texto):
    # Devuelve la cantidad o None.
    return None
# --- pruebas
assert leer_panel("101101") == 45, "Duplica antes de añadir cada cifra"
assert leer_panel("0") == 0, "El cero es una lectura válida"
assert leer_panel("00101") == leer_panel("101") == 5, "Los ceros iniciales no pesan"
assert leer_panel("") is None, "La pantalla vacía no indica cero"
assert leer_panel("-1") is None, "Este panel no admite signos"
assert leer_panel("102") is None, "El dos no es una cifra binaria"
assert leer_panel("1000") == 8, "Cada cero final duplica la cantidad"
```

> [!success]- Solución
> ```python
> def leer_panel(texto):
>     if texto == "":
>         return None
>     total = 0
>     for cifra in texto:
>         if cifra not in "01":
>             return None
>         total = total * 2 + int(cifra)
>     return total
> ```

> [!warning] Error frecuente
> **Sumar las marcas en lugar de sus valores.** Contar unos funciona en una lista de asistencia. En `1000` hay un solo uno, pero está sobre la tarjeta de 8.

### Transferencia

Un almacén agrupa cuatro cajitas en una caja y cuatro cajas en un paquete. ¿Qué cantidad de cajitas indica `102` si los lugares son paquetes, cajas y cajitas?

> [!success]- Solución
> Un paquete contiene 4 × 4 = 16 cajitas. No hay cajas sueltas. Añade 2 cajitas y obtienes 18. Con el otro método, empiezas por 1, haces 1 × 4 + 0 = 4 y luego 4 × 4 + 2 = 18.

## Profundizar

### Formalización

Llama b al tamaño de cada grupo, un número entero al menos igual a 2. Llama d al valor de la próxima cifra, desde 0 hasta b menos uno. Si v es el valor de la parte ya leída, el valor nuevo es `v × b + d`. Empieza con v igual a cero. Esta regla funciona porque cada lugar se mueve una posición al añadir la cifra [1].

### Límites

Recuperar la cantidad no recupera el ancho del panel. Tanto `00101` como `101` indican cinco. Guarda también el número de lugares si importa el aspecto original.

### Dónde se usa

Puedes contrastar una lectura de luces con el total de un contador sin cambiar el aparato.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En una escritura binaria cada lugar vale el doble del que tiene a su derecha y el de la derecha del todo vale uno [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Comprobar una conversión por dos métodos independientes.
- **Comprueba sin mirar.** ¿Cuánto vale `1101` en base dos? 8 + 4 + 1 = 13.
- **Si fallaste.** Reconstruye las tarjetas de [[valor-posicional|Valor posicional]] y vuelve a leer el panel.
- **Para qué sirve lo siguiente.** [[codificacion-de-texto|Codificación de texto]] muestra cómo dar a las mismas marcas un significado acordado.

## Fuentes

1. [Steve Ward · Information, §3.2.1.1 Binary Integers](https://computationstructures.org/notes/information/notes.html) · inglés. Consulté el peso de las posiciones y la escritura de una cantidad en distintas bases.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
