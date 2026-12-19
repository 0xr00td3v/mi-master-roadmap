---
id: "fork"
titulo: "fork"
alias: []
unidad: "cs-os-process"
requiere: []
relaciones: {}
nucleo: false
principal: "https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf"
prueba: "Explica fork con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-fork"
---
# fork

Operación de Unix que crea un [[Def · Proceso|proceso]] hijo a partir del que la invoca.

**Ejemplo** · Si funciona, devuelve cero en el hijo y el identificador del hijo en el padre. ¿Cómo detectarías un fallo?

**Conecta** · [[Def · Proceso|Proceso]] · [[Def · exec|exec]] · [[Def · waitpid|waitpid]]

**Practica** · [[08 · Procesos y shell]] · [[Glosario]]

**Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)

## Comprueba el contexto

**Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa fork en el esquema del reto.

> padre → fork → hijo → exec → espera

**Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.

**Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.

[Buscar fork en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=fork) · [[Seminarios por área]]
