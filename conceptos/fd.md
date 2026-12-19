---
id: fd
titulo: Descriptor de archivo
aliases:
  - file descriptor
  - fd
area: sistemas-operativos
requiere:
  - estado
recomienda:
  - so
mecanismos:
  - sys
problema: ¿Cómo designa un proceso un recurso abierto?
mecanismo: En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.
prueba: ¿El descriptor 4 de dos procesos identifica siempre lo mismo?
contraste: "No. Depende de sus tablas, que también pueden apuntar a una misma descripción abierta."
nucleo: false
modulo: 1C
bases_propuestas:
  - archivo
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Descriptor de archivo

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

Añade aquí cada fuente que uses, numerada.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> En Unix un entero no negativo referencia una entrada en la tabla de descriptores del proceso.
