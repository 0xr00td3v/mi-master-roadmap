---
id: fallo-de-pagina
titulo: Fallo de página
aliases:
  - page fault
area: sistemas-operativos
temario:
  - cs-os-memory
requiere:
  - paginacion
prueba: Explica Fallo de página con un ejemplo propio y un caso límite.
nucleo: false
modulo: "27"
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Fallo de página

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
> Excepción que surge cuando un acceso requiere intervención del sistema por una traducción ausente o por permisos.
>
> **Ejemplo** · Una [[def-pagina|página]] válida aún sin asignar puede resolverse entregando memoria nueva. ¿Qué debería pasar al intentar escribir sobre una región de solo lectura?
>
> **Conecta** · [[direccion-virtual|Dirección virtual]] · [[def-pagina|Página]] · [[marco-fisico|Marco físico]] · [[desplazamiento|Desplazamiento]]
>
> **Practica** · [[09 · Páginas y traducción]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 18 · traducción](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-paging.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · División entera y resto. Dibuja el lugar que ocupa Fallo de página en el esquema del reto.
>
> > dirección → página y desplazamiento → marco
>
> **Caso límite del reto** · Dos páginas virtuales consecutivas pueden residir en marcos físicos separados.
>
> **Pista histórica** · El sistema Atlas de Manchester incorporó en 1962 una memoria de un solo nivel con paginación.
>
> [[Seminarios por área]]
