---
id: cuantificador
titulo: Cuantificador
aliases:
  - para todo
  - existe
  - cuantificadores
area: matematicas-discretas
temario:
  - cs-msf-discrete
requiere:
  - logica
  - conjunto
mecanismos:
  - logica
problema: ¿Por qué importa el orden de «todos» y «alguno»?
mecanismo: "En «para cada x existe un y» el testigo puede depender de x. Si el mismo y debe servir a todos, la exigencia cambia."
prueba: "Para enteros, ¿hay un y mayor que cada x? ¿Y un y para cada x?"
contraste: Un único y fallaría al elegir x=y. Para cada x sí sirve y=x+1.
nucleo: false
modulo: "11"
bases_propuestas:
  - predicado
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Cuantificador

> [!abstract] Resumen de las fuentes (IA, con citas)
> Un cuantificador dice cuántos elementos de un conjunto cumplen una propiedad P. [1] El universal (∀) afirma que todos la cumplen; el existencial (∃), que al menos uno la cumple. [1] Negar uno lo convierte en el otro: «no todos cumplen P» equivale a «existe uno que no cumple P». [1] Su alcance se marca con paréntesis, y cambiar el orden de los cuantificadores puede cambiar el significado. [1]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [Cuantificador](https://es.wikipedia.org/wiki/Cuantificador) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Un **cuantificador** indica a qué elementos de un dominio se aplica una afirmación. El universal $\forall$ exige todos los casos y el existencial $\exists$ pide al menos uno.
>
> ## Quién elige primero
>
> Compara estas dos proposiciones en los números enteros.
>
> $$
> \forall x\;\exists y\;(y>x),\qquad \exists y\;\forall x\;(y>x).
> $$
>
> La primera permite elegir $y=x+1$ después de conocer $x$. La segunda exige fijar el mismo $y$ antes de ver $x$. Para refutarla basta elegir $x=y$.
>
> ## Cómo negar
>
> Para negar «todos los libros están prestados» basta encontrar un solo libro libre, suponiendo que cada libro está libre o prestado. Escribe una [[logica|proposición]] precisa y aplica la regla
>
> $$
> \neg\forall x\;P(x)\iff\exists x\;\neg P(x).
> $$
>
> Vuelve a [[limite|Límite]]. Explica por qué el radio de entrada puede depender de la tolerancia y debe servir a todas las entradas de la vecindad indicada.
