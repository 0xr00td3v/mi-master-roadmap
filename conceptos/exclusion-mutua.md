---
id: "exclusion-mutua"
titulo: "Exclusión mutua"
alias: []
unidad: "cs-fpl-parallel"
requiere: ["paralelo"]
relaciones: {}
nucleo: false
principal: "https://es.wikipedia.org/wiki/Special:Search?search=Exclusi%C3%B3n%20mutua"
prueba: "Explica Exclusión mutua con un ejemplo propio y un caso límite."
contraste: ""
problema: ""
mecanismo: ""
origen: "archivo"
revision: "heredado"
pagina: "nota-def-exclusion-mutua"
---
# Exclusión mutua

Una sección crítica puede impedir intercalaciones que rompen un invariante.

**Ejemplo** · Dos tareas leen el saldo 5 y ambas escriben 6. La secuencia protegida de dos incrementos termina en 7.

**Prueba** · Representa con carriles las dos ejecuciones del modelo abstracto.

**Para ampliar** · OSTEP, cap. 28 · [Buscar en Wikipedia](https://es.wikipedia.org/wiki/Special:Search?search=Exclusi%C3%B3n%20mutua)

[[10 · Concurrencia y tareas]] · [[Seminarios por área]] · [[Glosario]]
