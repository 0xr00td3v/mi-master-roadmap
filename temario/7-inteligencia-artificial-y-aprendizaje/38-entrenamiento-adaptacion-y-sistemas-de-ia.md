---
area: 38
base: 21, 37, 24
nota: Para desplegar en varios equipos, añade 28.
prueba: Entrena un modelo diminuto en texto de uso permitido. Publica configuración, curva de pérdida, memoria máxima y una comparación con n-gramas.
materiales: 156, 221, 218, 220, 219
---
# Entrenamiento, adaptación y sistemas de IA

- Corpus
  - 1 · Procedencia y licencia
  - 2 · Limpieza y deduplicación
  - 3 · Separación de evaluación
  - 4 · Mezcla y ponderación de fuentes
  - 5 · Medir contaminación entre particiones
- Preentrenamiento
  - 1 · Objetivo y lote
  - 2 · Paso de optimización
  - 3 · Calentamiento y checkpoints
  - 4 · Leyes de escala y presupuesto
  - 5 · Ajustar curvas a varias escalas pequeñas
  - Modelo de lenguaje grande | Large language model
- Paralelismo de modelos
  - 1 · Presupuesto de memoria
  - 2 · Acumulación de gradiente
  - 3 · Paralelismo de datos
  - 4 · Partición tensorial, de etapas y de estados
  - 5 · Medir tiempo de comunicación
- Eficiencia
  - 1 · Precisión numérica
  - 2 · Precisión mixta
  - 3 · Recomputación de activaciones
  - 4 · FlashAttention y fusión
  - 5 · Contrastar E/S y memoria pico
- Adaptación
  - 1 · Ejemplos de tarea
  - 2 · Ajuste supervisado
  - 3 · Adaptadores y LoRA
  - 4 · Cuantización y QLoRA
  - 5 · Comparar olvido y coste
- Servicio
  - 1 · Petición de generación
  - 2 · Procesamiento por lotes
  - 3 · Cuantización de pesos
  - 4 · Caché paginada y lotes continuos
  - 5 · Estimar coste por token útil
- RAG y herramientas
  - 1 · Contexto y fuentes
  - 2 · Fragmentos y embeddings
  - 3 · Recuperación y reranking
  - 4 · Herramientas y estado de agente
  - 5 · Aislar fallos de búsqueda y generación
- MLOps
  - 1 · Versión de modelo
  - 2 · Registro de experimentos
  - 3 · Validación antes de publicar
  - 4 · Deriva y reversión
  - 5 · Reproducir una degradación observada
