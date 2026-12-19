---
id: relacion
titulo: Relación
aliases:
  - relaciones
  - relación binaria
area: matematicas-discretas
temario:
  - cs-msf-discrete
requiere:
  - conjunto
recomienda:
  - logica
mecanismos:
  - conjunto
problema: ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?
mecanismo: Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.
prueba: ¿Puede Ana tener dos libros?
contraste: "Sí, dos pares con primera componente común son válidos."
nucleo: true
modulo: "14"
bases_propuestas:
  - producto-cartesiano
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Relación

> [!abstract] Resumen de las fuentes
> Pendiente. Lee las fuentes y escribe aquí lo esencial con tus palabras, o pide un resumen en el que cada frase cite su fuente.

## Fuentes

Añade aquí cada fuente que uses, numerada.

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Una **relación binaria** especifica qué pares de objetos de dos conjuntos cumplen una condición.
>
> ## Construcción
>
> Si $A$ contiene a Ana y Luis y $B$ contiene los libros 1 y 2, el producto cartesiano $A\times B$ reúne las cuatro posibilidades. Una relación de préstamo selecciona pares de ese [[conjunto|conjunto]].
>
> $$
> R=\{(\text{Ana},1),(\text{Ana},2)\}\subseteq A\times B.
> $$
>
> El primer componente identifica al lector y el segundo al ejemplar. Invertir ambos componentes cambia el sentido de la lectura.
>
> ## ¿Cuándo se convierte en función?
>
> La consulta desde Ana encuentra dos libros. Desde Luis no encuentra ninguno. En cambio cada ejemplar tiene aquí un único lector. Determina cuál de las dos direcciones da una [[funcion|función]] y qué ocurre al devolver un libro.
>
> Para observar los mismos pares dentro de una base de datos abre [[Del préstamo al disco]].
>
> ## En papel
>
> [[F5 · Conjuntos y relaciones]]
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Escribe el conjunto de pares (persona, libro) para dos lectores y tres libros. Tener dos préstamos genera dos pares distintos.
>
> **Construye** · Representa los mismos datos como tabla y como flechas. Invierte los pares y pregunta quién tomó cada libro.
>
> **Investiga** · Compara dos representaciones de relaciones dispersas cuando casi todos los pares están ausentes.
