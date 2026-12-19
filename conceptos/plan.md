---
id: "plan"
titulo: "Plan de consulta"
alias: ["optimizador", "query planner"]
unidad: "cs-dm-processing"
requiere: ["relacion"]
relaciones: {}
nucleo: false
principal: "cs-dm-processing"
prueba: "¿EXPLAIN QUERY PLAN mide el tiempo real?"
contraste: "Describe una estrategia. Medir tiempo requiere ejecutar bajo condiciones controladas."
problema: "¿Cómo elegir entre recorridos que calculan el mismo resultado?"
mecanismo: "El planificador estima costes para elegir operaciones, órdenes de combinación y posibles índices."
origen: "archivo"
revision: "heredado"
pagina: "idea-plan"
---
# Plan de consulta

El planificador estima costes para elegir operaciones, órdenes de combinación y posibles índices.
