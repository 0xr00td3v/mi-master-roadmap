---
id: tiempo
titulo: Latencia
aliases:
  - rendimiento
  - tiempo de respuesta
area: redes-y-comunicaciones
requiere:
  - medida
recomienda:
  - datos
mecanismos:
  - medida
problema: ¿Qué espera realmente un usuario?
mecanismo: Define inicio y fin de la misma operación. Distingue duración individual y operaciones completadas por segundo.
prueba: ¿Duplicar trabajadores reduce a la mitad cada espera?
contraste: Puede aumentar la capacidad sin cambiar el tiempo de servicio individual.
nucleo: false
modulo: 1I
bases_propuestas:
  - enlace-de-red
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Latencia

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
> Serializar bits y propagarlos son costes distintos.
>
> **Ejemplo** · 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.
>
> **Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.
>
> **Para ampliar** · Kurose y Ross, Computer Networking §1.4 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Latencia)
>
> [[08 · Procesos y shell]] · [[Seminarios por área]] · [[Glosario]]
