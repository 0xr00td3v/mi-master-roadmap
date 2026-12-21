# ¿Por qué dos escrituras no garantizan dos lecturas?

Transmite la secuencia de bytes ABC seguido de DEF. Diseña un receptor que pueda reconstruir mensajes aunque reciba A, BCDE y F.

## Flujo y segmentos

TCP presenta al programa un flujo ordenado de bytes. Los límites de las escrituras pueden desaparecer cuando los datos se segmentan, reúnen y entregan a la aplicación. Para recuperar mensajes se necesita una convención adicional, como un delimitador o un prefijo de longitud.

## Secuencia y confirmación

Si el primer byte de datos tiene número 1001, los tres primeros ocupan 1001 a 1003. Una confirmación acumulativa 1004 indica el siguiente número esperado. Si llegan los bytes 1005 y 1006 sin el 1004, el receptor todavía no puede entregar ese tramo como continuación en orden. El ACK acumulativo puede avanzar a 1007 al cerrar el hueco.

## Dos causas de espera

La ventana anunciada refleja la capacidad del receptor. La ventana de congestión limita lo que el emisor pone en tránsito según las condiciones de la red. La menor de ambas limita los datos pendientes. Una confirmación TCP tampoco prueba que la aplicación ya procesó el mensaje.

## Laboratorio local

Codifica cada mensaje con un octeto de longitud seguido de su contenido. Para dos mensajes de tres bytes obtienes ocho bytes. Prueba cada uno de los siete cortes posibles y contrasta con una entrega única. El analizador debe producir los mismos dos mensajes y conservar el fragmento incompleto hasta recibir más datos.

## Evidencia de dominio

Entrega un diagrama de secuencias y pruebas para fragmentación, mensajes concatenados y fin prematuro.
