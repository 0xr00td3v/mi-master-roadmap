---
id: recursion
titulo: Recursión
aliases:
  - recursividad
  - recursion
area: algoritmos-y-estructuras-de-datos
requiere:
  - funcion
  - induccion
lecturas:
  - "https://jeffe.cs.illinois.edu/teaching/algorithms/"
problema: ¿Cómo resolver un problema apoyándose en versiones más pequeñas de sí mismo?
mecanismo: Una definición recursiva tiene casos base y una regla que reduce el problema; la inducción demuestra que termina y es correcta.
prueba: ¿Qué pasa con una función factorial que no tiene caso base para 0?
contraste: "Se llama a sí misma sin fin hasta agotar la pila: el caso base es parte de la corrección."
estado_redaccion: borrador
autor_esqueleto: ia
---
# Recursión

Una función es **recursiva** cuando se define en términos de sí misma sobre entradas más pequeñas, con uno o más casos base que no se llaman a sí mismos. Su corrección se prueba por [[induccion|inducción]] sobre el tamaño de la entrada.
