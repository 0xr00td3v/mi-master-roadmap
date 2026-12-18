---
id: own-rob-01
tipo: unidad
titulo: Odometría de un robot diferencial
orden: 1
procedencia: decision
codigo: ROB-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Odometría de un robot diferencial

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Física e ingeniería electrónica para la computación]] · **Área** · [[Robótica]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Marco del robot ^t01
- Arco y desplazamiento ^t02
- Error acumulado ^t03

## Pregunta de partida

Un robot estima su movimiento a partir del giro de sus ruedas. La odometría presupone contacto sin deslizamiento. Por eso la navegación también necesita contrastar la posición con referencias externas.

## Modelo y límites

Si las ruedas recorren L y R y su separación es b, el avance sobre el arco central es (L+R)/2 y el cambio de orientación es (R−L)/b radianes. Se obtiene al restar las longitudes de dos arcos concéntricos. El avance sobre la curva no es la distancia recta entre sus extremos.

## Laboratorio en papel y proyecto

Dibuja un cuadrado con cuatro avances de un metro y giros en el sitio de π/2. Calcula L y R con b=0,4 m. Simula que la rueda derecha avanza un 1 % adicional en cada recta. Compara la orientación final con la inicial.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Lynch y Park, Modern Robotics, capítulo 13](https://modernrobotics.northwestern.edu/nu-gm-book-resource/). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Robótica]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué posición puede inferirse de medidas locales cuando los sensores son imperfectos y el entorno cambia? [[aima4|Lectura de contexto]]

**Idea de base** · ¿Cómo describir un giro independientemente del tamaño del círculo?

Desenrolla dos arcos concéntricos en rectas. Deduce el giro por diferencia de longitudes y describe cómo falsaría la predicción una rueda que patina.

**Si te atascas** · [[Atlas por capas#Ángulo|Ángulo]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-rob-01 --niveles 1`.

**Para estudiar un tema concreto** · Separa posición real, lectura e inferencia. Traza dos desplazamientos y repite con un pequeño sesgo constante. Explica cómo y dónde se acumula el error. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "ROB-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Las ruedas recorren 0,2 y 0,3 m en un giro con separación 0,5 m. ¿Qué cambio de orientación predices?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Con la izquierda en 0,2 m y la derecha en 0,3 m, el cambio es +0,2 rad hacia la izquierda. El centro recorre 0,25 m de arco.

Practica en la terminal con `python3 estudio.py examen --tema own-rob-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Odometría de un robot diferencial](https://es.wikipedia.org/wiki/Special:Search?search=Odometr%C3%ADa%20de%20un%20robot%20diferencial) · [[Def · Coordenadas homogéneas|Coordenadas homogéneas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Marco del robot» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Coordenadas homogéneas
> {'id': 'angulo', 'nombre': 'Ángulo', 'alias': ['radianes', 'radián', 'ángulos'], 'base': ['fraccion', 'medida'], 'ayuda': ['pi'], 'debajo': ['fraccion', 'medida'], 'problema': '¿Cómo describir un giro independientemente del tamaño del círculo?', 'mecanismo': 'Divide la longitud del arco por el radio. Al escalar el dibujo se multiplican ambos por el mismo factor. La razón es la medida angular en radianes.', 'prueba': 'Un arco mide 6 cm en un círculo de radio 3 cm. ¿Qué arco produce el mismo giro en radio 5 cm?', 'contraste': 'El giro es de 2 radianes. El nuevo arco mide 10 cm.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=%C3%81ngulo'}
>
> Con L=−R la orientación cambia aunque el centro permanezca quieto.
>
> **Prueba** · ¿En qué dirección avanza después de girar un cuarto de vuelta?
>
> **Lectura de contraste** · Lynch y Park, Modern Robotics, capítulo 13. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Error acumulado». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.RO](https://arxiv.org/list/cs.RO/recent) · [robot localization](https://arxiv.org/search/?query=robot+localization&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
