[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Asignación de memoria]]

# ¿Cuándo deja de ser válido un puntero?

**Base sugerida** · [[03 · Bytes y representación]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Una reserva tiene duración limitada. Al liberar el bloque quedan inválidos sus [[Def · Alias|alias]]. Un [[Def · Arena|asignador de arena]] entrega segmentos de un [[Def · Búfer|búfer]] y recupera el conjunto al reiniciarlo.

Una arena puede dejar huecos para cumplir las exigencias de [[Def · Alineación|alineación]]. Dibuja dos reservas con distinto tamaño y alineación.

**Lectura focal** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf). Busca el mecanismo que explica tu predicción.

## Laboratorio
Dibuja una arena de 32 [[Def · Byte|bytes]]. Implementa reservas de bytes con cursor y rechazo cuando pedido supera capacidad menos cursor. Mantén cursor dentro del búfer.

## Prueba sin ayuda
Prueba 12, 20 y 1 bytes. ¿Dónde queda el cursor tras fallar?

> [!tip]- Contraste y criterio de salida
> Devuelve NULL en el tercer pedido y conserva 32. Explica por qué faltaría tratar la alineación para almacenar otros tipos.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 4 en [[Manual de estudio]].
