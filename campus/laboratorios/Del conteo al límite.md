# Del conteo al límite

[[Estudiar por capas]] · [[F4 · Número y representación]] · [[Capas.pdf|Hojas 2 y 3]]

Antes de leer cualquier fórmula escribe qué objeto describe y para qué entradas se supone válida. Distingue el significado de un signo, la verdad de una proposición y la utilidad de una aproximación. El siguiente recorrido reconstruye motivaciones matemáticas. La cronología histórica se investiga por separado.

## Caso 1 · Por qué aparece una división entre dos

**Problema**. Para tres filas de asientos con 1, 2 y 3 sitios, dibuja dos escaleras iguales. Gira una media vuelta y forma un rectángulo. Repite con cuatro filas. ¿Cuántos rectángulos de qué dimensiones hacen falta para contar una sola escalera?

Para n natural positivo llama S a la suma de 1 hasta n. Escribe la suma hacia delante y hacia atrás, alineando columnas. En la posición i coinciden i y n+1−i. Justifica que cada pareja suma n+1 y que hay n columnas incluso para n impar.

> [!tip]- Del dibujo a la prueba
> Sumar las dos filas cuenta cada término dos veces. Por tanto 2S=n(n+1). La división entre dos elimina esa duplicación. Uno de dos enteros consecutivos es par, así que el resultado es entero. El caso vacío n=0 también satisface la fórmula.

**Transferencia**. La suma del reto de C empieza en cero y termina justo antes de n. Dibuja el rectángulo correspondiente y reconstruye n(n−1)/2. Para n=4 obtén 6 y explica la diferencia con 10. ¿Qué riesgo habría al calcular primero el producto en un tipo de ancho limitado? Consulta [[F7 · Algoritmo y demostración]].

## Caso 2 · Por qué no siempre puedes cancelar

La fracción (x²−1)/(x−1) se simplifica usando la distributividad. Antes de operar escribe los valores permitidos. Compara las dos expresiones en x=0, 0,9, 1, 1,1 y 2. Dibuja un círculo vacío donde falte un valor.

> [!tip]- Dónde está el límite
> Para x distinto de 1, el numerador es (x−1)(x+1). Cancelar equivale a dividir por un número distinto de cero. Cerca de 1 la diferencia entre x+1 y 2 es exactamente x−1. Cualquier distancia al 1 menor que ε da un error menor que ε. El límite vale 2 aunque la expresión inicial no defina valor en 1.

**Pregunta de filosofía matemática**. ¿Dos reglas que coinciden en todos los puntos donde ambas están definidas describen siempre la misma función? Fija el dominio antes de responder. Contrasta con [[F6 · Funciones y cambio]] y [[Atlas por capas#Límite|Límite]].

## Caso 3 · De dos puntos a una derivada

**Problema**. En un movimiento ideal la posición en metros es el cuadrado del tiempo expresado en segundos. Si en el instante 3 s el objeto está a 9 m, ¿puedes dividir 9 entre 3 para hallar su velocidad en ese instante? Distingue media e instantánea.

Toma otro instante separado por h segundos. Dibuja la recta por ambos puntos y separa los incrementos horizontal y vertical. Para h distinto de cero, el cociente vale

$$
\frac{(3+h)^2-3^2}{h}=\frac{6h+h^2}{h}=6+h.
$$

Calcula con h igual a 1, 0,1, −0,1 y −0,01. ¿Qué garantiza la tendencia para todos los pasos suficientemente pequeños? La distancia al valor 6 es el valor absoluto de h. Para una tolerancia positiva cualquiera, basta un paso de magnitud menor que ella. Esto demuestra el límite en las unidades elegidas. Una tabla finita por sí sola deja casos pendientes.

**Rompe el modelo**. Repite en cero para el valor absoluto de x. Dibuja una V y calcula dos pendientes laterales. Después plantea una versión con datos de un instrumento que solo mide centímetros enteros.

> [!tip]- Contraste
> En el modelo cuadrático la velocidad instantánea a los tres segundos es 6 m/s y la media desde cero es 3 m/s. En la V los cocientes son −1 a la izquierda y 1 a la derecha. La función es continua y carece de derivada bilateral en cero. La resolución finita puede ocultar cambios pequeños aunque el modelo sea derivable.

## Caso 4 · De contar a condicionar

Construye una tabla de cien solicitudes de biblioteca. Diez tienen retraso y ocho de esas reciben aviso. Entre las demás, doce reciben aviso por error. Define R como retraso y A como aviso.

1. Completa las cuatro celdas y los totales de filas y columnas.
2. Primero recorta solo la fila R. Después recupera toda la tabla y recorta solo la columna A. ¿Qué proporción corresponde a cada pregunta?
3. Escribe el peso de la casilla compartida de dos maneras. Despeja la probabilidad de R dado A suponiendo que hay avisos.

> [!tip]- Reconstrucción de Bayes
> Ocho de diez retrasos reciben aviso, pero solo ocho de veinte avisos corresponden a retrasos. La intersección vale 8/100. Por definición P(R y A)=P(A dado R)P(R)=P(R dado A)P(A). Dividir por P(A) produce la inversión. Sin avisos esa fracción deja de estar definida.

**Lleva la idea más lejos**. Cambia la frecuencia de retrasos manteniendo las tasas de aviso de cada grupo. ¿Qué predicción sobre la fiabilidad de un aviso debes revisar?

## Lecturas y criterio de salida

Consulta [[lehman-mcs]] para pruebas y probabilidad condicional, [OpenStax Calculus I §2.5](https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit) para el límite y [§3.1](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative) para la derivada. Antes de pasar a otra materia, reconstruye un argumento sin su fórmula inicial, escribe dónde usaste una hipótesis y presenta otro ejemplo donde esa hipótesis falla.
