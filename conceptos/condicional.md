---
id: condicional
titulo: Condicional
requiere:
  - expresion
problema: ¿Cómo hace un programa una cosa u otra según el caso?
prueba: "Escribe una decisión con if, elif y else y prueba su frontera."
modulo: "19"
desarrollo: leccion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Condicional

## Entender

### La situación

En la actividad 11 el programa mostró `-5` con 9 tazas y 4 personas: restó sin preguntar. Una persona no haría eso. Antes de restar miraría: **¿hay más personas que tazas?** Si sí, faltan algunas; si no, no falta ninguna.

Antes de seguir, escribe en papel la regla con las palabras **si** y **si no**.

### Lo que acabas de ver

Escribiste algo como: «**si** personas > tazas, faltan personas − tazas; **si no**, faltan 0». Un programa también puede **elegir** qué pasos hacer según una pregunta que se responde con sí o no. A esa elección se le llama **condicional**, y a la pregunta, **condición**.

```
        ¿personas > tazas?
           /         \
         sí           no
         |             |
 faltan = p - t    faltan = 0
```

## Hacer

### Ejemplo resuelto

```python ejecutable
personas = 4
tazas = 9
if personas > tazas:
    print("faltan", personas - tazas)
else:
    print("no falta ninguna")
```

`if` va seguido de la condición y de dos puntos. Las líneas **sangradas** debajo solo se ejecutan si la condición es verdadera; las de `else`, si es falsa [1]. Cambia los números y pulsa «Ejecutar».

### Más de dos caminos

Con `elif` («si no, si…») encadenas preguntas [1]:

```python ejecutable
personas = 5
tazas = 5
if personas > tazas:
    print("faltan", personas - tazas)
elif personas < tazas:
    print("sobran", tazas - personas)
else:
    print("justo")
```

Python prueba las condiciones en orden y ejecuta **solo el primer** bloque cuya condición se cumple.

### Ejercicio guiado

Escribe `clasifica(nota)` para notas de 0 a 5: `"aprueba"` si es 3 o más, `"suspende"` si no.

```python ejercicio
def clasifica(nota):
    return ""
# --- pruebas
assert clasifica(4.5) == "aprueba", "4,5 aprueba"
assert clasifica(1) == "suspende", "1 suspende"
assert clasifica(3) == "aprueba", "frontera: 3 debe aprobar"
assert clasifica(2.9) == "suspende", "2,9 queda justo por debajo"
```

> [!success]- Solución
> ```python
> def clasifica(nota):
>     if nota >= 3:
>         return "aprueba"
>     else:
>         return "suspende"
> ```
> La prueba con 3 existe porque es la frontera: con `>` en lugar de `>=` el 3 suspendería.

> [!warning] Error frecuente: condiciones que se solapan o dejan huecos
> Con `if nota > 3` e `if nota < 3`, el 3 no entra en ninguno. Parece completo porque cubre «mayor» y «menor», pero olvida la igualdad. Caso que lo desmiente: prueba la frontera exacta.

### Transferencia

Escribe `tarifa(edad)`: menores de 12 pagan 2 000; de 12 a 64, 4 000; de 65 en adelante, 2 500.

```python ejercicio
def tarifa(edad):
    return 0
# --- pruebas
assert tarifa(5) == 2000, "un niño de 5 paga 2000"
assert tarifa(12) == 4000, "frontera: 12 ya paga 4000"
assert tarifa(64) == 4000, "64 todavía paga 4000"
assert tarifa(65) == 2500, "frontera: 65 paga 2500"
```

> [!success]- Solución
> `if edad < 12: return 2000` · `elif edad < 65: return 4000` · `else: return 2500`. El orden de las preguntas hace innecesario escribir `12 <= edad`.

## Profundizar

### Formalización

Un condicional elige entre bloques según el valor de verdad de una [[logica|proposición]]. Una cadena `if/elif/else` divide los casos posibles en grupos **disjuntos**: cada entrada cae en exactamente uno, que es justo lo que pide una [[demostracion-por-casos|demostración por casos]]. Sin `else`, puede no ejecutarse ningún bloque.

### Límites

Comparar decimales con `==` es arriesgado: `0.1 + 0.2 == 0.3` da `False` en Python por cómo se guardan esos números. Para fronteras con decimales, compara con `<` o `>=`.

### Dónde se usa

Validar datos, elegir qué mostrar, controlar máquinas («si la temperatura pasa de X, apaga»). En el procesador, un salto condicional elige la siguiente instrucción según un resultado.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> En Python, la instrucción `if` ejecuta un bloque según una condición. Puede tener cero o más partes `elif` y una parte `else` opcional [1]. `elif` abrevia «else if» y evita sangrías excesivas; una cadena `if … elif … else` sustituye al `switch` de otros lenguajes [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Escribir decisiones con `if`, `elif` y `else` y probar sus fronteras.
- **Comprueba sin mirar.** ¿Qué imprime `x = 0` seguido de `if x > 0: print("a")`, `elif x == 0: print("b")` y `else: print("c")`? Respuesta: `b`.
- **Si fallaste.** Vuelve a la actividad 4.
- **Para qué sirve lo siguiente.** El [[bucle|Bucle]] usa una condición para decidir cuándo parar.

## Fuentes

1. [Python 3 · Tutorial, §4.1 «if Statements»](https://docs.python.org/3/tutorial/controlflow.html#if-statements) · documentación oficial, en inglés.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel
