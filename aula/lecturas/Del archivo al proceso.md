# ¿Por qué mi programa sigue imprimiendo el resultado de ayer?

Cambiaste una línea y el [[Def · Compilador|compilador]] mostró un error. Luego ejecutaste el programa y apareció el resultado anterior. El archivo que editaste y el que ejecutaste tienen vidas distintas.

## Sigue los archivos

En una carpeta de práctica con cuenta.c del [[01 · Terminal y primer programa|primer reto]], detén la construcción en cada etapa. Los comandos suponen GCC o Clang en Linux.

```bash
cc -E cuenta.c -o cuenta.i
cc -S cuenta.i -o cuenta.s
cc -c cuenta.s -o cuenta.o
cc cuenta.o -o cuenta
./cuenta
```

1. El preprocesador incorpora las declaraciones de las cabeceras en cuenta.i. Busca printf y distingue su declaración de la llamada.
2. El compilador traduce el resultado a ensamblador. Busca main en cuenta.s.
3. El ensamblador produce un [[Def · Archivo objeto|archivo objeto]]. Con `nm cuenta.o` puedes encontrar un [[Def · Símbolo|símbolo]] externo pendiente, como printf. La optimización puede cambiar la llamada.
4. El [[Def · Enlazador|enlazador]] prepara el ejecutable. En un enlace dinámico parte de la resolución se completa al cargar o ejecutar el programa.
5. Al pedir la ejecución desde la [[Def · Intérprete de órdenes|shell]], el sistema carga el programa en un [[Def · Proceso|proceso]]. El archivo en disco puede seguir ahí cuando ese proceso termine.

## Distingue dos hipótesis

Cambia el límite a 5. Sin recompilar el código fuente, vuelve a enlazar cuenta.o. ¿Ves 6 o 10? Ahora ejecuta `cc cuenta.c -o cuenta && ./cuenta`. Anota qué archivo estaba desactualizado y por qué el éxito del enlace por sí solo no certifica que se usó el último código.

**Continúa** · [[05 · Objetos y ELF]] · [Opciones de GCC](https://gcc.gnu.org/onlinedocs/gcc/Overall-Options.html) · [[Glosario]]
