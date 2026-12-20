---
area: 24
base: 20, 22
nota: Para los protocolos de almacenamiento, añade 23.
prueba: Simula tres réplicas. Introduce retrasos y mensajes duplicados y comprueba qué operaciones son idempotentes.
materiales: 136, 137, 194
---
# Sistemas distribuidos

- Comunicación
  - 1 · Mensajes y fallos parciales
  - 2 · RPC y serialización
  - 3 · Plazos y reintentos
  - 4 · Semántica de entrega
  - 5 · Evaluar duplicados tras una caída
  - Llamada a procedimiento remoto | Remote procedure call
- Tiempo
  - 1 · Relojes físicos
  - 2 · Orden causal
  - 3 · Relojes de Lamport y vectores
  - 4 · Instantáneas distribuidas
  - 5 · Reconstruir un orden parcial
  - Relojes lógicos | Lamport timestamp
  - Relojes vectoriales | Vector clock
- Replicación
  - 1 · Primario y seguidores
  - 2 · Quórums
  - 3 · Consistencia eventual y linealizabilidad
  - 4 · CRDT y convergencia
  - 5 · Validar historiales observados
- Consenso
  - 1 · Acuerdo y líder
  - 2 · Elección y términos
  - 3 · Registro replicado con Raft
  - 4 · Límites del consenso asíncrono
  - 5 · Comparar progreso bajo particiones
  - Exclusión mutua distribuida | Distributed mutual exclusion
  - Elección de líder | Leader election
  - Problema de los generales bizantinos | Byzantine fault
  - Paxos | Paxos (computer science)
  - Raft | Raft (algorithm)
  - Imposibilidad FLP | Consensus (computer science)
- Partición
  - 1 · Distribución por rango
  - 2 · Asignación consistente
  - 3 · Reequilibrio
  - 4 · Puntos calientes y sesgo
  - 5 · Medir coste de migración
- Resiliencia
  - 1 · Disponibilidad y fallo
  - 2 · Redundancia
  - 3 · Detección de fallos
  - 4 · Recuperación y límites de CAP
  - 5 · Evaluar degradación controlada
  - Modelos de fallo | Fault tolerance
