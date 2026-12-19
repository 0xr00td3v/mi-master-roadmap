---
id: "transparencia-referencial"
titulo: "Transparencia referencial"
alias: []
unidad: "cs-fpl-functional"
requiere: []
relaciones: {}
nucleo: false
principal: "https://es.wikipedia.org/wiki/Special:Search?search=Transparencia%20referencial"
prueba: "Explica Transparencia referencial con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-transparencia-referencial"
---
# Transparencia referencial

Una expresión pura puede sustituirse por su valor sin cambiar el resultado observable.

**Ejemplo** · Duplicar una llamada a cuadrado(3) es inocuo si es pura. Leer dos veces un contador mutable puede diferir.

**Prueba** · Compara una función pura con otra que modifica un contador global.

**Para ampliar** · Composing Programs §1.2 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Transparencia%20referencial)

[[02 · C y contratos]] · [[Seminarios por área]] · [[Glosario]]
