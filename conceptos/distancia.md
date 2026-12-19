---
id: distancia
titulo: Distancia
aliases:
  - métrica
  - valor absoluto
area: matematicas-elementales
temario:
  - own-mel-09
requiere:
  - real
recomienda:
  - fraccion
mecanismos:
  - numero
problema: ¿Qué significa estar cerca?
mecanismo: En la recta real usa el valor absoluto de la diferencia. La distancia no es negativa y respeta la desigualdad triangular.
prueba: ¿Cuánto separa −2 de 3?
contraste: Cinco unidades en ambas direcciones.
nucleo: false
modulo: "13"
bases_propuestas:
  - teorema-de-pitagoras
  - coordenadas
leido: false
estado_redaccion: sin-revisar
autor_esqueleto: importado
---
# Distancia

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
> La **distancia** asigna un número a la separación entre dos objetos. Qué significa «cerca» depende de cómo decidas medir.
>
> ## De la recta al plano
>
> En la recta, el desplazamiento de $a$ a $b$ es $b-a$. Invertir el sentido cambia el signo. Para medir separación usamos $d(a,b)=|b-a|$. Empieza contando pasos con [[numero|números naturales]] y luego admite fracciones de un paso.
>
> En el plano compara dos puntos separados tres unidades horizontales y cuatro verticales. Si puedes ir en línea recta, Pitágoras da $\sqrt{3^2+4^2}=5$. En calles perpendiculares, viajar sin diagonales cuesta $3+4=7$.
>
> ## Reglas de una métrica
>
> Una métrica toma valores no negativos, vale cero exactamente para objetos iguales y es simétrica. La desigualdad triangular exige que pasar por un tercer punto no reduzca la distancia directa medida con la misma regla.
>
> $$
> d(x,z)\le d(x,y)+d(y,z)
> $$
>
> Prueba la distancia al cuadrado en los puntos $0,1,2$. ¿Qué regla falla? Transfiere el resultado al radio de entrada en la definición de [[limite|límite]].
>
> > [!tip]- Comprobar
> > Los extremos dan 4 y los dos tramos suman 2. El cuadrado de la distancia usual incumple la desigualdad triangular.
