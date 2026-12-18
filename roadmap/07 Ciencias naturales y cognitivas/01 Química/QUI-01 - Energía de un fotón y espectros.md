---
id: own-qui-01
tipo: unidad
titulo: Energía de un fotón y espectros
orden: 1
procedencia: decision
codigo: QUI-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Energía de un fotón y espectros

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias naturales y cognitivas]] · **Área** · [[Química]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Longitud de onda ^t01
- Frecuencia ^t02
- Transiciones de energía ^t03

## Pregunta de partida

La posición de una línea espectral permite estimar una diferencia de energía en una transición de un átomo. Los espectros discretos fueron una de las pistas para construir modelos cuánticos de la materia.

## Modelo y límites

En el vacío, c=λν y la energía de un fotón satisface E=hν. Combinando ambas expresiones, E=hc/λ. Para λ en nanómetros puedes usar hc ≈ 1240 eV·nm. Distingue la energía por fotón de la energía total de la luz.

## Laboratorio en papel y proyecto

Representa E frente a λ para 400, 500, 600 y 700 nm. Dibuja después E frente a 1/λ. Compara las pendientes y comprueba una fila empleando metros y unidades SI. Anota redondeo y unidades.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[OpenStax, Chemistry 2e, §6.1 Electromagnetic Energy](https://openstax.org/books/chemistry-2e/pages/6-1-electromagnetic-energy). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Química]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Por qué ciertas sustancias emiten luz en líneas discretas y qué se puede deducir de su posición? [[openstax-uphys3|Lectura de contexto]]

**Idea de base** · ¿Cómo describir una perturbación que cambia en espacio y tiempo?

Sustituye frecuencia por velocidad entre longitud de onda en la energía del fotón. Comprueba las dimensiones antes de calcular.

**Si te atascas** · [[Atlas por capas#Onda|Onda]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-qui-01 --niveles 1`.

**Para estudiar un tema concreto** · Distingue la lectura macroscópica, el modelo microscópico y el símbolo. Comprueba unidades y conservación en un ejemplo. Señala qué parte del dibujo es inferida. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "QUI-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué energía aproximada corresponde a 620 nm y qué ocurre al reducir la longitud de onda a la mitad?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 1240/620 da 2 eV por fotón. A 310 nm son 4 eV. El cociente conserva las unidades de energía.

Practica en la terminal con `python3 estudio.py examen --tema own-qui-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Energía de un fotón y espectros](https://es.wikipedia.org/wiki/Special:Search?search=Energ%C3%ADa%20de%20un%20fot%C3%B3n%20y%20espectros) · [[Def · Energía|Energía]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Longitud de onda» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Energía
> {'id': 'onda', 'nombre': 'Onda', 'alias': ['frecuencia', 'señal', 'ondas'], 'base': ['funcion', 'medida'], 'ayuda': [], 'debajo': ['funcion', 'medida'], 'problema': '¿Cómo describir una perturbación que cambia en espacio y tiempo?', 'mecanismo': 'Para una onda periódica viajera, un periodo desplaza el patrón una longitud de onda.', 'prueba': 'Si avanza a 10 m/s con frecuencia 2 Hz, ¿qué longitud tiene?', 'contraste': '5 m porque tarda medio segundo por ciclo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Onda'}
>
> Dos haces con la misma longitud de onda pueden transportar distinta potencia.
>
> **Prueba** · ¿Qué magnitud extra necesitas para pasar de energía por fotón a potencia media?
>
> **Lectura de contraste** · OpenStax, Chemistry 2e, §6.1 Electromagnetic Energy. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Transiciones de energía». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.chem-ph](https://arxiv.org/list/physics.chem-ph/recent) · [molecular spectra](https://arxiv.org/search/?query=molecular+spectra&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
