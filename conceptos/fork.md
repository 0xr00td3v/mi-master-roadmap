---
id: fork
titulo: fork
area: sistemas-operativos
temario:
  - cs-os-process
requiere: []
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: Explica fork con un ejemplo propio y un caso límite.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# fork

Operación de Unix que crea un [[proceso|proceso]] hijo a partir del que la invoca.

**Ejemplo** · Si funciona, devuelve cero en el hijo y el identificador del hijo en el padre. ¿Cómo detectarías un fallo?

**Conecta** · [[proceso|Proceso]] · [[exec|exec]] · [[waitpid|waitpid]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa fork en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[[Seminarios por área]]
