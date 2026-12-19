---
id: proceso
titulo: Proceso
aliases:
  - procesos
  - process
area: sistemas-operativos
temario:
  - cs-os-process
requiere: []
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: Explica Proceso con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Proceso

Instancia de un programa en ejecución con recursos y espacio de direcciones propios, que puede contener varios [[hilo|hilos]].

**Ejemplo** · Dos ejecuciones de cuenta pueden usar el mismo ejecutable y tener identificadores distintos. ¿Comparten automáticamente la variable total?

**Conecta** · [[fork|fork]] · [[exec|exec]] · [[waitpid|waitpid]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa Proceso en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[[Seminarios por área]]
