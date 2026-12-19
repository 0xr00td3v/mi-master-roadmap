---
id: "cuantificador"
titulo: "Cuantificador"
alias: ["para todo", "existe", "cuantificadores"]
unidad: "cs-msf-discrete"
requiere: ["logica", "conjunto"]
relaciones: {}
nucleo: false
principal: "cs-msf-discrete"
prueba: "Para enteros, ¿hay un y mayor que cada x? ¿Y un y para cada x?"
contraste: "Un único y fallaría al elegir x=y. Para cada x sí sirve y=x+1."
problema: "¿Por qué importa el orden de «todos» y «alguno»?"
mecanismo: "En «para cada x existe un y» el testigo puede depender de x. Si el mismo y debe servir a todos, la exigencia cambia."
origen: "archivo"
revision: "heredado"
pagina: "idea-cuantificador"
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
