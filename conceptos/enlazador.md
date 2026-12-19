---
id: enlazador
titulo: Enlazador
aliases:
  - linker
area: compiladores-e-implementacion
temario:
  - cs-fpl-translation
requiere:
  - compilador
prueba: Explica Enlazador con un ejemplo propio y un caso límite.
nucleo: false
modulo: 1A
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Enlazador

> [!abstract] Resumen de las fuentes (IA, con citas)
> El enlazador une el código objeto producido por la compilación con las bibliotecas necesarias para formar un ejecutable o una biblioteca. [2] Descarta los recursos de biblioteca que el programa no usa. [2] En el enlace dinámico, la conexión con las bibliotecas se hace al cargar o ejecutar el programa. [2]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [missing.csail.mit.edu](https://missing.csail.mit.edu/2020/course-shell/) · missing.csail.mit.edu
2. [Enlazador](https://es.wikipedia.org/wiki/Enlazador) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Une [[archivo-objeto|archivos objeto]] y resuelve referencias entre [[simbolo|símbolos]] para producir otro objeto, una biblioteca o un ejecutable.
>
> **Ejemplo** · Si main llama a suma pero olvidas enlazar suma.o, compilar main.c puede funcionar. ¿En qué paso aparecerá la referencia pendiente?
>
> **Conecta** · [[compilador|Compilador]] · [[interprete-de-ordenes|Intérprete de órdenes]] · [[bucle|Bucle]]
>
> **Practica** · [[01 · Terminal y primer programa]] · [[Glosario]]
>
> **Para ampliar** · [MIT · rutas y ejecución](https://missing.csail.mit.edu/2020/course-shell/)
>
> ## Comprueba el contexto
>
> **Antes** · Un archivo fuente y una orden de terminal. Dibuja el lugar que ocupa Enlazador en el esquema del reto.
>
> > fuente → objeto → ejecutable → proceso
>
> **Caso límite del reto** · Editar el texto no cambia un objeto ya creado. La marca de tiempo sola tampoco prueba que se usó ese texto.
>
> **Pista histórica** · Ritchie y Thompson describieron en 1974 el papel de la shell de UNIX en The UNIX Time-Sharing System.
>
> [[Seminarios por área]]
