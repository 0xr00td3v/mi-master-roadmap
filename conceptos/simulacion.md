---
id: simulacion
titulo: Simulación
area: computacion-cientifica
requiere:
  - movimiento
  - modelo
  - algoritmo
problema: ¿Qué se pierde entre dos instantes del modelo?
mecanismo: Para una velocidad v avanza desde x hasta x+v·Δt. Con v(t)=2t y pasos de 1 s desde cero se estiman 2 m tras 2 s.
prueba: ¿Qué predice un paso de medio segundo?
contraste: Se obtienen 3 m frente a los 4 m exactos. Comparar pasos permite estimar el sesgo.
nucleo: true
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Simulación

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [fncbook.com](https://fncbook.com/euler/) · fncbook.com

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Para una velocidad v avanza desde x hasta x+v·Δt. Con v(t)=2t y pasos de 1 s desde cero se estiman 2 m tras 2 s.
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Cada paso de una simulación usa una aproximación local. El error acumulado puede cambiar aunque la duración simulada se mantenga.
>
> **Construye** · Simula dos segundos con v(t)=2t y una tabla de columnas tiempo, velocidad y posición. Reduce el paso a la mitad sin cambiar la duración.
>
> **Investiga** · Compara con una actualización que usa la velocidad del punto medio. ¿Cuándo coincide con la integral exacta?
