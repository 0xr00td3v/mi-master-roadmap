---
id: conjunto
titulo: Conjunto
aliases:
  - conjuntos
area: matematicas-discretas
temario:
  - cs-msf-discrete
requiere:
  - objeto
recomienda:
  - logica
mecanismos:
  - objeto
problema: ¿Qué significa agrupar sin atender al orden?
mecanismo: La pertenencia determina la igualdad de conjuntos. Enumerar dos veces un miembro no cambia el conjunto.
prueba: ¿Qué se pierde al convertir una lista en conjunto?
contraste: Multiplicidades y orden de aparición.
nucleo: true
modulo: "14"
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Conjunto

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
> Un **conjunto** queda determinado por sus elementos. Cambiar el orden en que se nombran o repetir uno de ellos conserva el mismo conjunto.
>
> ## Cuándo dos conjuntos coinciden
>
> El símbolo $x\in A$ afirma que el [[objeto|objeto]] pertenece a $A$. Para probar la igualdad de dos conjuntos basta justificar que todo miembro de cada uno pertenece también al otro.
>
> $$
> A=B\iff \forall x\;(x\in A\iff x\in B).
> $$
>
> En la biblioteca hay dos ejemplares de una obra. Si registras títulos, obtienes un elemento. Si registras códigos de ejemplar, obtienes dos. La pregunta que quieres resolver determina la representación.
>
> ## Vacío, pertenencia e inclusión
>
> Dibuja una caja vacía y otra que contenga esa caja. La primera representa $\varnothing$ y la segunda $\{\varnothing\}$. ¿Cuál tiene un elemento? Distingue pertenecer a una colección de ser un subconjunto de ella.
>
> > [!tip]- Contraste
> > El conjunto vacío tiene cero elementos. El conjunto que lo contiene como único elemento tiene uno. Todo conjunto incluye al vacío como subconjunto.
>
> Sigue con [[F5 · Conjuntos y relaciones]] o [[numero|Número natural]].
>
> ## En papel
>
> [[F5 · Conjuntos y relaciones]]
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> El inventario de colores de tres fichas rojas y una azul es {rojo, azul}. El conjunto de fichas físicas tiene cuatro elementos.
>
> **Construye** · Enumera los subconjuntos de dos fichas. Comprueba que incluiste el vacío y el conjunto completo.
>
> **Investiga** · Investiga qué operación cambia cuando importa la multiplicidad. Busca un ejemplo en consultas SQL.
