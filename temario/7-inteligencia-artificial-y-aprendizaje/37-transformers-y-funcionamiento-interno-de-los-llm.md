---
area: 37
base: 35, 36
prueba: Traza un ejemplo de cuatro tokens. Anota las formas de Q, K, V, la máscara, la salida y los logits. Comprueba que un token futuro no cambie una salida anterior.
materiales: 156, 215, 166, 161, 160
---
# Transformers y funcionamiento interno de los LLM

- Tokenización
  - 1 · Texto y bytes
  - 2 · Vocabulario y tokens especiales
  - 3 · BPE y unigramas
  - 4 · Normalización y segmentación multilingüe
  - 5 · Comparar tokens por palabra en español e inglés
- Representación
  - 1 · Índices de tokens
  - 2 · Matriz de embeddings
  - 3 · Posiciones sinusoidales
  - 4 · RoPE y posiciones relativas
  - 5 · Probar extrapolación de contexto
- Atención
  - 1 · Similitud entre vectores
  - 2 · Consultas, claves y valores
  - 3 · Producto escalado y softmax
  - 4 · Múltiples cabezas, GQA y MQA
  - 5 · Medir especialización de cabezas
- Causalidad
  - 1 · Predicción del siguiente token
  - 2 · Desplazamiento de objetivos
  - 3 · Máscara triangular
  - 4 · Atención local y dispersa
  - 5 · Medir uso efectivo de contexto distante
- Bloque Transformer
  - 1 · Entrada y salida
  - 2 · Conexiones residuales
  - 3 · LayerNorm y RMSNorm
  - 4 · MLP, SwiGLU y expertos dispersos
  - 5 · Aislar el aporte de una subcapa
  - Transformer | Transformer (deep learning architecture)
    - Mecanismo de atención | Attention (machine learning)
    - Softmax | Softmax function
    - Incrustación de palabras | Word embedding
- Variantes
  - 1 · Codificador y decodificador
  - 2 · Atención cruzada
  - 3 · BERT y GPT
  - 4 · Arquitecturas híbridas y de estado
  - 5 · Comparar coste con secuencias largas
- Salida
  - 1 · Logits
  - 2 · Distribución de probabilidad
  - 3 · Entropía cruzada y perplejidad
  - 4 · Temperatura, top-k y top-p
  - 5 · Medir calibración y diversidad
- Inferencia
  - 1 · Autoregresión
  - 2 · Prefill y decodificación
  - 3 · Caché KV
  - 4 · Decodificación especulativa
  - 5 · Comparar latencia por token y memoria
