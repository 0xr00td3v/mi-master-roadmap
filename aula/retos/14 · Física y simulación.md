[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Física, electrónica e ingeniería de computadores]]

# ¿Por qué una órbita simulada puede ganar energía?

**Base sugerida** · [[Hoy]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
[[Def · Método de Euler|Euler]] avanza usando la pendiente local. En un [[Def · Oscilador|oscilador]] ideal con masa y constante unidad, la [[Def · Energía|energía]] es (x² + v²)/2.

El método de Euler aproxima el movimiento del oscilador. ¿Cómo separarías un error del algoritmo de una fuerza física real?

**Lectura focal** · [OpenStax · oscilaciones](https://openstax.org/details/books/university-physics-volume-1). Busca el mecanismo que explica tu predicción.

## Laboratorio
Con x=1 y v=0 actualiza simultáneamente x+h·v y v−h·x. Grafica energía hasta t=10 con h=0.1 y 0.01.

## Prueba sin ayuda
¿Qué cambia si actualizas primero la velocidad y usas su nuevo valor?

> [!tip]- Contraste y criterio de salida
> Deduce el factor 1+h² de la energía para Euler simultáneo y compara ambos métodos a igual tiempo físico.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 14 en [[Manual de estudio]].

**Para profundizar** · [[El tamaño de un paso]]
