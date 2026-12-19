---
id: socket
titulo: Socket
aliases:
  - sockets
area: redes-y-comunicaciones
temario:
  - cs-nc-applications
requiere:
  - estado
recomienda:
  - tcp
mecanismos:
  - fd
  - tcp
problema: ¿Qué interfaz local permite intercambiar datos?
mecanismo: Un socket representa un extremo de comunicación. En Unix se maneja con un descriptor y puede usar varios protocolos.
prueba: ¿Un socket siempre implica TCP?
contraste: También existen sockets de datagramas y de dominio local.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Socket

Un socket representa un extremo de comunicación. En Unix se maneja con un descriptor y puede usar varios protocolos.
