---
id: paralelo
titulo: Concurrencia
aliases:
  - paralelismo
area: paradigmas-y-lenguajes
temario:
  - cs-fpl-parallel
requiere:
  - estado
recomienda:
  - so
mecanismos:
  - so
  - estado
problema: ¿Cómo coordinar operaciones que se solapan?
mecanismo: Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.
prueba: ¿Dos incrementos de una misma variable siempre suman dos?
contraste: Dos lecturas del mismo valor seguidas de escrituras pueden perder una actualización en un modelo de pasos separados.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Concurrencia

Traza intercalados y recursos compartidos. Un mutex protege una sección cuando todos los participantes respetan el protocolo.
