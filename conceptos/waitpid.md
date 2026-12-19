---
id: "waitpid"
titulo: "waitpid"
alias: []
unidad: "cs-os-process"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: "Explica waitpid con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-waitpid"
---
# waitpid

Función que permite al padre observar cambios de estado de un hijo y recoger su terminación.

**Ejemplo** · Si un hijo termina con 7, comprueba WIFEXITED antes de leer WEXITSTATUS. ¿Qué ocurre si terminó por una señal?

**Conecta** · [[Def · Proceso|Proceso]] · [[Def · fork|fork]] · [[Def · exec|exec]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa waitpid en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[Buscar waitpid en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=waitpid) · [[Seminarios por área]]
