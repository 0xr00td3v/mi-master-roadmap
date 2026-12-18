# ¿Cuándo una regla determina un resultado?

[[F5 · Conjuntos y relaciones|Anterior]] · [[Antes de programar]] · [[F7 · Algoritmo y demostración|Siguiente]]

Vuelve al diagrama de préstamos. Si te doy «Ana», ¿hay exactamente un ejemplar que puedas devolver como respuesta? ¿Qué ocurre en el sentido inverso?

## De una relación a una función

Una función total desde un dominio hacia un codominio asigna a cada entrada exactamente una salida. Dos entradas pueden compartir salida. Si cada ejemplar prestado tiene un único lector, el mapa de ejemplares prestados a lectores es una función. Para incluir ejemplares disponibles necesitas ampliar las salidas con «sin préstamo» o restringir la regla.

## De una tabla al álgebra

Una máquina tarda dos minutos en prepararse y tres por libro. Define t(n) = 2 + 3n para un lote de n libros que requiere preparación. Anota t(0), t(1), t(2) y t(4). ¿Qué significa t(0) en este modelo? Dibuja puntos sobre una gráfica con unidades. ¿Tiene sentido n=1,5?

El cambio por libro se calcula dividiendo una diferencia de tiempos por la diferencia de cantidades. Si otra máquina usa s(n) = 8 + n, ¿a partir de qué tamaño conviene la segunda? Deshaz la misma operación en ambos lados de la igualdad y comprueba la respuesta con dos filas.

> [!tip]- Contraste
> Los tiempos son 2, 5, 8 y 14. El modelo cobra preparación aun para un lote vacío. Se igualan cuando 2n=6, es decir n=3. A partir de cuatro libros la segunda tarda menos. La recta continua es una extensión de un dominio de conteos enteros.

**Defensa F6** · Ahora la primera máquina admite tres libros por lote. Para cuatro libros se requieren dos preparaciones. Redibuja la tabla del 1 al 7. Identifica dónde se rompe el supuesto lineal y explica qué mide la pendiente.

**Para leer** · [[MEL-02 - Lenguaje algebraico y ecuaciones lineales]] y [[MEL-06 - Funciones]]. Más adelante compara una tasa media con la [[Def · Derivada|derivada]].
