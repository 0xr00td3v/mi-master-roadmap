---
id: desplazamiento
titulo: Desplazamiento
aliases:
  - offset
area: arquitectura-de-computadores
temario:
  - cs-ar-assembly
requiere: []
prueba: Explica Desplazamiento con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Desplazamiento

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
> Distancia en unidades de dirección desde el comienzo de una región.
>
> **Ejemplo** · Con bloques de 16 [[byte|bytes]], 35 = 2 × 16 + 3. ¿Por qué se conserva el 3 al traducir?
>
> **Conecta** · [[direccion-virtual|Dirección virtual]] · [[def-pagina|Página]] · [[marco-fisico|Marco físico]] · [[fallo-de-pagina|Fallo de página]]
>
> **Practica** · [[09 · Páginas y traducción]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · División entera y resto. Dibuja el lugar que ocupa Desplazamiento en el esquema del reto.
>
> > dirección → página y desplazamiento → marco
>
> **Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.
>
> **Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.
>
> [[Seminarios por área]]
