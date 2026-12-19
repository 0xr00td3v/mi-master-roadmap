---
id: "btree"
titulo: "Árbol B"
alias: ["B-tree", "B tree", "BTree", "árbol B+"]
unidad: "cs-dm-internals"
requiere: ["arbol", "orden"]
relaciones: {}
nucleo: false
principal: "cs-dm-internals"
prueba: "¿Un nodo interno con tres claves separadoras puede tener cuatro hijos?"
contraste: "Sí, separa cuatro intervalos. La política para claves iguales depende del diseño."
problema: "¿Cómo reducir el número de páginas en un camino de búsqueda?"
mecanismo: "Cada nodo ordena claves y separa varios subárboles. Los árboles B mantienen las hojas a igual profundidad. Hay variantes en la ubicación de los registros."
origen: "archivo"
revision: "heredado"
pagina: "idea-btree"
---
# Árbol B

Cada nodo ordena claves y separa varios subárboles. Los árboles B mantienen las hojas a igual profundidad. Hay variantes en la ubicación de los registros.
