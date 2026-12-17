[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Procesos y planificación]]

# ¿Por qué cd debe cambiar el directorio del proceso padre?

**Base sugerida** · [[07 · Lógica digital]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
[[Def · fork|fork]] crea un hijo con su propio estado de [[Def · Proceso|proceso]]. [[Def · exec|exec]] reemplaza la imagen del proceso que llama y [[Def · waitpid|waitpid]] permite recoger el estado del hijo.

La [[Def · Intérprete de órdenes|shell]] espera al proceso hijo. Si exec falla, ¿qué instrucciones del hijo quedan todavía por ejecutar?

**Lectura focal** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf). Busca el mecanismo que explica tu predicción.

## Laboratorio
En Unix crea una mini shell local que lea un nombre de programa sin argumentos, invoque fork y execvp y espere al hijo. Trata EOF y errores.

## Prueba sin ayuda
Ejecuta un nombre inexistente. ¿Cómo evitas crear un segundo [[Def · Bucle|bucle]] de lectura?

> [!tip]- Contraste y criterio de salida
> Registra el error y termina el hijo con _exit(127). Comprueba que solo queda un prompt. Añade cd como orden interna.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 8 en [[Manual de estudio]].
