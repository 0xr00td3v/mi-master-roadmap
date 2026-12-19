# Cómo contrastar un modelo

[[Estudiar por capas]] · [[F2 · Evidencia y modelos]] · [[Capas.pdf|Hoja 4]] · [[14 · Física y simulación]]

## Física · ¿Por qué vuelve un péndulo?

Dibuja una masa ideal suspendida de un hilo inextensible de longitud L. Marca gravedad, tensión y ángulo θ respecto a la vertical. Proyecta el peso en la dirección tangente. La tensión ideal apunta a lo largo del hilo. La componente restauradora del peso es −mg sen θ. El signo devuelve la masa hacia la vertical.

El arco es Lθ con θ en radianes. Igualando fuerza tangencial y masa por aceleración obtenemos

$$
m L\theta''=-mg\sin\theta,\qquad \theta''=-\frac{g}{L}\sin\theta .
$$

¿Qué ha permitido cancelar m? ¿Dónde se rompería esta independencia si hubiera rozamiento proporcional a la velocidad? Para ángulos pequeños, sen θ se aproxima por θ. Una función coseno de frecuencia angular ω tiene segunda derivada igual a −ω² veces la propia función. Sustitúyela y deduce el periodo.

> [!tip]- Predicción antes de medir
> En esta aproximación ω²=g/L y T=2π√(L/g). El cociente L/g tiene unidades de segundos cuadrados. Cuadruplicar L duplica el periodo. El periodo del modelo lineal es independiente de la amplitud. El péndulo ideal sin linealizar sí depende de ella.

%% web:grafica pendulo %%

**Experimento**. En [PhET, laboratorio de péndulo](https://phet.colorado.edu/es/simulations/pendulum-lab) conserva gravedad y rozamiento, elige una amplitud pequeña y dos longitudes con razón cuatro. Cronometra diez ciclos y divide por diez. Repite partiendo de una amplitud grande. Anota la configuración, el criterio para un ciclo completo y el error frente al modelo lineal. Una simulación contrasta dos modelos. Para contrastar con el mundo hacen falta datos físicos.

## Señales · ¿Qué destruye una medición?

Dibuja ondas de 1 y 3 Hz. Muestra ambas cada medio segundo empezando con fase cero. En ambos casos las muestras del seno son cero. Más de esas mismas muestras no revelarán qué onda había. Cambia la cadencia y repite. Separa esta ambigüedad temporal de redondear la amplitud.

**Transferencia a química**. Una línea espectral informa de una diferencia de energía. Reconstruye E=hc/λ a partir de frecuencia y longitud de onda en vacío. Dobla λ, mantén constante el número de fotones y predice la energía total. ¿Qué deja de poder inferirse si desconoces el número? [[QUI-01 - Energía de un fotón y espectros]].

## Álgebra, estadística e IA · ¿Qué significa ajustar?

Usa tres puntos artificiales (1,2), (2,4) y (3,6). Supón que solo observas los dos primeros al elegir una regla. Una propuesta es y=wx. Escribe los errores para esos dos puntos, elévalos al cuadrado y suma. ¿Qué valor de w anula ambos? ¿Por qué no prueba que la relación real sea proporcional?

> [!tip]- Dos explicaciones que empatan
> La suma es 5(w−2)². Su mínimo está en w=2. Otra regla, y=2x+(x−1)(x−2), pasa por los mismos dos puntos y predice 8 donde la primera predice 6. El tercer punto distingue las dos reglas. Una vez usado para elegir, necesitas evidencia adicional para estimar rendimiento futuro.

**Cambia el objetivo**. Añade un dato atípico al conjunto de entrenamiento y compara el coste absoluto y el cuadrático de dos reglas candidatas. Explica qué decisión de valor conlleva penalizar tanto los errores grandes. Continúa con [[El tamaño de un paso]] y [[Del PDF a la ecuación]].

## Datos agregados y ciencias cognitivas

Dibuja la confianza que sientes antes de resolver cuatro preguntas y registra los aciertos después. Compara tu puntuación con predecir siempre 0,5 en [[COG-01 - Recuerdo diferido y calibración de confianza]]. Conserva también los fallos. Si solo registras días buenos cambias la muestra. Lleva el mismo argumento a colecciones de datos agregados. ¿Qué conclusiones dependen del denominador y del modo de selección?

**Entrega** · Una predicción previa, un dibujo con unidades, una medición o cálculo, una discrepancia y un límite de generalización. Fuentes sugeridas en [OpenStax University Physics I, péndulos](https://openstax.org/books/university-physics-volume-1/pages/15-4-pendulums), [[shannon-1949]] y [[MSF-Statistics - Estadística]].
