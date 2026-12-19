---
id: limite
titulo: Límite
aliases:
  - límites
area: calculo-y-analisis
temario:
  - swe-17-12
requiere:
  - cuantificador
  - distancia
  - funcion
  - real
recomienda:
  - prueba
mecanismos:
  - distancia
  - funcion
  - cuantificador
problema: ¿Cómo precisar la tendencia sin evaluar en el punto?
mecanismo: Para toda tolerancia positiva de salida debe existir un radio positivo de entrada que funcione en todo el entorno perforado del dominio. El punto debe ser de acumulación.
prueba: "Para f(x)=2x cerca de 3, ¿qué radio basta para error menor que ε?"
contraste: "ε/2, porque la distancia a 6 es dos veces la distancia a 3."
nucleo: true
modulo: "15"
bases_propuestas:
  - funcion
  - real
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Límite

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [openstax.org](https://openstax.org/books/calculus-volume-1/pages/2-2-the-limit-of-a-function) · openstax.org
2. [OpenStax, Calculus I, §2.5](https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit) · openstax.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> El **límite** describe el valor al que se acerca la salida de una [[funcion|función]] al acercar su entrada a un punto. Preguntamos si podemos controlar el error de salida haciendo suficientemente pequeño el error de entrada.
>
> La franja horizontal azul representa la tolerancia de salida $\varepsilon$ y la vertical, el radio $\delta$ elegido para la entrada. Prueba a reducir ambas alrededor de $(1,2)$.
>
> %% web:grafica limite %%
>
> ## Un hueco en una gráfica
>
> Considera $f(x)=(x^2-1)/(x-1)$. En $x=1$ no hay cociente. Para cualquier otro $x$ podemos factorizar el numerador y cancelar $x-1$. Queda una recta con un hueco en $(1,2)$.
>
> $$
> 0<|x-1|\quad\Longrightarrow\quad |f(x)-2|=|x-1|.
> $$
>
> Si quieres un error menor que una milésima, basta pedir que la [[distancia|distancia]] de la entrada a uno sea positiva y menor que una milésima. Esta igualdad funciona para cualquier tolerancia positiva.
>
> ## La definición y su orden
>
> Sea $a$ un punto de acumulación del dominio $D$. Para que $L$ sea el límite se exige
>
> $$
> \forall\varepsilon>0\;\exists\delta>0\;\forall x\in D:\quad
> 0<|x-a|<\delta\Rightarrow |f(x)-L|<\varepsilon.
> $$
>
> Lee los [[cuantificador|cuantificadores]] como un juego. Alguien escoge el error admisible. Tú eliges un radio. La otra persona puede elegir **cualquier** entrada válida dentro de ese radio, salvo el propio punto. Debes ganar siempre. En el caso del hueco elige $\delta=\varepsilon$.
>
> ## Un caso que falla
>
> Una función vale cero a la izquierda del origen y uno a la derecha. Por diminuta que sea la ventana, hay salidas separadas una unidad. Explica por qué ningún candidato puede quedar a distancia menor que $1/3$ de las dos.
>
> ## Para continuar
>
> Compara con [[continuidad|continuidad]] y [[derivada|derivada]]. Lee [OpenStax, Calculus I, §2.5](https://openstax.org/books/calculus-volume-1/pages/2-5-the-precise-definition-of-a-limit).
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Para f(x)=2x, una distancia de 0,01 a 3 produce una distancia de 0,02 a 6. La tolerancia exigida al resultado dicta la precisión de entrada.
>
> **Construye** · Construye una tabla con tres tolerancias. Elige primero el error permitido, después el radio. Demuestra que sirve para todos los puntos interiores.
>
> **Investiga** · ¿Basta una tabla finita para descartar una oscilación entre dos muestras?
