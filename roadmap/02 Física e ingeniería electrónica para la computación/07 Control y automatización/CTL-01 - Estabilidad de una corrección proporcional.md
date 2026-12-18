---
id: own-ctl-01
tipo: unidad
titulo: Estabilidad de una corrección proporcional
orden: 1
procedencia: decision
codigo: CTL-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Estabilidad de una corrección proporcional

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Física e ingeniería electrónica para la computación]] · **Área** · [[Control y automatización]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Referencia y error ^t01
- Ganancia proporcional ^t02
- Estabilidad en tiempo discreto ^t03

## Pregunta de partida

Un regulador recibe una medición y modifica el sistema que medirá después. El reto del control por realimentación es evitar que una corrección excesiva produzca una oscilación creciente.

## Modelo y límites

Supón el modelo ideal sin retardo xₙ₊₁ = xₙ + k(r − xₙ). Al restar la referencia r, el error se multiplica por 1 − k. La magnitud decrece si el valor absoluto del factor es menor que uno. No extrapoles la regla a un motor con saturación o retardo.

## Laboratorio en papel y proyecto

Dibuja ocho estados para k=0,5, 1, 2 y 2,1. En una segunda gráfica introduce un paso de retardo con dos estados iniciales iguales. Encuentra un valor estable en el modelo original que deje de converger con retardo.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Åström y Murray, Feedback Systems, capítulo sobre realimentación](https://fbsbook.org/). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Control y automatización]]

**Entrada** · [[Cálculo y análisis]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo hacer que las desviaciones de una meta produzcan una corrección en vez de una oscilación creciente? [[openstax-uphys1|Lectura de contexto]]

**Idea de base** · ¿Cuándo una entrada determina una salida?

Resta la referencia a ambos lados de la actualización. Localiza el factor de error y dibuja la frontera entre convergencia y oscilación persistente.

**Si te atascas** · [[Atlas por capas#Función|Función]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-ctl-01 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja referencia, salida, sensor y realimentación. Predice la respuesta ante un escalón. Introduce un retardo y explica cómo cambia tu argumento de estabilidad. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CTL-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Con referencia 10, estado 0 y k=1,5, ¿cuáles son los dos siguientes estados?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Primero 15 y luego 7,5. Se cruza la referencia y la magnitud del error se reduce a la mitad en cada paso.

Practica en la terminal con `python3 estudio.py examen --tema own-ctl-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estabilidad de una corrección proporcional](https://es.wikipedia.org/wiki/Special:Search?search=Estabilidad%20de%20una%20correcci%C3%B3n%20proporcional) · [[Def · Estado|Estado]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Referencia y error» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Estado
> {'id': 'funcion', 'nombre': 'Función', 'alias': ['funciones', 'function'], 'base': ['relacion'], 'ayuda': [], 'debajo': ['relacion'], 'problema': '¿Cuándo una entrada determina una salida?', 'mecanismo': 'Exige una salida para cada entrada del dominio y que sea única.', 'prueba': '¿Puede haber dos entradas con la misma salida?', 'contraste': 'Sí. La inyectividad es una exigencia adicional.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Funci%C3%B3n'}
>
> Con k=2 el error alterna de signo sin perder magnitud.
>
> **Prueba** · ¿Qué cambia si usas el error del instante anterior?
>
> **Lectura de contraste** · Åström y Murray, Feedback Systems, capítulo sobre realimentación. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Estabilidad en tiempo discreto». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [feedback stability](https://arxiv.org/search/?query=feedback+stability&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
