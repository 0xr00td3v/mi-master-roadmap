---
id: tiempo
titulo: Latencia
aliases:
  - rendimiento
  - tiempo de respuesta
area: sistemas-embebidos
temario:
  - own-emb-02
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
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Latencia

Serializar bits y propagarlos son costes distintos.

**Ejemplo** · 1000 bytes a 1 Mbit/s requieren 8 ms de transmisión. Con propagación de 2 ms el último bit llega tras 10 ms sin colas.

**Prueba** · Calcula el efecto de duplicar solo la tasa de transmisión.

**Para ampliar** · Kurose y Ross, Computer Networking §1.4 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Latencia)

[[08 · Procesos y shell]] · [[Seminarios por área]] · [[Glosario]]
