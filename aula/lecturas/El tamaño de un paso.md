# ¿Por qué un paso grande puede arruinar el aprendizaje?

Imagina que tu modelo predice siempre w y que tu única observación vale 3. El [[Def · Error cuadrático medio|error cuadrático medio]] es (w − 3)². Su [[Def · Gradiente|gradiente]] en una dimensión es 2(w − 3). Para reducir el error, resta al valor actual el gradiente multiplicado por una tasa h.

## Un cálculo que puedes hacer en papel

Parte de w = 0. El gradiente inicial vale −6. Con h = 0.25 el primer paso llega a 1.5. Con h = 1 llega a 6. El segundo caso recorre más distancia y termina con el mismo error de 9. ¿Dónde acaba después del segundo paso?

Resta 3 a ambos lados de la actualización. La nueva distancia con signo al objetivo vale (1 − 2h) veces la anterior. De ahí puedes deducir cuándo disminuye su magnitud.

> [!tip]- Comprueba los límites
> Para 0 < h < 1 la magnitud se reduce. Con h = 0.5 llegas en un paso. Con h = 1 alternas entre 0 y 6. Con h = 1.1 la magnitud crece. Estos límites dependen de la función concreta.

## El puente con la física

Si describes el movimiento con la ecuación w′ = −2(w − 3), aplicar el [[Def · Método de Euler|método de Euler]] produce exactamente la misma actualización. Un sistema continuo que vuelve al equilibrio puede parecer inestable en tu simulación. Repite con pasos cada vez menores hasta el mismo tiempo final. ¿Qué cambia si comparas siempre diez pasos?

**Practica** · [[14 · Física y simulación]] · [[15 · Aprendizaje automático]] · [D2L, descenso de gradiente](https://d2l.ai/chapter_optimization/gd.html)
