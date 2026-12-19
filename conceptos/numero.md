---
id: numero
titulo: Número natural
aliases:
  - números
  - número
  - aritmética
area: matematicas-elementales
temario:
  - own-mel-01
requiere:
  - conjunto
mecanismos:
  - conjunto
contrasta_con:
  - real
problema: ¿Qué permanece al cambiar cinco piedras por cinco fichas?
mecanismo: La cardinalidad finita se conserva con un emparejamiento uno a uno y exhaustivo.
prueba: ¿Por qué empezar en cero?
contraste: Es la cantidad de miembros del conjunto vacío en esta convención.
nucleo: true
modulo: "12"
bases_propuestas:
  - correspondencia-uno-a-uno
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Número natural

> [!abstract] Resumen de las fuentes (IA, con citas)
> Los números naturales sirven para contar los elementos de un conjunto: 1, 2, 3, 4… [1] Forman un conjunto ordenado e infinito en el que cada número tiene un sucesor. [1] Incluir o no el 0 es una convención: la teoría de conjuntos y la informática suelen incluirlo; ambas formas se usan hoy. [1] En teoría de conjuntos se construyen desde el vacío: 0 es ∅ y el sucesor de n es n ∪ {n}. [1]
>
> *Resumen redactado con IA a partir de las fuentes citadas. Compruébalo leyéndolas; cuando lo reescribas con tus palabras, borra esta línea.*

## Fuentes

1. [Número natural](https://es.wikipedia.org/wiki/N%C3%BAmero_natural) · Wikipedia en español, CC BY-SA 4.0

## Mis notas

## Lo que encontré

| Fecha | Tipo | Recurso | Qué aporta |
| --- | --- | --- | --- |

## Diagramas

## En papel

> [!note]- Texto anterior (escrito con IA, sin verificar)
> Un **número natural** permite expresar cuántos objetos tiene una colección finita. Aquí incluimos el cero entre los naturales.
>
> ## Antes de las cifras
>
> Reparte una ficha por cada libro. Si cada libro tiene exactamente una ficha y no sobra ninguna, las dos colecciones tienen la misma cantidad. Esa [[relacion|correspondencia]] permite comparar cantidades aunque desconozcas el nombre del número.
>
> ## Del vacío al sucesor
>
> Partimos de $0$, la cantidad de elementos del [[conjunto|conjunto]] vacío. Agregar un objeto distinto a una colección con $n$ elementos da su sucesor, $n+1$. Especificar una operación por su valor inicial y su regla de sucesión permite reconstruir la suma.
>
> $$
> a+0=a,\qquad a+(b+1)=(a+b)+1.
> $$
>
> Calcula $2+3$ aplicando solo esas reglas. Después escribe el resultado como cinco puntos, como 5 y como 101 en base dos. ¿Qué se mantuvo igual?
>
> ## Un límite del modelo
>
> Si unes dos colecciones que comparten un ejemplar, sumar los tamaños lo cuenta dos veces. Decide cuándo debes contar objetos y cuándo apariciones. Continúa con [[F4 · Número y representación]].
>
> ## En papel
>
> [[F4 · Número y representación]]
>
> ## Taller guiado
>
> > Propuesta de IA para contrastar con la lectura principal.
>
> Cambia de sitio cinco piedras. Establece una correspondencia uno a uno con cinco marcas sin volver a contar.
>
> **Construye** · Escribe cinco en base dos y base diez. Explica qué propiedad permanece invariante cuando cambia el numeral.
>
> **Investiga** · Busca el primer natural que no puedes representar con ocho bits sin signo y explica el desbordamiento.
