# ¿Por qué el segundo brazo gira cuando solo mueves la primera articulación?

Dibuja dos eslabones planos de longitud uno. Compara ángulos articulares relativos de 90 y 0 grados con 90 y −90 grados.

## Sistemas de referencia

La segunda articulación mide su giro respecto del primer eslabón. Por ello, x = cos(q₁) + cos(q₁ + q₂) e y = sen(q₁) + sen(q₁ + q₂). Las posiciones pedidas son (0, 2) y (1, 1). Sumar dos vectores con ángulos absolutos q₁ y q₂ daría una posición incorrecta.

## Sensibilidad local

Mantén el brazo extendido y gira el primer eje un ángulo pequeño en radianes. La punta se desplaza aproximadamente dos veces ese ángulo en dirección tangencial. Plega el segundo eslabón 180 grados y repite. La punta permanece en el origen dentro de la precisión numérica.

## Evidencia de dominio

Predice tres posiciones y comprueba que con dos eslabones unitarios la distancia al origen nunca supera dos.
