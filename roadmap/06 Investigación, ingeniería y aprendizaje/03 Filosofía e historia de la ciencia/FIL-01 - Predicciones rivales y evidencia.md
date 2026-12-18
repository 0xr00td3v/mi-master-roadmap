---
id: own-fil-01
tipo: unidad
titulo: Predicciones rivales y evidencia
orden: 1
procedencia: decision
codigo: FIL-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Predicciones rivales y evidencia

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Investigación, ingeniería y aprendizaje]] · **Área** · [[Filosofía e historia de la ciencia]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Hipótesis auxiliares ^t01
- Predicción discriminante ^t02
- Revisión de modelos ^t03

## Pregunta de partida

Una serie finita de observaciones puede concordar con varios modelos. El desafío, discutido en filosofía de la ciencia como subdeterminación, consiste en diseñar observaciones que separen explicaciones rivales.

## Modelo y límites

Dos modelos del tiempo T en función del tamaño n son A(n)=2n y B(n)=n²−n+2. En n=1 y 2 coinciden. Una tercera observación debe tener precisión suficiente para distinguir sus predicciones. El reloj, la carga de fondo y el método forman parte de lo que se está probando.

## Laboratorio en papel y proyecto

Traza las dos curvas para n de 1 a 6. Antes de observar un valor ficticio de 13 ± 2 en n=4, fija una regla de descarte. Redacta una conclusión limitada y propone una explicación alternativa que pase las mediciones previas.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Stanford Encyclopedia of Philosophy, Underdetermination of Scientific Theory](https://plato.stanford.edu/entries/scientific-underdetermination/). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Filosofía e historia de la ciencia]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué razones tenemos para preferir un modelo si dos explican todos los datos que hemos visto? [[turing-1950|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir dos explicaciones del mismo dato?

Inventa dos curvas que pasen por las mismas observaciones. Elige un nuevo punto donde discrepen más que el error de medida.

**Si te atascas** · [[Atlas por capas#Hipótesis|Hipótesis]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-fil-01 --niveles 1`.

**Para estudiar un tema concreto** · Escribe tesis, premisas y criterio de justificación. Propón una explicación rival compatible con la evidencia y explica qué observación o argumento cambiaría tu posición. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "FIL-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué predice cada modelo para n=4? ¿Puede una medición de 8 ± 1 distinguirlos si ese es el único error posible?

> [!tip]- Contrasta tu respuesta después de intentarlo
> A predice 8 y B predice 14. El intervalo de 7 a 9 excluye 14 bajo el supuesto indicado. No establece que A sea universalmente correcto.

Practica en la terminal con `python3 estudio.py examen --tema own-fil-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Predicciones rivales y evidencia](https://es.wikipedia.org/wiki/Special:Search?search=Predicciones%20rivales%20y%20evidencia) · [[Def · Control experimental|Control experimental]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Hipótesis auxiliares» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Control experimental
> {'id': 'hipotesis', 'nombre': 'Hipótesis', 'alias': ['hipótesis científica', 'predicción'], 'base': ['modelo', 'evidencia'], 'ayuda': ['logica'], 'debajo': ['modelo', 'evidencia'], 'problema': '¿Cómo distinguir dos explicaciones del mismo dato?', 'mecanismo': 'Deriva una predicción para una situación nueva bajo cada explicación. Explicita las condiciones auxiliares. Elige una observación en la que las predicciones difieran.', 'prueba': 'Un reloj parado y otro exacto coinciden al mediodía. ¿Cómo separarlos?', 'contraste': 'Observa ambos un minuto después frente a una referencia independiente con resolución suficiente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Hip%C3%B3tesis'}
>
> Medir diez veces donde las curvas coinciden mejora precisión sin separar sus predicciones.
>
> **Prueba** · ¿Qué supuesto auxiliar revisarías si ambos modelos fallan?
>
> **Lectura de contraste** · Stanford Encyclopedia of Philosophy, Underdetermination of Scientific Theory. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Revisión de modelos». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.hist-ph](https://arxiv.org/list/physics.hist-ph/recent) · [history of physics](https://arxiv.org/search/?query=history+of+physics&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
