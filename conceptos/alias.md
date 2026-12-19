---
id: alias
titulo: Alias
aliases:
  - aliasing
area: fundamentos-de-programacion
temario:
  - cs-sdf-fundamentals
requiere: []
prueba: Explica Alias con un ejemplo propio y un caso límite.
nucleo: false
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Alias

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [pages.cs.wisc.edu](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf) · pages.cs.wisc.edu

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Dos expresiones son alias cuando permiten acceder al mismo objeto.
>
> **Ejemplo** · Tras copiar q = p, cambiar el objeto mediante q afecta lo que se lee mediante p. ¿Por qué hacer p = NULL no actualiza q?
>
> **Conecta** · [[arena|Arena]] · [[alineacion|Alineación]] · [[bufer|Búfer]]
>
> **Practica** · [[04 · Punteros y reserva]] · [[Glosario]]
>
> **Para ampliar** · [OSTEP 14 · errores comunes](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-api.pdf)
>
> ## Comprueba el contexto
>
> **Antes** · Puntero y longitud válida. Dibuja el lugar que ocupa Alias en el esquema del reto.
>
> > reserva → uso → último acceso → liberación
>
> **Caso límite del reto** · Dos variables puntero distintas pueden referirse al mismo bloque. Liberar a través de una no actualiza la otra.
>
> **Pista histórica** · El manual de C de Kernighan y Ritchie de 1978 ya estudiaba la implementación de asignadores.
>
> [[Seminarios por área]]
