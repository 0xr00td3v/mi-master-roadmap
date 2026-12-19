---
id: pixel
titulo: Píxel
requiere:
  - representacion
problema: ¿Cómo guarda una foto mi celular?
prueba: ¿Cuántos bytes ocupa una imagen de 100 × 100 en RGB de 24 bits?
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Píxel

## Entender

### La situación

Toma una hoja cuadriculada. Pinta un dibujo sencillo, una casa, rellenando cada cuadro **entero** de un solo color. Ahora imagina que tienes que dictarle el dibujo por teléfono a alguien que tiene una hoja igual, sin verlo.

Antes de seguir, piensa: **¿qué le dirías, y en qué orden?**

> [!tip]- Pista
> Recorre la hoja fila por fila, como cuando lees.

### Lo que acabas de ver

Basta decir, para cada cuadro, **de qué color es**, siguiendo un orden acordado (fila por fila, de izquierda a derecha). Si además acuerdan un número para cada color (0 = blanco, 1 = rojo…), el dibujo entero se convierte en **una lista de números**.

Una foto en tu celular es exactamente eso, con muchísimos cuadros muy pequeños. Cada cuadro se llama **píxel** [1], y la cuadrícula completa con su cantidad de filas y columnas es la **resolución** [1].

```
fila 1:  0 0 1 0 0          0 = blanco
fila 2:  0 1 1 1 0          1 = rojo (tejado)
fila 3:  1 1 1 1 1          2 = marrón (pared)
fila 4:  0 2 2 2 0
fila 5:  0 2 0 2 0
```

## Hacer

### ¿Cómo se escribe un color con números?

La pantalla mezcla tres luces: **rojo, verde y azul** (RGB). Para cada píxel se guarda cuánta luz de cada una, de 0 (nada) a 255 (todo). Cada intensidad cabe en 8 bits, así que un píxel ocupa $3 \times 8 = 24$ bits [1].

| Color | Rojo | Verde | Azul |
| --- | --- | --- | --- |
| negro | 0 | 0 | 0 |
| blanco | 255 | 255 | 255 |
| rojo puro | 255 | 0 | 0 |
| amarillo (rojo + verde) | 255 | 255 | 0 |

Cuántos colores distintos hay: $256 \times 256 \times 256 = 2^{24} = 16\,777\,216$ [1].

### Ejemplo resuelto: cuánto ocupa una imagen

Una pantalla de $1920 \times 1080$ tiene $1920 \times 1080 = 2\,073\,600$ píxeles. A 3 bytes por píxel (24 bits), una imagen sin comprimir ocupa

$$2\,073\,600 \times 3 = 6\,220\,800 \text{ bytes} \approx 6{,}2 \text{ MB}.$$

### Ejercicio guiado

Una cámara de 12 megapíxeles hace fotos de $4000 \times 3000$. ¿Cuánto ocuparía una foto sin comprimir, con 3 bytes por píxel?

> [!tip]- Pista
> Primero el número de píxeles; luego multiplica por 3.

> [!success]- Solución
> $4000 \times 3000 = 12\,000\,000$ píxeles; por 3 bytes, $36\,000\,000$ bytes, unos 36 MB. Las fotos de un celular ocupan mucho menos porque se **comprimen**: se guardan de una forma más corta, a veces perdiendo detalles que el ojo apenas nota.

### Ahora tú

Con 8 bits por píxel en lugar de 24, ¿cuántos colores distintos se pueden representar? ¿Qué se gana y qué se pierde?

> [!success]- Solución
> $2^8 = 256$ colores [1]. Se gana espacio (un tercio del tamaño) y se pierden matices: un degradado de cielo puede verse en franjas.

> [!warning] Error frecuente: «más megapíxeles, mejor foto»
> Parece razonable: más píxeles, más detalle. Pero la resolución solo dice **cuántos** cuadros hay, no cuánta luz captó cada uno, ni el enfoque, ni la compresión. Una foto de 12 MP borrosa sigue siendo borrosa. Lo que la cuenta sí dice es cuánto **espacio** necesita sin comprimir.

### Transferencia

Un video dura 10 segundos, a 30 imágenes por segundo, cada una de $1920 \times 1080$ con 3 bytes por píxel. ¿Cuánto ocuparía sin comprimir?

> [!success]- Solución
> $10 \times 30 = 300$ imágenes; $300 \times 6\,220\,800 = 1\,866\,240\,000$ bytes, casi 1,9 GB por diez segundos. Sin compresión, el video sería impracticable.

## Profundizar

### Formalización

Una imagen digital en color es una función $I : \{0, \dots, H-1\} \times \{0, \dots, W-1\} \to \{0, \dots, 255\}^3$ que asigna a cada posición (fila, columna) un triple de intensidades. En memoria se guarda como una lista lineal: el píxel $(f, c)$ ocupa la posición $f \cdot W + c$, multiplicada por los bytes de cada píxel.

### Límites del modelo

- Un píxel no es un cuadradito físico con forma fija; es una muestra de color [1].
- 24 bits por píxel es el caso común en pantallas; hay formatos con más bits por canal, con transparencia (32 bits) o con otros modelos de color, como CMYK en imprenta [1].
- El sensor de la cámara no mide directamente RGB en cada píxel: el celular reconstruye el color, lo ajusta y lo comprime antes de guardarlo.

### Dónde se usa

Pantallas, cámaras, escáneres, imágenes médicas y la visión artificial, donde un programa recibe la cuadrícula de números y aprende a reconocer lo que hay en ella.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> El píxel es la unidad más pequeña de una imagen digital; suele dibujarse como un punto o un cuadrado, aunque no tiene forma fija [1]. El color de cada píxel se guarda con bits: en el modelo RGB de «color verdadero» se usan 8 bits para el rojo, 8 para el verde y 8 para el azul, 24 en total, lo que da 16 777 216 colores [1]. La resolución es el número de píxeles de la imagen, expresado como total (megapíxeles) o como ancho por alto [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Explicar cómo una imagen se convierte en números, calcular su tamaño sin comprimir y relacionar bits con número de colores.
- **Comprueba sin mirar.** ¿Qué color es $(0, 0, 255)$? ¿Cuántos bytes ocupa una imagen de $100 \times 100$ en RGB de 24 bits? Respuesta: azul y 30 000 bytes.
- **Si fallaste.** Repasa [[bit|Bit]], [[byte|Byte]] y [[sistema-binario|Sistema binario]].
- **Para qué sirve lo siguiente.** [[resolucion-de-imagen|Resolución de imagen]], [[espacio-de-color|Espacio de color]] y [[compresion-con-perdidas|Compresión con pérdidas]].

## Fuentes

1. [Wikipedia en español · «Píxel»](https://es.wikipedia.org/wiki/P%C3%ADxel) · CC BY-SA 4.0. Definición, profundidad de color de 8, 24 y 32 bits, RGB y CMYK, y resolución.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
