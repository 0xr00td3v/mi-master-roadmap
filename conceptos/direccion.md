---
id: direccion
titulo: Dirección de memoria
aliases:
  - dirección
  - address
area: arquitectura-de-computadores
requiere:
  - byte
problema: ¿Cómo nombrar el lugar donde está un dato?
mecanismo: Cada byte direccionable tiene un número; leer o escribir usa ese número para seleccionar la posición.
prueba: "Si un int de 4 bytes empieza en la dirección 1000, ¿en qué dirección empieza el siguiente int de un array?"
contraste: "En 1004: la aritmética de direcciones avanza en bytes, y el tamaño del tipo decide el salto."
modulo: 1A
bases_propuestas:
  - memoria
leido: false
estado_redaccion: borrador
autor_esqueleto: ia
---
# Dirección de memoria

> [!abstract] Resumen de las fuentes (IA, con citas)
> Cada celda de memoria se identifica con un número único: su dirección. [3] La CPU la envía por el bus de direcciones para elegir la posición que lee o escribe. [3] Un bus de 32 bits puede distinguir 4 294 967 296 direcciones. [3] Los lenguajes acceden a las direcciones mediante punteros. [3]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [pages.cs.wisc.edu](https://pages.cs.wisc.edu/~remzi/OSTEP/vm-intro.pdf) · pages.cs.wisc.edu
2. [§6.5.3.2](https://www.open-std.org/jtc1/sc22/wg14/www/docs/n1570.pdf) · open-std.org
3. [Dirección de memoria](https://es.wikipedia.org/wiki/Direcci%C3%B3n_de_memoria) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Número que identifica una posición en un espacio de memoria. En C, el operador `&` obtiene la dirección de un objeto y `*` accede al objeto que hay en una dirección.
>
> Una dirección no es el contenido: dos variables pueden guardar el mismo valor en direcciones distintas. En un proceso con memoria virtual, la dirección que ve el programa se traduce a una física (ver [[virtual|memoria virtual]]).
