---
id: "http"
titulo: "HTTP"
alias: ["servidor HTTP", "web", "CRUD"]
unidad: "cs-nc-applications"
requiere: ["estado"]
relaciones: {}
nucleo: false
principal: "cs-nc-applications"
prueba: "¿Un código 404 prueba que falló la conexión TCP?"
contraste: "Es una respuesta HTTP recibida, incluso si procede de un intermediario."
problema: "¿Cómo acordar el significado de solicitudes y respuestas?"
mecanismo: "Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP."
origen: "archivo"
revision: "heredado"
pagina: "idea-http"
---
# HTTP

Métodos, recursos, cabeceras y estados dan semántica. Aquí seguimos HTTP/1.1 sobre TCP. HTTP/3 utiliza QUIC sobre UDP.
