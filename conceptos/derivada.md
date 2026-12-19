---
id: derivada
titulo: Derivada
aliases:
  - derivadas
  - cálculo
  - diferenciación
area: calculo-y-analisis
temario:
  - swe-17-12
requiere:
  - limite
  - fraccion
recomienda:
  - algebra
  - continuidad
mecanismos:
  - limite
se_aplica_en:
  - grad
  - movimiento
contrasta_con:
  - continuidad
problema: ¿Cómo medir cambio instantáneo si dividir entre cero carece de sentido?
mecanismo: Toma el límite del cociente de incrementos con paso distinto de cero.
prueba: ¿Qué falla para el valor absoluto en cero?
contraste: "Los cocientes laterales tienden a −1 y 1, sin derivada bilateral."
nucleo: true
modulo: "15"
bases_propuestas:
  - limite
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Derivada

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [openstax.org](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative) · openstax.org
2. [Derivada en Wikipedia](https://es.wikipedia.org/wiki/Derivada) · es.wikipedia.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> La **derivada** de una [[Atlas por capas#Función|función]] mide la rapidez con la que cambia su valor respecto a una variable. Geométricamente, es la pendiente de la [[derivada#Interpretación geométrica|recta tangente]] a la curva en un punto. En [[Física para la computación|física]], la derivada de la posición respecto al tiempo es la velocidad instantánea.
>
> %% web:grafica tangente %%
>
> ## Definición formal
>
> Sea $f$ una función real definida en un intervalo abierto que contiene a $a$. Su derivada en $a$ se define mediante el [[Atlas por capas#Límite|límite]] del cociente de incrementos, siempre que exista y sea finito.
>
> $$
> f'(a)=\lim_{h\to 0}\frac{f(a+h)-f(a)}{h}
> $$
>
> El numerador indica cuánto cambió el valor de la función. El denominador mide cuánto avanzamos en el eje horizontal. Tomamos pasos $h$ distintos de cero y preguntamos si las pendientes se aproximan al mismo número por ambos lados. Sustituir $h=0$ directamente produciría una división entre cero.
>
> ## Interpretación geométrica
>
> Marca $P=(a,f(a))$ y $Q=(a+h,f(a+h))$ en una gráfica. La recta por los dos puntos es la **secante**. Si acercas $Q$ a $P$, su pendiente puede tender a un valor único. En ese caso la recta que pasa por $P$ con esa pendiente es la **tangente**.
>
> La tangente sirve como aproximación local. Para un paso pequeño, el cambio de altura se aproxima por $f'(a)h$. ¿Cuánto error introduces al duplicar el paso en una parábola?
>
> ## Ejemplo resuelto
>
> Para $f(x)=x^2$ el cociente se simplifica antes de tomar el límite. Usamos la propiedad distributiva y cancelamos un factor no nulo.
>
> $$
> \frac{(a+h)^2-a^2}{h}=\frac{2ah+h^2}{h}=2a+h
> $$
>
> Por tanto $f'(a)=2a$. En $a=3$ la pendiente es $6$. Un paso de $0{,}1$ predice un aumento de $0{,}6$ y el aumento real es $0{,}61$. La diferencia es exactamente $h^2$. Reduce el paso a la mitad y cuantifica el error absoluto.
>
> ## ¿Cuándo falla?
>
> Para $f(x)=|x|$ en cero, el cociente es $|h|/h$. Dibuja los dos lados en tu cuaderno. ¿Qué pendientes obtienes con pasos positivos y negativos?
>
> > [!tip]- Contrastar mi razonamiento
> > A la derecha la pendiente vale $1$ y a la izquierda vale $-1$. Aunque hay [[Atlas por capas#Continuidad|continuidad]], las pendientes no coinciden y la derivada bilateral en cero no existe.
>
> ## Ejercicios
>
> 1. Predice la inclinación de la tangente para $a=-1$, $0$ y $1$. Comprueba tus dibujos en la gráfica.
> 2. Reconstruye la definición para $f(x)=3x^2+2$ sin recurrir a una regla de derivación.
> 3. Transfiere la idea al movimiento de un péndulo en [[Cómo contrastar un modelo]]. ¿Dónde esperas que se anule la velocidad?
>
> ## Referencias
>
> - [OpenStax, Calculus I, §3.1 · Defining the Derivative](https://openstax.org/books/calculus-volume-1/pages/3-1-defining-the-derivative).
> - [[Del conteo al límite|Laboratorio de límites y derivadas]] · [[14 · Física y simulación]].
> - [Derivada en Wikipedia](https://es.wikipedia.org/wiki/Derivada).
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Una posición s(t)=t² permite calcular velocidades medias. Entre 2 y 2+h obtienes 4+h. ¿Qué número predices cuando h se acerca a cero?
>
> **Construye** · Dibuja dos secantes con h positivo y negativo. Comprueba que ambas conducen a la misma pendiente y compara con el valor absoluto en cero.
>
> **Investiga** · Investiga por qué los programas de diferenciación automática requieren reglas para operaciones con esquinas.
