---
id: own-bio-01
tipo: unidad
titulo: Escala y geometría de los organismos
orden: 1
procedencia: decision
codigo: BIO-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Escala y geometría de los organismos

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias naturales y cognitivas]] · **Área** · [[Biología]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Semejanza geométrica ^t01
- Relación superficie y volumen ^t02
- Límites de un modelo ^t03

## Pregunta de partida

La geometría permite razonar sobre las restricciones de tamaño de un organismo idealizado. La ley cuadrado-cubo explica por qué ampliar una forma conservando sus proporciones cambia la relación entre su exterior y su interior.

## Modelo y límites

En un cubo de lado L, la superficie es 6L² y el volumen L³. El cociente es 6/L y tiene unidades de longitud inversa. Para formas semejantes se mantiene la dependencia inversa del tamaño aunque el coeficiente cambie.

## Laboratorio en papel y proyecto

Dibuja ocho cubos de papel de lado uno separados y luego apilados en un cubo mayor. Cuenta las caras expuestas antes y después. Explica por qué la misma cantidad de material puede tener áreas externas distintas y qué ignora este modelo geométrico.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[OpenStax, Biology 2e, §4.2 tamaño celular](https://openstax.org/books/biology-2e/pages/4-2-prokaryotic-cells). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Biología]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué propiedad geométrica cambia al crecer un organismo que conserva su forma? [[openstax-precalc2e|Lectura de contexto]]

**Idea de base** · ¿Qué cambia al multiplicar todas las longitudes por el mismo factor?

Cuenta caras expuestas antes y después de reunir ocho cubos. ¿Qué se conserva y qué cambia con la forma externa?

**Si te atascas** · [[Atlas por capas#Escala|Escala]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-bio-01 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja dos escalas de organización. Separa estructura observada de función propuesta y busca una explicación alternativa. Especifica qué comparación discriminaría entre ambas. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "BIO-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Al triplicar el lado de un cubo, ¿por qué factor cambia su superficie por unidad de volumen?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La superficie se multiplica por 9 y el volumen por 27. El cociente queda en un tercio del original.

Practica en la terminal con `python3 estudio.py examen --tema own-bio-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Escala y geometría de los organismos](https://es.wikipedia.org/wiki/Special:Search?search=Escala%20y%20geometr%C3%ADa%20de%20los%20organismos) · [[Def · Proporciones|Proporciones]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Semejanza geométrica» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Proporciones
> {'id': 'escala', 'nombre': 'Escala', 'alias': ['semejanza geométrica', 'escalado'], 'base': ['producto', 'medida'], 'ayuda': ['potencia'], 'debajo': ['producto', 'medida'], 'problema': '¿Qué cambia al multiplicar todas las longitudes por el mismo factor?', 'mecanismo': 'Para un cubo de lado L compara 6L² con L³. Aplica el factor a cada dimensión. El cociente superficie entre volumen cambia en proporción inversa al lado.', 'prueba': 'Si se duplica el lado, ¿qué ocurre con el cociente?', 'contraste': 'La superficie se cuadruplica y el volumen se multiplica por ocho. El cociente se reduce a la mitad.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Escala'}
>
> Un cubo de lado dos tiene superficie 24 y volumen 8, así que su cociente es 3 en unidades inversas.
>
> **Prueba** · ¿Qué pasa con la razón si se cambia solo una dimensión?
>
> **Lectura de contraste** · OpenStax, Biology 2e, §4.2 tamaño celular. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Límites de un modelo». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [q-bio.PE](https://arxiv.org/list/q-bio.PE/recent) · [population dynamics](https://arxiv.org/search/?query=population+dynamics&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
