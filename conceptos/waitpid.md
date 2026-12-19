---
id: waitpid
titulo: waitpid
area: sistemas-operativos
temario:
  - cs-os-process
requiere: []
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: Explica waitpid con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# waitpid

Función que permite al padre observar cambios de estado de un hijo y recoger su terminación.

**Ejemplo** · Si un hijo termina con 7, comprueba WIFEXITED antes de leer WEXITSTATUS. ¿Qué ocurre si terminó por una señal?

**Conecta** · [[proceso|Proceso]] · [[fork|fork]] · [[exec|exec]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa waitpid en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[[Seminarios por área]]
