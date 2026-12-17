# ¿Dónde está realmente el tercer elemento?

Supón que un array de cuatro enteros empieza en la [[Def · Dirección virtual|dirección virtual]] 28. En este modelo cada entero ocupa cuatro [[Def · Byte|bytes]] y cada [[Def · Página|página]] contiene 16 bytes. El [[Def · Puntero|puntero]] al elemento de índice 2 corresponde a 28 + 2 × 4 = 36.

## Una misma cuenta, dos escalas

El índice cuenta elementos. La traducción cuenta bytes. Divide 36 entre 16. El cociente 2 identifica la página y el resto 4 es el [[Def · Desplazamiento|desplazamiento]]. Si la tabla asigna la página 2 al [[Def · Marco físico|marco]] 5, la dirección física es 5 × 16 + 4 = 84.

Supón ahora que la página 1 se asigna al marco 9. Predice las cuatro direcciones antes de abrir la respuesta.

> [!tip]- Contrasta tu dibujo
> Las direcciones virtuales son 28, 32, 36 y 40. Las físicas son 156, 80, 84 y 88. El primer salto físico va hacia atrás aunque el array siga siendo contiguo para el programa.

## ¿Y si la página 2 está ausente?

Al intentar leer el segundo elemento puede producirse un [[Def · Fallo de página|fallo de página]]. Si el acceso es válido, el núcleo puede preparar el marco y reanudar la instrucción. En cambio, leer un quinto elemento ya viola los límites del array en C aunque la página esté presente. El traductor de direcciones desconoce esos límites.

**Experimenta** · [[02 · C y contratos]] · [[09 · Páginas y traducción]] · [OSTEP, paginación, PDF](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
