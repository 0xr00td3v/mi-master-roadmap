---
id: direccion
titulo: Dirección de memoria
aliases:
  - dirección
  - address
area: arquitectura-de-computadores
requiere:
  - byte
lecturas:
  - "https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf"
  - "https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf §6.5.3.2"
problema: ¿Cómo nombrar el lugar donde está un dato?
mecanismo: Cada byte direccionable tiene un número; leer o escribir usa ese número para seleccionar la posición.
prueba: "Si un int de 4 bytes empieza en la dirección 1000, ¿en qué dirección empieza el siguiente int de un array?"
contraste: "En 1004: la aritmética de direcciones avanza en bytes, y el tamaño del tipo decide el salto."
estado_redaccion: borrador
autor_esqueleto: ia
---
# Dirección de memoria

Número que identifica una posición en un espacio de memoria. En C, el operador `&` obtiene la dirección de un objeto y `*` accede al objeto que hay en una dirección.

Una dirección no es el contenido: dos variables pueden guardar el mismo valor en direcciones distintas. En un proceso con memoria virtual, la dirección que ve el programa se traduce a una física (ver [[virtual|memoria virtual]]).
