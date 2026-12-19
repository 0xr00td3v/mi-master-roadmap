---
id: btree
titulo: Árbol B
aliases:
  - B-tree
  - B tree
  - BTree
  - árbol B+
area: gestion-de-datos
temario:
  - cs-dm-internals
requiere:
  - arbol
  - orden
recomienda:
  - pagina
mecanismos:
  - pagina
  - arbol
problema: ¿Cómo reducir el número de páginas en un camino de búsqueda?
mecanismo: Cada nodo ordena claves y separa varios subárboles. Los árboles B mantienen las hojas a igual profundidad. Hay variantes en la ubicación de los registros.
prueba: ¿Un nodo interno con tres claves separadoras puede tener cuatro hijos?
contraste: "Sí, separa cuatro intervalos. La política para claves iguales depende del diseño."
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Árbol B

Cada nodo ordena claves y separa varios subárboles. Los árboles B mantienen las hojas a igual profundidad. Hay variantes en la ubicación de los registros.
