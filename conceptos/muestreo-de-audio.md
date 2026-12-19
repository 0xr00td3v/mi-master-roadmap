---
id: muestreo-de-audio
titulo: Muestreo de audio
requiere:
  - bit
modulo: 1G
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
problema: "¿Cómo guardo un sonido que cambia entre una medida y la siguiente?"
prueba: "Dibuja los instantes de medida de dos segundos a cuatro lecturas por segundo y calcula cuánto ocupan."
---
# Muestreo de audio

## Entender

### La situación

Mueves una cinta arriba y abajo mientras alguien la fotografía una vez por segundo. Cada vez que suena el disparador, la cinta está a la altura de tu cintura. **¿Podría otra persona asegurar mirando las fotos que nunca se movió?** Traza dos caminos posibles entre dos fotos.

> [!tip]- Pista
> Prueba primero una línea horizontal. Luego dibuja un camino que suba y vuelva al mismo punto antes de la siguiente foto.

### Lo que acabas de ver

Ambos dibujos pasan por los mismos puntos. Las fotos solo muestran lo ocurrido en los instantes elegidos.

Al grabar sonido, un micrófono produce una señal que cambia con el tiempo. El equipo toma medidas a intervalos iguales y guarda cada una como un número [1]. Cada medida es una **muestra**. Tomarlas así se llama **muestreo**. El número de medidas por segundo es la **frecuencia de muestreo**. Se expresa en hercios, abreviado Hz [1].

## Hacer

### Ejemplo resuelto

Usemos un ejemplo lento para verlo en papel. Mide cuatro veces por segundo durante dos segundos. Empieza en cero y termina justo antes de llegar a dos. Entre medidas transcurre un cuarto de segundo, es decir, 0,25 segundos.

| Tramo | Instantes en segundos | Total |
| --- | --- | --- |
| Primero | 0 · 0,25 · 0,50 · 0,75 | 4 |
| Segundo | 1 · 1,25 · 1,50 · 1,75 | 4 |

Has guardado ocho medidas. Si cada una se guarda en dos bytes, las ocho ocupan 16 bytes. Una serie de medidas que se guarda por separado se llama **canal**. Con dos canales, por ejemplo izquierdo y derecho, se necesitan 32 bytes en el mismo intervalo [1].

### Ejercicio guiado

Una grabadora guarda 8 000 medidas por segundo en un canal. Cada una usa dos bytes. ¿Cuánto ocupan tres segundos? ¿Y si se guardan dos canales?

> [!tip]- Pista
> Empieza por contar medidas de un solo canal. Luego calcula el espacio de cada serie.

> [!success]- Solución
> 8 000 × 3 = 24 000 medidas por canal. El primer canal ocupa 24 000 × 2 = 48 000 bytes. Dos canales ocupan 48 000 × 2 = 96 000 bytes.

### Ahora tú

Programa el tamaño de una grabación que usa dos bytes por medida. Trabaja con cantidades enteras. Admite duración cero. La frecuencia y los canales deben ser positivos. Devuelve `None` para un dato imposible. El signo `*` multiplica y `or` une motivos por los que se rechaza la entrada.

```python ejercicio
def espacio(hz, segundos, canales):
    # Devuelve solo el tamaño de las medidas en bytes.
    return 0
# --- pruebas
assert espacio(4, 2, 1) == 16, "Ocho medidas de dos bytes"
assert espacio(4, 2, 2) == 32, "Hay dos series distintas"
assert espacio(8000, 3, 1) == 48000, "Cuenta los tres segundos"
assert espacio(1, 1, 1) == 2, "El mínimo positivo da una medida"
assert espacio(4, 0, 1) == 0, "La grabación vacía no tiene medidas"
assert espacio(0, 1, 1) is None, "La frecuencia debe ser positiva"
assert espacio(4, 1, 0) is None, "Se necesita al menos un canal"
assert espacio(4, -1, 1) is None, "No hay tiempo negativo"
assert espacio(-1, 2, -1) is None, "Revisa cada dato antes de multiplicar"
```

> [!success]- Solución
> ```python
> def espacio(hz, segundos, canales):
>     if hz <= 0 or segundos < 0 or canales <= 0:
>         return None
>     return hz * segundos * canales * 2
> ```

> [!warning] Error frecuente
> **Contar dos veces la unión.** Parece natural incluir el instante 1 al final del primer segundo y al inicio del siguiente. Solo hay una medida en ese instante. Asignarla al tramo que comienza permite juntar grabaciones contiguas sin duplicar medidas.

### Transferencia

Una estación meteorológica toma una lectura de temperatura y otra de humedad cada segundo. ¿Cuántas medidas guarda en tres segundos? ¿Descarta esto una subida breve de temperatura entre lecturas?

> [!success]- Solución
> Guarda dos series de tres valores, seis en total. Una subida y bajada dentro del mismo segundo puede quedar oculta, como ocurrió con la cinta.

## Profundizar

### Formalización

Si f es el número de medidas por segundo y t es la duración en segundos enteros, hay `f × t` muestras por canal. Llama c al número de canales y b a los bytes por muestra. El espacio de las medidas es `f × t × c × b` [1]. Cambiar f altera la separación en el tiempo. Cambiar cuántos bits se reservan por medida altera cuántos valores distintos se pueden registrar [1].

### Límites

La cinta sirve para pensar en instantes. Una cámara mide una imagen y el grabador mide una señal. Si hay cambios demasiado rápidos para el ritmo elegido, pueden parecer cambios más lentos. Esa confusión se llama **aliasing** [1]. Usar más bits por lectura no añade instantes.

### Dónde se usa

Antes de grabar una entrevista puedes estimar la memoria necesaria. Para el archivo final hay que considerar también los datos que describen la grabación y si se reduce su tamaño.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> El audio digital representa una señal con medidas espaciadas regularmente [1]. El ritmo de las medidas, los bits de cada una, los canales y la duración determinan el tamaño de los datos sin comprimir [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Distinguir cuántas veces se mide de cuánto ocupa cada medida.
- **Comprueba sin mirar.** ¿Qué ocupa un canal a 8 000 Hz durante dos segundos con dos bytes por medida? 16 000 medidas y 32 000 bytes.
- **Si fallaste.** Dibuja la tabla de instantes y repasa [[byte|Byte]] si confundiste bits y bytes.
- **Para qué sirve lo siguiente.** [[compresion-sin-perdidas|Compresión sin pérdidas]] pregunta si se pueden recuperar todas las medidas guardando menos datos.

## Fuentes

1. [Audacity Manual · Digital Audio Fundamentals, Digital Audio Quality, Sample rates y Sample formats](https://manual.audacityteam.org/man/digital_audio.html) · inglés. Consulté la separación de las muestras, el efecto de medir demasiado despacio y el cálculo del tamaño.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
