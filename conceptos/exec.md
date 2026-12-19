---
id: "exec"
titulo: "exec"
alias: ["execvp"]
unidad: "cs-os-process"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: "Explica exec con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-exec"
---
# exec

Familia de funciones que reemplaza la imagen del [[Def · Proceso|proceso]] actual por un programa nuevo.

**Ejemplo** · Un exec exitoso conserva el PID y no vuelve a la instrucción siguiente del programa antiguo. ¿Cuándo se ejecutaría esa instrucción?

**Conecta** · [[Def · Proceso|Proceso]] · [[Def · fork|fork]] · [[Def · waitpid|waitpid]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa exec en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[Buscar exec en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=exec) · [[Seminarios por área]]
