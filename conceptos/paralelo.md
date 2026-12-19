---
id: "paralelo"
titulo: "Concurrencia"
alias: ["hilo", "mutex", "exclusión mutua", "paralelismo"]
unidad: "cs-fpl-parallel"
requiere: ["estado"]
relaciones: {}
nucleo: false
principal: "cs-fpl-parallel"
prueba: "¿Dos incrementos de una misma variable siempre suman dos?"
contraste: "Dos lecturas del mismo valor seguidas de escrituras pueden perder una actualización en un modelo de pasos separados."
problema: "¿Cómo coordinar operaciones que se solapan?"
mecanismo: "Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo."
origen: "archivo"
revision: "heredado"
pagina: "idea-paralelo"
---
# Concurrencia

Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.
