---
id: logica
titulo: Proposición
aliases:
  - lógica
  - proposiciones
area: requisitos
temario:
  - swe-1-3
requiere:
  - objeto
problema: ¿Qué podría ser verdadero o falso?
mecanismo: Fija una interpretación y las condiciones de verdad. En lógica clásica hay dos valores.
prueba: ¿Es «abre la puerta» una proposición?
contraste: Es una orden. «La puerta está abierta» admite una evaluación en un contexto.
nucleo: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Proposición

Una **proposición** es el contenido de una afirmación que, fijada su interpretación, admite un valor de verdad en lógica clásica.

## De las palabras al argumento

«Devuelve el libro» es una orden. «El ejemplar A está libre a las doce» permite contrastar una afirmación si identificas el día y el ejemplar. «El número $x$ es par» todavía depende del valor asignado o de un [[cuantificador|cuantificador]].

## Una garantía que puede fallar

Sea $P$ la proposición «se registró una devolución» y $Q$ la proposición «el ejemplar figura como libre inmediatamente después». La implicación $P\Rightarrow Q$ falla exactamente cuando $P$ es verdadera y $Q$ falsa.

| P | Q | Implicación |
|---|---|---|
| Verdadera | Verdadera | Verdadera |
| Verdadera | Falsa | Falsa |
| Falsa | Verdadera | Verdadera |
| Falsa | Falsa | Verdadera |

## Para ponerla a prueba

¿Que el ejemplar esté libre demuestra que hubo una devolución? Construye una historia alternativa. Consulta [[F3 · Lógica y condiciones]].

## En papel

[[F3 · Lógica y condiciones]]
