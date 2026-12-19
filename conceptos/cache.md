---
id: cache
titulo: Caché
aliases:
  - cache memory
area: arquitectura-de-computadores
temario:
  - cs-ar-memory
requiere:
  - memoria
recomienda:
  - prob
mecanismos:
  - memoria
problema: ¿Cómo reducir esperas por accesos repetidos?
mecanismo: Retén copias por bloques y comprueba si el solicitado está presente. Identifica en qué nivel haces la medida.
prueba: ¿Repetir una lectura garantiza un acierto?
contraste: El bloque puede haber sido expulsado o invalidado.
nucleo: false
modulo: "26"
bases_propuestas:
  - localidad
  - memoria-principal
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Caché

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

1. [Wikipedia](https://es.wikipedia.org/wiki/Cach%C3%A9_%28inform%C3%A1tica%29) · es.wikipedia.org

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Memoria que conserva copias de datos para reducir el coste de accesos posteriores.
>
> ## ¿Por qué existe?
>
> El procesador puede consumir datos más deprisa de lo que tarda la memoria principal en responder. Recuperar datos próximos o usados hace poco permite aprovechar la localidad espacial y temporal.
>
> ## ¿Cómo funciona?
>
> En una caché de correspondencia directa cada bloque de memoria tiene una posición candidata. El índice selecciona esa posición y la etiqueta distingue qué bloque contiene. Si el dato es válido y coincide la etiqueta, hay un acierto. De lo contrario hace falta buscar el bloque en otro nivel.
>
> ## Ejemplo y contraejemplo
>
> Una línea de 64 bytes admite 16 enteros de cuatro bytes si el primero empieza al inicio. Para un recorrido lineal de esos 16 enteros, en el modelo sin precarga y con caché vacía se necesita un fallo inicial y luego se obtienen 15 aciertos. Dos bloques que comparten posición pueden expulsarse mutuamente aunque se usen con frecuencia.
>
> ## Preguntas pendientes
>
> - ¿Cómo cambia el resultado si empiezas cuatro bytes más tarde?
> - ¿Cómo distinguirías un fallo de caché de un fallo de página en el dibujo de tu cuaderno?
>
> ## Fuentes y conexiones
>
> CSAPP, tercera edición, §§6.2–6.4 · [[csapp3]] · [Wikipedia](https://es.wikipedia.org/wiki/Cach%C3%A9_%28inform%C3%A1tica%29)
>
> [[byte|Byte]] · [[def-pagina|Página]] · [[direccion-virtual|Dirección virtual]] · [[cache|Localidad espacial]] · [[Glosario]]
