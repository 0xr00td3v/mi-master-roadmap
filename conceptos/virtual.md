---
id: virtual
titulo: Memoria virtual
aliases:
  - virtualización de memoria
  - MMU
area: sistemas-operativos
temario:
  - cs-os-memory
requiere:
  - memoria
recomienda:
  - funcion
mecanismos:
  - memoria
  - cpu
problema: ¿Cómo dar espacios de direcciones diferentes a los procesos?
mecanismo: "En paginación, traduce página virtual a marco físico, conserva el desplazamiento y comprueba permisos."
prueba: "Con páginas de 16 bytes, ¿qué representa 35?"
contraste: Página 2 y desplazamiento 3. Aún falta la traducción para saber la dirección física.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Memoria virtual

En paginación, traduce página virtual a marco físico, conserva el desplazamiento y comprueba permisos.
