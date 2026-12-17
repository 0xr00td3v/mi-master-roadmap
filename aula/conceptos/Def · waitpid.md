# waitpid

Función que permite al padre observar cambios de estado de un hijo y recoger su terminación.

**Ejemplo** · Si un hijo termina con 7, comprueba WIFEXITED antes de leer WEXITSTATUS. ¿Qué ocurre si terminó por una señal?

**Conecta** · [[Def · Proceso|Proceso]] · [[Def · fork|fork]] · [[Def · exec|exec]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)
