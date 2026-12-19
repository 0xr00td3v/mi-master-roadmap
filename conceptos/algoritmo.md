---
id: algoritmo
titulo: Algoritmo
aliases:
  - algoritmos
  - procedimiento
area: algoritmos-y-estructuras-de-datos
requiere:
  - estado
  - logica
recomienda:
  - prueba
mecanismos:
  - estado
  - logica
problema: ¿Cómo escribo pasos que cualquiera siga sin dudar y que terminen?
mecanismo: "Especifica entrada, pasos y salida. En un cálculo total demuestra que siempre termina en su dominio."
prueba: "Traza el algoritmo de Euclides para (21, 14) y explica por qué termina."
contraste: Desde un entero positivo impar nunca se alcanza cero.
nucleo: false
modulo: "19"
desarrollo: leccion
bases_propuestas:
  - descomposicion
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Algoritmo

## Entender

### La situación

En la actividad 3 le explicaste a otra persona cómo repartir tazas, y viste que «dale una a cada uno» deja dudas: ¿en qué orden? ¿Qué hago si se acaban? Ahora piensa en una instrucción que **nunca** deja dudas, como dividir con lápiz y papel: cualquiera que la siga llega al mismo resultado.

Antes de seguir: **¿qué tiene la receta de la división que no tenía tu primera explicación del reparto?**

### Lo que acabas de ver

Pasos **definidos** (sin decisiones a gusto de quien los sigue), **ordenados** y en **número finito**, que llevan de unos datos de entrada a un resultado. Eso es un **algoritmo** [1]. La división, la multiplicación por columnas y el algoritmo de Euclides para el máximo común divisor son ejemplos clásicos [1].

| Pieza | En el reparto de tazas |
| --- | --- |
| Entrada | número de personas y de tazas |
| Pasos | mientras queden tazas y personas sin taza, dar una |
| Salida | cuántas personas quedan sin taza |

## Hacer

### Ejemplo resuelto: Euclides

Para el máximo común divisor de dos enteros positivos: mientras el segundo no sea cero, reemplaza el par $(a, b)$ por $(b, \text{resto de } a \div b)$. Al final, el primero es el resultado.

| a | b | resto |
| --- | --- | --- |
| 48 | 18 | 12 |
| 18 | 12 | 6 |
| 12 | 6 | 0 |
| 6 | 0 | — |

El máximo común divisor de 48 y 18 es 6. Cada paso está definido y **termina**: el segundo número baja siempre y no puede bajar de cero para siempre.

### Ejercicio guiado

```python ejercicio
def mcd(a, b):
    # algoritmo de Euclides
    return a
# --- pruebas
assert mcd(48, 18) == 6, "mcd(48, 18) = 6"
assert mcd(18, 48) == 6, "el orden de los datos no debe importar"
assert mcd(7, 5) == 1, "7 y 5 no comparten divisores"
assert mcd(10, 0) == 10, "con b = 0 el resultado es a"
```

> [!success]- Solución
> ```python
> def mcd(a, b):
>     while b != 0:
>         a, b = b, a % b
>     return a
> ```
> Con (18, 48) el primer paso intercambia los números, porque $18 \bmod 48 = 18$.

> [!warning] Error frecuente: «mi explicación es clara, así que es un algoritmo»
> Parece suficiente si tú la entiendes. La prueba es darla a alguien (o a un programa) que no sabe lo que tú sabes. Caso que lo desmiente: «resta dos hasta llegar a cero» falla desde un número impar, porque salta del 1 al −1 y nunca llega exactamente a cero. Faltaba definir qué hacer en ese caso.

### Ahora tú

Escribe en papel un algoritmo para encontrar el número más alto de una lista sin ordenarla. Luego compruébalo:

```python ejercicio
def maximo(lista):
    # lista no vacía
    return 0
# --- pruebas
assert maximo([3, 9, 2]) == 9, "el mayor de [3, 9, 2] es 9"
assert maximo([-5, -2, -8]) == -2, "con negativos el mayor es -2: no empieces en 0"
assert maximo([4]) == 4, "un solo elemento"
```

> [!success]- Solución
> Guarda el primero como «mayor visto» y recorre los demás, reemplazándolo cuando encuentres uno mayor. Empezar con 0 falla con todos negativos, y por eso existe esa prueba.

### Transferencia

¿Es un algoritmo «hierve agua y añade sal al gusto»? ¿Qué le falta?

> [!success]- Una respuesta
> «Al gusto» no está definido: dos personas harían cosas distintas. Para que sea algoritmo hace falta una cantidad o una regla, como «10 g por litro».

## Profundizar

### Formalización

Un algoritmo se describe con **entrada** (qué datos acepta y en qué dominio), **salida** (qué relación debe cumplir con la entrada) y **pasos**. Que sea **correcto** significa que, para toda entrada válida, termina con la salida exigida. Para saberlo se usa lo que ya viste: una cantidad que disminuye (terminación) y un invariante (corrección).

### Límites

La definición de la fuente no exige que todo algoritmo termine: un procedimiento que genera primos sin parar también se llama así [1]. En la práctica, cuando se pide **resolver** un problema, se exige que termine. Hay problemas para los que no existe ningún algoritmo que siempre termine con la respuesta correcta; los verás en teoría de la computación.

### Dónde se usa

En todos los programas, pero también fuera: protocolos médicos, procedimientos de seguridad, recetas industriales. Programar es expresar un algoritmo en un lenguaje que una máquina ejecuta.

## Resumen con citas

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un algoritmo es un conjunto de instrucciones definidas, no ambiguas, ordenadas y finitas para resolver un problema o realizar un cálculo [1]. A partir de un estado inicial y una entrada, los pasos llevan a un estado final y a una solución [1]. Son ejemplos la multiplicación, la división y el algoritmo de Euclides para el máximo común divisor [1].
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Evaluación

- **Qué puedes hacer ahora.** Describir un procedimiento con entrada, pasos y salida; detectar ambigüedades; argumentar por qué termina.
- **Comprueba sin mirar.** Traza Euclides para (21, 14). Respuesta: (14, 7), luego (7, 0), resultado 7.
- **Si fallaste.** Vuelve a la actividad 3 y a la lección de [[bucle|Bucle]].
- **Para qué sirve lo siguiente.** [[funcion-con-parametros|Función con parámetros]] para empaquetar algoritmos, y [[caso-de-prueba|Caso de prueba]] para comprobarlos.

## Fuentes

1. [Wikipedia en español · «Algoritmo»](https://es.wikipedia.org/wiki/Algoritmo) · CC BY-SA 4.0. Definición, estado inicial y final, ejemplos y el caso de procedimientos que no terminan.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Especifica entrada, pasos y salida. En un cálculo total demuestra que siempre termina en su dominio.
>
> ## En papel
>
> [[F7 · Algoritmo y demostración]]
