[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Memoria virtual y paginación]]

# ¿Cómo encuentra la CPU un byte virtual?

**Base sugerida** · [[08 · Procesos y shell]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Una [[Def · Dirección virtual|dirección virtual]] se divide en [[Def · Página|página]] y [[Def · Desplazamiento|desplazamiento]]. La tabla da el [[Def · Marco físico|marco físico]] y permisos. El desplazamiento se conserva.

Una dirección virtual puede provocar un [[Def · Fallo de página|fallo de página]]. Distingue la ausencia de un marco físico de la falta de permiso.

**Lectura focal** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf). Busca el mecanismo que explica tu predicción.

## Laboratorio
Simula páginas de 16 [[Def · Byte|bytes]] y una tabla que envía la página 2 al marco 5. Traduce 35 y registra cada paso.

## Prueba sin ayuda
Compara 47 y 48. Marca la página 3 ausente.

> [!tip]- Contraste y criterio de salida
> 35 debe dar 83, 47 da 95 y 48 produce una falta. Generaliza a páginas de 32 bytes y añade una prueba.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 9 en [[Manual de estudio]].

**Para profundizar** · [[Del puntero a la memoria física]]
