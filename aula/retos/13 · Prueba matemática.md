[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Algoritmos y estructuras de datos]]

# ¿Por qué la búsqueda binaria termina?

**Base sugerida** · [[Hoy]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Un [[Def · Invariante|invariante]] expresa qué candidatos quedan. Con [[Def · Intervalo semiabierto|intervalo semiabierto]] la diferencia entre extremos mide cuánto trabajo queda.

La [[Def · Búsqueda binaria|búsqueda binaria]] explota el orden. Rompe el orden de una pareja y busca un contraejemplo al invariante.

**Lectura focal** · [MIT · búsqueda](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/). Busca el mecanismo que explica tu predicción.

## Laboratorio
Implementa la primera posición con valor mayor o igual al objetivo. Escribe el invariante y prueba listas vacías y repetidas.

## Prueba sin ayuda
¿Qué ocurre si usas inicio = medio en dos elementos?

> [!tip]- Contraste y criterio de salida
> Compara con búsqueda lineal para todos los objetivos de 0 a 10 y demuestra que el intervalo decrece.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 13 en [[Manual de estudio]].
