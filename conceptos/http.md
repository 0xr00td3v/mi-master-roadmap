---
id: http
titulo: HTTP
aliases:
  - servidor HTTP
  - web
  - CRUD
area: redes-y-comunicaciones
temario:
  - cs-nc-applications
requiere:
  - estado
recomienda:
  - red
mecanismos:
  - tcp
  - socket
problema: ¿Cómo acordar el significado de solicitudes y respuestas?
mecanismo: "Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP."
prueba: ¿Un código 404 prueba que falló la conexión TCP?
contraste: "Es una respuesta HTTP recibida, incluso si procede de un intermediario."
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# HTTP

Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP.
