---
id: direccion-virtual
titulo: Dirección virtual
aliases:
  - virtual address
area: sistemas-operativos
temario:
  - cs-os-memory
requiere:
  - virtual
prueba: Explica Dirección virtual con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Dirección virtual

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [pages.cs.wisc.edu](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf) · pages.cs.wisc.edu

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Número que identifica una ubicación en el espacio de direcciones de un [[proceso|proceso]] antes de traducirla.
>
> **Ejemplo** · Dos procesos pueden usar la dirección 35 y acceder a marcos distintos. ¿Qué información falta para identificar la ubicación física?
>
> **Conecta** · [[def-pagina|Página]] · [[marco-fisico|Marco físico]] · [[desplazamiento|Desplazamiento]] · [[fallo-de-pagina|Fallo de página]]
>
> **Practica** · [[09 · Páginas y traducción]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · División entera y resto. Dibuja el lugar que ocupa Dirección virtual en el esquema del reto.
>
> > dirección → página y desplazamiento → marco
>
> **Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.
>
> **Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.
>
> [[Seminarios por área]]
