---
id: entropia
titulo: Entropía de Shannon
aliases:
  - entropía
  - teoría de la información
area: telecomunicaciones-e-informacion
temario:
  - own-tel-01
requiere:
  - prob
  - logaritmo
recomienda:
  - bit
mecanismos:
  - prob
  - logaritmo
problema: ¿Cómo medir la incertidumbre media de una fuente discreta?
mecanismo: Para cada resultado de probabilidad positiva calcula el logaritmo en base dos de su probabilidad inversa. Promedia esos valores ponderando por su probabilidad.
prueba: Compara un símbolo seguro con una moneda justa.
contraste: El símbolo seguro aporta cero bits de incertidumbre. Cada cara de la moneda tiene sorpresa de un bit y el promedio vale un bit.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Entropía de Shannon

Para cada resultado de probabilidad positiva calcula el logaritmo en base dos de su probabilidad inversa. Promedia esos valores ponderando por su probabilidad.
