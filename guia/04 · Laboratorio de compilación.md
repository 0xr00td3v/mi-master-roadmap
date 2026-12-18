# 04 · Laboratorio de compilación

[[00 · Guía completa|Índice]] · [[03 · Rutina y semana|Anterior]] · [[05 · Progreso y repasos|Siguiente]] · [[Hoy]]

**Pregunta** · Si el texto cambió, ¿por qué la máquina sigue ejecutando el programa anterior?

Usa Linux o WSL con GCC y binutils. Desde la raíz crea una carpeta nueva. Si ya existe, elige otro nombre para evitar sobrescribir trabajo anterior.

```bash
mkdir trabajo/proyectos/compilacion-01 && cd trabajo/proyectos/compilacion-01
```

Guarda este texto en hola.c en esa carpeta.

```c
#include <stdio.h>

int main(void)
{
    printf("Hola mundo\n");
    return 0;
}
```

## Construye por etapas

```bash
gcc -E hola.c -o hola.i
gcc -S hola.i -o hola.s
gcc -c hola.s -o hola.o
gcc hola.o -o hola
./hola
```

| Resultado | Pregunta para el cuaderno |
|---|---|
| hola.i | ¿Qué declaraciones incorporó el preprocesador? |
| hola.s | ¿Dónde empieza main en el ensamblador? |
| hola.o | ¿Qué [[Def · Símbolo|símbolo]] externo falta por resolver? |
| hola | ¿Qué produjo el [[Def · Enlazador|enlazador]]? |
| Hola mundo | ¿Qué diferencia hay entre el archivo y el [[Def · Proceso|proceso]]? |

```bash
file hola
nm hola.o
readelf -h hola
objdump -d hola
```

Busca el tipo de archivo, una línea con U en nm, la arquitectura en readelf y la etiqueta de main en objdump. GCC puede sustituir printf por puts. No necesitas descifrar todas las instrucciones.

## Haz fallar tu hipótesis

1. Cambia el mensaje a Versión nueva y guarda. Vuelve a enlazar solo hola.o. Predice el resultado antes de ejecutar.
2. Quita temporalmente el punto y coma de printf. Ejecuta la siguiente línea completa.

```bash
gcc -Wall -Wextra hola.c -o hola && ./hola
```

3. Observa el diagnóstico. Ejecuta ahora ./hola por separado si el ejecutable anterior sigue presente. Explica la diferencia.
4. Repara el código y repite la línea completa. Vuelve a la raíz con `cd ../../..` si usaste la ruta propuesta.

> [!tip]- Comprueba tu razonamiento
> El objeto viejo conserva el mensaje antiguo. El enlace solo conoce los archivos que recibe. Cuando la compilación falla, la shell omite la orden posterior a &&. Lanzar el binario por separado puede ejecutar una versión previa.

**Evidencia** · entrega el dibujo de las etapas, dos salidas y una explicación del papel de la shell. Extiende el experimento con [[Del archivo al proceso]] y [[05 · Objetos y ELF]].

[[00 · Guía completa|Índice]] · [[03 · Rutina y semana|Anterior]] · [[05 · Progreso y repasos|Siguiente]] · [[Hoy]]
