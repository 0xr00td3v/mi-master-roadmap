---
id: simulacion
titulo: Simulación
area: graficos-y-tecnicas-interactivas
temario:
  - cs-git-simulation
requiere:
  - movimiento
  - modelo
  - algoritmo
lecturas:
  - "https://fncbook.com/euler/"
problema: ¿Qué se pierde entre dos instantes del modelo?
mecanismo: Para una velocidad v avanza desde x hasta x+v·Δt. Con v(t)=2t y pasos de 1 s desde cero se estiman 2 m tras 2 s.
prueba: ¿Qué predice un paso de medio segundo?
contraste: Se obtienen 3 m frente a los 4 m exactos. Comparar pasos permite estimar el sesgo.
nucleo: true
estado_redaccion: borrador
autor_esqueleto: ia
---
# Simulación

Para una velocidad v avanza desde x hasta x+v·Δt. Con v(t)=2t y pasos de 1 s desde cero se estiman 2 m tras 2 s.

## Taller guiado

> Propuesta de IA para contrastar con la lectura principal.

Cada paso de una simulación usa una aproximación local. El error acumulado puede cambiar aunque la duración simulada se mantenga.

**Construye** · Simula dos segundos con v(t)=2t y una tabla de columnas tiempo, velocidad y posición. Reduce el paso a la mitad sin cambiar la duración.

**Investiga** · Compara con una actualización que usa la velocidad del punto medio. ¿Cuándo coincide con la integral exacta?
