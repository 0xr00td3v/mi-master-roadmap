---
id: fork
titulo: fork
area: sistemas-operativos
temario:
  - cs-os-process
requiere:
  - proceso
  - sys
prueba: Explica fork con un ejemplo propio y un caso límite.
nucleo: false
modulo: 1C
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# fork

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [pages.cs.wisc.edu](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf) · pages.cs.wisc.edu

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Operación de Unix que crea un [[proceso|proceso]] hijo a partir del que la invoca.
>
> **Ejemplo** · Si funciona, devuelve cero en el hijo y el identificador del hijo en el padre. ¿Cómo detectarías un fallo?
>
> **Conecta** · [[proceso|Proceso]] · [[exec|exec]] · [[waitpid|waitpid]]
>
> **Practica** · [[08 · Procesos y shell]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 5 · fork y exec](https://pages.cs.wisc.edu/~remzi/OSTEP/cpu-api.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Programa y códigos de salida. Dibuja el lugar que ocupa fork en el esquema del reto.
>
> > padre → fork → hijo → exec → espera
>
> **Caso límite del reto** · Ejecutar exec con éxito no crea otro hijo. La imagen cambia dentro del mismo proceso.
>
> **Pista histórica** · El artículo de UNIX de 1974 explica la separación de creación y ejecución de procesos.
>
> [[Seminarios por área]]
