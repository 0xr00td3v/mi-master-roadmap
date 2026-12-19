---
aliases:
- quantifier
---
# Cuantificador

Un **cuantificador** indica a qué elementos de un dominio se aplica una afirmación. El universal $\forall$ exige todos los casos y el existencial $\exists$ pide al menos uno.

## Quién elige primero

Compara estas dos proposiciones en los números enteros.

$$
\forall x\;\exists y\;(y>x),\qquad \exists y\;\forall x\;(y>x).
$$

La primera permite elegir $y=x+1$ después de conocer $x$. La segunda exige fijar el mismo $y$ antes de ver $x$. Para refutarla basta elegir $x=y$.

## Cómo negar

Para negar «todos los libros están prestados» basta encontrar un solo libro libre, suponiendo que cada libro está libre o prestado. Escribe una [[Def · Proposición|proposición]] precisa y aplica la regla

$$
\neg\forall x\;P(x)\iff\exists x\;\neg P(x).
$$

Vuelve a [[Def · Límite]]. Explica por qué el radio de entrada puede depender de la tolerancia y debe servir a todas las entradas de la vecindad indicada.
