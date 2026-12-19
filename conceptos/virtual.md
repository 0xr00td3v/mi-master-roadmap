---
id: "virtual"
titulo: "Memoria virtual"
alias: ["dirección virtual", "virtualización de memoria", "paginación", "MMU"]
unidad: "cs-os-memory"
requiere: ["memoria"]
relaciones: {}
nucleo: false
principal: "cs-os-memory"
prueba: "Con páginas de 16 bytes, ¿qué representa 35?"
contraste: "Página 2 y desplazamiento 3. Aún falta la traducción para saber la dirección física."
problema: "¿Cómo dar espacios de direcciones diferentes a los procesos?"
mecanismo: "En paginación, traduce página virtual a marco físico, conserva el desplazamiento y comprueba permisos."
origen: "archivo"
revision: "heredado"
pagina: "idea-virtual"
---
# Memoria virtual

En paginación, traduce página virtual a marco físico, conserva el desplazamiento y comprueba permisos.
