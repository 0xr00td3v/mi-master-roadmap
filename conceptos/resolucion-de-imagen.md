---
id: resolucion-de-imagen
titulo: Resolución de imagen
requiere:
  - pixel
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cuántos cuadritos necesito si duplico los dos lados de un dibujo?"
prueba: "Dibuja una cuadrícula de cuatro por tres, dobla ambos lados y explica cuánto crece el total."
---
# Resolución de imagen

## Entender

### La situación

Preparas un mosaico para una pared. El boceto tiene cuatro azulejos a lo ancho y tres filas. La pared grande admite el doble de azulejos en cada dirección. **¿Alcanzará con comprar el doble de azulejos en total?** Dibuja primero las dos paredes.

> [!tip]- Pista
> Duplica el ancho dejando la altura quieta. Después duplica la cantidad de filas del dibujo nuevo.

### Lo que acabas de ver

Cada lugar de la cuadrícula de una imagen guarda un [[pixel|píxel]]. Escribimos primero cuántos hay a lo ancho y después a lo alto [1]. Aquí llamamos **resolución de imagen** a ese par de medidas en píxeles.

```text
Original      Doble ancho     Ambos lados al doble
oooo          oooooooo        oooooooo
oooo          oooooooo        oooooooo
oooo          oooooooo        oooooooo
                              oooooooo
                              oooooooo
                              oooooooo
```

De 4 × 3 pasas a 8 × 3 y finalmente a 8 × 6. Los totales pasan de 12 a 24 y después a 48. Necesitas cuatro veces la cantidad inicial.

## Hacer

### Ejemplo resuelto

Un icono de 3 × 2 tiene tres lugares en la primera fila y tres en la segunda. En total son seis. Para cada lugar guarda tres cantidades, una de rojo, otra de verde y otra de azul [1]. Si cada cantidad ocupa un byte, una fila necesita 3 × 3 = 9 bytes. Dos filas necesitan 9 × 2 = 18 bytes de colores.

Girar el icono un cuarto de vuelta lo deja en 2 × 3. Siguen siendo seis lugares y 18 bytes bajo el mismo acuerdo.

### Ejercicio guiado

Un mosaico de 6 × 2 y otro de 4 × 3, ¿pueden usar los mismos doce azulejos? ¿Se ven necesariamente iguales?

> [!tip]- Pista
> Compara primero los totales. Después mira dónde acaba la primera fila en cada uno.

> [!success]- Solución
> Sí, ambos usan doce. En el primero, el quinto azulejo sigue en la primera fila. En el segundo ya empieza la siguiente. La forma y la posición de cada color importan.

### Ahora tú

El formato de imagen PNG exige que las dos medidas sean mayores que cero [1]. Programa el recuento para medidas enteras. Si alguna es inválida, devuelve `None`. En Python `or` indica que basta con que se cumpla una de las dos condiciones y `*` multiplica.

```python ejercicio
def pixeles(ancho, alto):
    # Recibe las dimensiones de una imagen.
    return 0
# --- pruebas
assert pixeles(1, 1) == 1, "La imagen más pequeña tiene un lugar"
assert pixeles(4, 3) == pixeles(3, 4) == 12, "Girar conserva el total"
assert pixeles(8, 6) == 48, "Se duplicaron las dos medidas"
assert pixeles(0, 3) is None and pixeles(3, 0) is None, "No hay filas vacías válidas"
assert pixeles(0, 0) is None, "Una imagen vacía no es válida aquí"
assert pixeles(-2, -3) is None, "Comprueba los lados antes de multiplicar"
```

> [!success]- Solución
> ```python
> def pixeles(ancho, alto):
>     if ancho <= 0 or alto <= 0:
>         return None
>     return ancho * alto
> ```

> [!warning] Error frecuente
> **Usar solo el total para reconstruir la forma.** Seis colores podrían llenar tres columnas y dos filas o dos columnas y tres filas. Guarda también las medidas.

### Transferencia

Una cámara entrega imágenes de 640 × 480. Para transmitir una imagen sin reducir datos reservas tres bytes por píxel. ¿Cuánto espacio necesitas solo para los colores?

> [!success]- Solución
> Hay 640 × 480 = 307 200 lugares. Cada uno usa tres bytes, así que se necesitan 921 600 bytes.

## Profundizar

### Formalización

Si a cuenta columnas y h cuenta filas, cada una de las h filas contiene a píxeles. El total es `a × h`. Duplicar cada lado produce `(2 × a) × (2 × h) = 4 × a × h`. El número de bytes por píxel es una decisión aparte.

### Límites

Mostrar la misma imagen sobre una pared más grande puede agrandar cada cuadrito sin crear información nueva. El tamaño del archivo tampoco se deduce solo de sus medidas. Puede incluir instrucciones para guardar las repeticiones de forma compacta.

### Dónde se usa

Antes de reservar memoria para una cámara, separa las dimensiones, el espacio por píxel y el número de imágenes que necesitas conservar.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> El formato PNG declara por separado ancho y alto en píxeles, ambos positivos [1]. La imagen de referencia organiza los píxeles en filas y columnas y permite guardar cantidades de rojo, verde y azul por separado [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Calcular cuántos lugares tiene una imagen y justificar el espacio bajo un acuerdo explícito.
- **Comprueba sin mirar.** ¿Una imagen de 6 × 4 tiene el doble de lugares que una de 3 × 2? Tiene cuatro veces la cantidad de lugares, 24 frente a 6.
- **Si fallaste.** Vuelve a [[pixel|Píxel]] y numera las casillas fila a fila.
- **Para qué sirve lo siguiente.** En [[muestreo-de-audio|Muestreo de audio]] contarás medidas repartidas a lo largo del tiempo.

## Fuentes

1. [W3C · Portable Network Graphics (PNG) Specification (Third Edition), Reference image y §11.2.1 IHDR Image header](https://www.w3.org/TR/png-3/) · inglés. Leí la estructura rectangular, los componentes de color y las restricciones del ancho y el alto.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
