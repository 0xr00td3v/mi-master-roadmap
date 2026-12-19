---
id: plan
titulo: Plan de consulta
aliases:
  - optimizador
  - query planner
area: gestion-de-datos
temario:
  - cs-dm-processing
requiere:
  - relacion
recomienda:
  - indice
mecanismos:
  - indice
  - pagina
problema: ¿Cómo elegir entre recorridos que calculan el mismo resultado?
mecanismo: "El planificador estima costes para elegir operaciones, órdenes de combinación y posibles índices."
prueba: ¿EXPLAIN QUERY PLAN mide el tiempo real?
contraste: Describe una estrategia. Medir tiempo requiere ejecutar bajo condiciones controladas.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Plan de consulta

El planificador estima costes para elegir operaciones, órdenes de combinación y posibles índices.
