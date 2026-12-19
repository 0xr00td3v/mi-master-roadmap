---
id: complejidad
titulo: Complejidad asintótica
aliases:
  - notación O
  - big O
  - complejidad
area: algoritmos-y-estructuras-de-datos
requiere:
  - algoritmo
  - funcion
lecturas:
  - "https://jeffe.cs.illinois.edu/teaching/algorithms/"
problema: ¿Cómo comparar algoritmos sin depender de la máquina?
mecanismo: Se cuenta cuántas operaciones crecen con el tamaño de la entrada y se ignoran constantes y términos menores.
prueba: Un algoritmo hace 3n² + 100n pasos. ¿Cuál es su orden y por qué domina?
contraste: "O(n²): para n grande, n² crece más rápido que n y las constantes no cambian el orden."
estado_redaccion: borrador
autor_esqueleto: ia
---
# Complejidad asintótica

La **complejidad asintótica** describe cómo crece el coste de un [[algoritmo|algoritmo]] (tiempo o memoria) al aumentar el tamaño de la entrada. La notación O acota ese crecimiento por arriba, ignorando constantes.
