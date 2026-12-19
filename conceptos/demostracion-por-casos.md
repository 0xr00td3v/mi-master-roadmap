---
id: demostracion-por-casos
titulo: Demostración por casos
requiere:
  - prueba
  - contraejemplo
problema: ¿Cómo sé que mi regla siempre funciona sin probar todos los casos?
prueba: Demuestra que el último dígito de n² nunca es 7.
modulo: "11"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Demostración por casos

## Entender

### La situación

En la actividad 11, el programa `print(personas - tazas)` mostró `-5` con 4 personas y 9 tazas. En la 12 lo corregiste: «si hay más personas que tazas, faltan `personas - tazas`; si no, faltan 0». Probaste con 0, con cantidades iguales, con falta y con exceso, y siempre acertó.

Ahora la pregunta difícil: **¿cómo sabes que acierta con cantidades que nunca probaste, como 1 000 000 de personas y 999 998 tazas?** Probar cien casos más no basta: siempre quedan infinitos sin probar.

Antes de seguir, piensa: **¿hay alguna forma de agrupar todas las situaciones posibles en pocos tipos?**

> [!tip]- Pista
> Para cualquier par de cantidades, ¿qué puede pasar al compararlas?

### Lo que acabas de ver

Toda situación cae en **uno de dos grupos**:

1. Hay **más personas que tazas**.
2. **No** hay más personas que tazas: hay las mismas o menos.

No existe una tercera posibilidad: dos cantidades cualesquiera, o la primera es mayor, o no lo es. Si demuestras que la regla acierta **en el grupo 1** y **en el grupo 2**, has demostrado que acierta **siempre**. Eso se llama **demostración por casos** [1][2].

Antes de esto conviene ver la otra cara: una sola situación en la que la regla falla basta para decir que **no** vale siempre. Esa situación se llama **contraejemplo**. El 4 y 9 del programa original fue un contraejemplo de la regla «faltan = personas − tazas».

## Hacer

### Ejemplo resuelto: la regla de las tazas

**Afirmación.** Para cualesquiera cantidades enteras no negativas $p$ (personas) y $t$ (tazas), si repartes una taza por persona hasta que no se pueda más, el número de personas sin taza es

$$f(p, t) = \begin{cases} p - t & \text{si } p > t \\ 0 & \text{si } p \le t. \end{cases}$$

**Demostración.** Dos casos, que cubren todos los pares porque siempre ocurre $p > t$ o $p \le t$.

- **Caso 1: $p > t$.** Cada taza va a una persona distinta, así que se forman $t$ parejas y se acaban las tazas. Quedan $p - t$ personas sin taza, que es positivo. La regla da $p - t$. Coincide.
- **Caso 2: $p \le t$.** Cada persona puede recibir una taza distinta, porque hay al menos tantas tazas como personas. Nadie queda sin taza: 0. La regla da 0. Coincide.

Como la regla acierta en los dos casos y no hay otros, acierta siempre. ∎

Fíjate en que no probaste ningún número concreto: el argumento sirve para **todos** a la vez.

### Ejercicio guiado

Demuestra por casos: **para todo entero $n$, el número $n(n+1)$ es par.**

> [!tip]- Pista
> Todo entero es par o impar. Un par se escribe $2k$ y un impar $2k + 1$, con $k$ entero.

> [!success]- Solución
> - **Caso $n$ par**, $n = 2k$: $n(n+1) = 2k(2k+1) = 2\,[k(2k+1)]$, que es par.
> - **Caso $n$ impar**, $n = 2k+1$: $n + 1 = 2k + 2 = 2(k+1)$, así que $n(n+1) = 2\,[(2k+1)(k+1)]$, par.
>
> Todo entero es par o impar, así que los dos casos lo cubren todo. ∎

### Ahora tú: primero un contraejemplo

Alguien afirma: «para todo número $x$, $x^2 > x$». Encuentra un contraejemplo. Después, propón una versión corregida que sí sea verdadera para los enteros y demuéstrala por casos.

> [!success]- Solución
> Contraejemplos: $x = 1$ ($1 = 1$), $x = 0$ ($0 = 0$) o $x = 0{,}5$ ($0{,}25 < 0{,}5$). Una versión verdadera: «para todo entero $x$, $x^2 \ge x$».
> - **Caso $x \le 0$:** $x^2 \ge 0$ y $x \le 0$, luego $x^2 \ge x$.
> - **Caso $x \ge 1$:** multiplicando $x \ge 1$ por $x > 0$ queda $x^2 \ge x$.
>
> Un entero que no es $\le 0$ es $\ge 1$: no hay enteros entre 0 y 1. Por eso los casos cubren todo. ∎ Con números reales falla en $0{,}5$: el hueco entre 0 y 1 deja de estar vacío.

> [!warning] Error frecuente: casos que no cubren todo
> «Caso $x > 0$ y caso $x < 0$» parece completo, pero olvida $x = 0$. Antes de demostrar cada caso, demuestra que los casos agotan todas las posibilidades [2]. Una prueba con un hueco no demuestra nada sobre lo que cae en el hueco.

### Transferencia

Un programa clasifica una nota de 0 a 100 así: `if nota >= 60: "aprueba"` y `if nota < 60: "suspende"`. Otro usa `if nota > 60` y `if nota < 60`. ¿Cuál cubre todos los casos? Da el contraejemplo del que falla.

> [!success]- Solución
> El primero: toda nota es $\ge 60$ o $< 60$. El segundo deja fuera la nota 60, que no recibe ninguna clasificación.

## Profundizar

### Formalización

Para demostrar «para todo $x$ en $D$, $P(x)$» por casos: elige condiciones $C_1, \dots, C_k$ tales que todo $x \in D$ cumple al menos una (**exhaustividad**), y demuestra cada implicación «si $C_i(x)$, entonces $P(x)$». Los casos pueden solaparse; lo imprescindible es que no dejen huecos. Cuando dos casos se resuelven igual, se suele escribir uno y decir que el otro es análogo [1].

Refutar es más barato que demostrar: «para todo $x$, $P(x)$» es falso en cuanto existe un $x$ con $\neg P(x)$. Pero un contraejemplo debe cumplir **todas las hipótesis**: el 1 no refuta «todo primo es impar», porque 1 no es primo.

### Límites

Cuando hay muchísimos casos, una demostración por casos puede necesitar un programa para comprobarlos todos, y entonces hay que confiar también en ese programa. La versión con infinitos casos encadenados uno tras otro es la **inducción**, que verás en el módulo de Matemáticas discretas.

### Dónde se usa

Al verificar programas: cada rama de un `if` es un caso, y una prueba de corrección debe cubrirlas todas. Al diseñar pruebas de software, los casos frontera (cero, igualdad, máximo) son las fronteras entre los casos de la demostración.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Una demostración por casos divide todas las situaciones posibles en grupos, prueba la afirmación en cada grupo por separado y concluye que vale siempre [1][2]. Una parte esencial es mostrar que los casos no dejan nada fuera; es inmediato cuando los casos son «P» y «no P» [2]. Para refutar una afirmación general basta un contraejemplo, y Hammack dedica un capítulo entero a esa técnica [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Refutar una afirmación general con un contraejemplo válido y demostrar una afirmación general separándola en casos exhaustivos.
- **Comprueba sin mirar.** Demuestra que el último dígito de $n^2$ nunca es 7. Pista: depende solo del último dígito de $n$, así que hay diez casos.
- **Si fallaste.** Repasa [[contraejemplo|Contraejemplo]] y [[cuantificador|Cuantificador]].
- **Para qué sirve lo siguiente.** La inducción matemática extiende esta idea a infinitos casos encadenados.

## Fuentes

1. [Hammack · Book of Proof, 3.ª ed., §4.4 «Using Cases», §4.5 «Treating Similar Cases» y cap. 9 «Disproof»](https://richardhammack.github.io/BookOfProof/) · libro abierto, en inglés.
2. [Lehman, Leighton y Meyer · Mathematics for Computer Science (MIT 6.042J, 2015), §1.7 «Proof by Cases»](https://www.ocw.mit.edu/courses/6-042j-mathematics-for-computer-science-spring-2015/mit6_042js15_session2.pdf) · en inglés. Muestra que hay que justificar que los casos lo cubren todo.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
