---
id: compilador
titulo: Compilador
aliases:
  - compiladores
  - compilación
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere:
  - algoritmo
recomienda:
  - arbol
mecanismos:
  - cpu
  - arbol
problema: ¿Cómo pasar de expresiones a operaciones ejecutables?
mecanismo: "Un compilador analiza la estructura, comprueba reglas y genera otra representación. Un destino posible es código de máquina."
prueba: ¿Qué debe agruparse antes en 2+3×4?
contraste: El producto. Un árbol que agrupe primero la suma produciría 20 en lugar de 14.
nucleo: false
modulo: 1A
bases_propuestas:
  - codigo-fuente
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Compilador

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un compilador traduce código fuente de un lenguaje de alto nivel a uno de más bajo nivel, como ensamblador o código máquina. [2] Primero analiza: separa el texto en tokens (léxico), los agrupa en estructuras gramaticales (sintáctico) y comprueba su significado, como los tipos (semántico). [2] Luego sintetiza: genera código intermedio, lo optimiza y produce la salida final. [2] A diferencia de un intérprete, que ejecuta el programa directamente, produce un programa traducido que se ejecuta después. [2]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/) · missing.csail.mit.edu
2. [Compilador](https://es.wikipedia.org/wiki/Compilador) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Traduce código de un lenguaje a otro conservando el comportamiento definido del programa.
>
> **Ejemplo** · Con GCC, `cc -S cuenta.c` produce ensamblador. Compara dos niveles de optimización. ¿Cambia también el resultado observable?
>
> **Conecta** · [[enlazador|Enlazador]] · [[interprete-de-ordenes|Intérprete de órdenes]] · [[bucle|Bucle]]
>
> **Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]
>
> **Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)
>
> ## Comprueba el contexto
>
> **Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Compilador en el esquema del reto.
>
> > fuente → objeto → ejecutable → proceso
>
> **Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.
>
> **Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.
>
> [[Seminarios por área]]
