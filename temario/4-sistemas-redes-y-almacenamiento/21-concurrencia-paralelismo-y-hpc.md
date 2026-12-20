---
area: 21
base: 12, 20
nota: Para el rendimiento de GPU y cachés, añade 19.
prueba: Paraleliza un histograma. Comprueba igualdad con la salida secuencial y explica la aceleración con uno, dos y cuatro trabajadores.
materiales: 90, 109, 110, 94
---
# Concurrencia, paralelismo y HPC

- Concurrencia
  - 1 · Procesos e hilos
  - 2 · Intercalado y carreras
  - 3 · Exclusión mutua
  - 4 · Interbloqueo e inanición
  - 5 · Reproducir un intercalado fallido
  - Programación concurrente | Concurrent computing
- Sincronización
  - 1 · Sección crítica
  - 2 · Mutex y semáforos
  - 3 · Barreras y monitores
  - 4 · Atómicos y orden de memoria
  - 5 · Comparar garantías de progreso
  - Condición de carrera | Race condition
  - Exclusión mutua | Mutual exclusion
  - Semáforo | Semaphore (programming)
  - Monitor | Monitor (synchronization)
  - Interbloqueo | Deadlock
  - Problema de los filósofos | Dining philosophers problem
  - Estructuras sin bloqueo | Non-blocking algorithm
- Modelos
  - 1 · Tareas independientes
  - 2 · Productor y consumidor
  - 3 · Actores y canales
  - 4 · Robo de trabajo
  - 5 · Medir equilibrio de carga
  - Taxonomía de Flynn | Flynn's taxonomy
  - Ley de Gustafson | Gustafson's law
- Paralelismo de datos
  - 1 · Partición
  - 2 · Mapeo y reducción
  - 3 · Prefijos paralelos
  - 4 · Algoritmos sensibles a caché
  - 5 · Contrastar tráfico de memoria
  - Paralelismo de tareas | Task parallelism
  - MapReduce
- GPU
  - 1 · Hilos y bloques
  - 2 · Transferencias
  - 3 · Acceso coalescente
  - 4 · Fusión de núcleos y ocupación
  - 5 · Analizar trazas de ejecución
- HPC
  - 1 · Nodo y clúster
  - 2 · Mensajes MPI
  - 3 · Colectivas y dominios
  - 4 · Escalado fuerte y débil
  - 5 · Medir coste de comunicación
  - OpenMP
  - MPI | Message Passing Interface
