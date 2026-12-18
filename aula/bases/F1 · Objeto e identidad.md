# ¿Cuántos libros tienes?

[[Antes de programar]] · [[Capas.pdf|Hoja 1]] · [[F2 · Evidencia y modelos|Siguiente]]

Sobre la mesa hay dos ejemplares de la misma edición de un libro, con el mismo texto. Uno tiene una esquina doblada. Dibuja ambos y responde antes de seguir. ¿Tienes uno o dos? ¿Qué tendría que perder la biblioteca para que cambiara tu respuesta?

## El problema que obliga a definir

El bibliotecario necesita saber qué puede prestar. El traductor necesita saber cuántos textos traducir. Los dos cuentan, pero eligen objetos distintos. Un **objeto de estudio** es aquello que decides distinguir para responder una pregunta. Una **propiedad** es algo que puedes afirmar de él. Un **identificador** es una marca que usamos para referirnos a él.

Un nombre puede cambiar mientras el objeto persiste. Dos cosas pueden compartir todas las propiedades que registraste. Elige un criterio de identidad antes de contar. Es una pregunta de [ontología](https://es.wikipedia.org/wiki/Ontolog%C3%ADa) aplicada al diseño de datos.

## Desmonta el caso

1. Recorta dos tarjetas con el mismo título. Marca a lápiz A y B en el reverso.
2. Presta A. Si tu registro solo tiene el título, intenta averiguar qué ejemplar falta. ¿Qué información perdiste?
3. Cambia la etiqueta A por C en el mismo libro. Distingue sustituir una etiqueta de sustituir un ejemplar. Dibuja la historia de cada uno.
4. Propón una regla para contar ediciones y otra para contar ejemplares. Inventa dos ediciones del mismo título que tu primera regla confundiría.

> [!tip]- Contraste
> La mesa contiene dos ejemplares de una edición. Si prestas A queda un ejemplar y sigue representada la edición. El título por sí solo no permite deducir el préstamo. Un código único por ejemplar que se mantiene durante los préstamos ayuda a rastrearlo. Si se reasigna, conserva su historial.

**Defensa sin notas**. Aplica tus reglas a una foto y dos copias digitales. ¿Qué comparación usarías para cobrar almacenamiento? ¿Y para reconocer la misma escena tras cambiar la resolución?

**Para leer** · [Stanford Encyclopedia of Philosophy, Identity](https://plato.stanford.edu/entries/identity/). Busca la diferencia entre identidad y semejanza. Más adelante contrasta con [[codd-1970]] y [[Atlas por capas#Objeto|objeto]].

**Evidencia F1** · Dos criterios, un contraejemplo y un dibujo de lo que cambia. Guarda el folio con `python3 estudio.py listo F1 "mi evidencia real"`.
