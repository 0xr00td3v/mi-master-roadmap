---
id: implementacion-c
titulo: Implementación en C
area: analisis-numerico
temario:
  - own-num-02
requiere:
  - c
  - diferenciacion-numerica
  - simulacion
problema: ¿Por qué una fórmula correcta da cero en una máquina?
mecanismo: "En double, dos números diferentes pueden redondearse al mismo valor. Compara x+h con x antes de dividir. Reproduce la tabla del laboratorio."
prueba: ¿Reducir h mejora siempre el resultado?
contraste: "Cuando x+h y x−h redondean a x, el numerador se anula. Compara con la derivada exacta."
nucleo: true
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Implementación en C

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [en.cppreference.com](https://en.cppreference.com/w/c/types/limits.html) · en.cppreference.com

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> En double, dos números diferentes pueden redondearse al mismo valor. Compara x+h con x antes de dividir. Reproduce la tabla del laboratorio.
>
> ## Laboratorio · Cuando el paso desaparece
>
> Una partícula sigue x(t) = t³ metros con t expresado en segundos. Antes de compilar, calcula la velocidad exacta en t = 2 y desarrolla los dos cubos de la diferencia central. Predice el signo del error.
>
> Guarda el archivo como `paso.c` en tu proyecto.
>
> ```c
> #include <math.h>
> #include <stdio.h>
>
> static double x(double t) { return t*t*t; }
>
> int main(void) {
>     puts("h,velocidad,error,indistinguible");
>     for (int n = 0; n <= 60; n += 2) {
>         double h = ldexp(1.0, -n);
>         double v = (x(2+h) - x(2-h)) / (2*h);
>         printf("%.9g,%.17g,%.9g,%d\n", h, v, fabs(v-12), 2+h == 2-h);
>         if (n == 0 && v != 13) return 1;
>     }
>     return 0;
> }
> ```
>
> ```sh
> cc -std=c17 -Wall -Wextra paso.c -lm -o paso
> ./paso > resultados.csv
> ```
>
> ## Contraste
>
> En aritmética exacta la velocidad estimada es 12 + h². Comprueba h = 1 y h = 1/4. En precisión finita puedes observar error cero incluso antes de que las muestras coincidan. Explica por qué eso tampoco prueba exactitud general.
>
> ## Transferencia
>
> Sustituye t³ por t², ajusta la referencia y la prueba inicial. Compara las tablas. Guarda en el README la predicción, compilador, comando, resultados y una explicación de las diferencias entre truncamiento y redondeo. Registra como evidencia el commit y una fila que contradiga tu predicción.
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Una pantalla puede imprimir el mismo decimal para valores distintos. La comparación en C permite distinguir una coincidencia real de una limitación del formato de salida.
>
> **Construye** · Registra versión del compilador, opciones y arquitectura. Repite con distinta precisión de salida y conserva ambas tablas.
>
> **Investiga** · Compara double y float modificando también los tipos intermedios. ¿En qué paso dejan de distinguirse las muestras?
