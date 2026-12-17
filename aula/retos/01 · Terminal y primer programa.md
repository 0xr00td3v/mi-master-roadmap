[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Primeros programas]]

# ¿Qué diferencia hay entre compilar y ejecutar?

**Base sugerida** · [[Hoy]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
El [[Def · Compilador|compilador]] transforma el código fuente. El [[Def · Enlazador|enlazador]] resuelve referencias entre objetos. El [[Def · Intérprete de órdenes|intérprete de órdenes]] busca un programa y lo ejecuta como [[Def · Proceso|proceso]]. Un error en una etapa no implica que hayas llegado a la siguiente.

Un [[Def · Archivo objeto|archivo objeto]] es una parada intermedia. Prueba `cc -c cuenta.c` y busca cuenta.o. ¿Qué paso falta para poder ejecutarlo?

**Lectura focal** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/). Busca el mecanismo que explica tu predicción.

## Laboratorio
Crea cuenta.c con el ejemplo de abajo. Predice la salida, compila y ejecuta. Cambia el límite de 4 a 1 y después a 0.

```c
#include <stdio.h>
int main(void) {
    int total = 0;
    for (int i = 0; i < 4; ++i) total += i;
    printf("%d\n", total);
    return 0;
}
```

```bash
cc -std=c17 -Wall -Wextra cuenta.c -o cuenta && ./cuenta
```

Si te cuesta leer el [[Def · Bucle|bucle]], dibuja dos columnas para i y total. Empieza en 0, comprueba la condición antes de cada vuelta y suma el valor actual antes de incrementar i. ¿Qué cambia con <=?

## Prueba sin ayuda
Quita un punto y coma y guarda el diagnóstico. ¿Por qué podría ejecutarse todavía el binario anterior?

> [!tip]- Contraste y criterio de salida
> Usa && para impedirlo. Entrega el comando, la salida y una explicación de por qué el límite 0 da cero iteraciones.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 1 en [[Manual de estudio]].

**Para profundizar** · [[Del archivo al proceso]]
