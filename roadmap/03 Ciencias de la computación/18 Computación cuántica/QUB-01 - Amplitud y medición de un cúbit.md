---
id: own-qub-01
tipo: unidad
titulo: Amplitud y medición de un cúbit
orden: 1
procedencia: decision
codigo: QUB-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Amplitud y medición de un cúbit

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias de la computación]] · **Área** · [[Computación cuántica]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Vector de estado ^t01
- Regla de Born ^t02
- Puerta de Hadamard ^t03

## Pregunta de partida

Una lista de probabilidades describe los resultados de medir en una base concreta. Las amplitudes permiten predecir también lo que pasa al transformar el estado antes de medir. La interferencia distingue ambas descripciones.

## Modelo y límites

En la base computacional un estado puro se representa por (a,b), con la suma de los cuadrados de sus módulos igual a uno. La probabilidad de leer 1 es el módulo de b al cuadrado. La puerta H transforma el vector en (a+b,a−b)/√2.

## Laboratorio en papel y proyecto

Construye la matriz H en papel. Multiplica H por su traspuesta y comprueba que conserva norma. Calcula las probabilidades tras cada puerta en H, cambio de signo del segundo componente, H. Repite omitiendo el cambio de signo y compara.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[IBM Quantum Learning, Basics of quantum information, sistemas individuales](https://quantum.cloud.ibm.com/learning/en/courses/basics-of-quantum-information). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Computación cuántica]]

**Entrada** · [[Álgebra lineal]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo representar efectos de interferencia que no distingue una lista de probabilidades de medición en una única base? [[openstax-uphys3|Lectura de contexto]]

**Idea de base** · ¿Cómo predecir el efecto sobre cualquier vector a partir de una base?

Descompón la matriz de Hadamard por columnas. Verifica norma y ortogonalidad antes de aplicarla dos veces.

**Si te atascas** · [[Atlas por capas#Transformación lineal|Transformación lineal]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-qub-01 --niveles 1`.

**Para estudiar un tema concreto** · Escribe el estado, la base de medida y las probabilidades. Comprueba la normalización y compara dos preparaciones al cambiar de base. Distingue amplitudes de frecuencias. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "QUB-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Al aplicar H dos veces a (1,0) sin medir entre medias, ¿con qué probabilidad se lee 0?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Después de la primera H ambos componentes son 1/√2. La segunda devuelve (1,0), así que se obtiene 0 con probabilidad uno.

Practica en la terminal con `python3 estudio.py examen --tema own-qub-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Amplitud y medición de un cúbit](https://es.wikipedia.org/wiki/Special:Search?search=Amplitud%20y%20medici%C3%B3n%20de%20un%20c%C3%BAbit) · [[Def · Transformación lineal|Transformación lineal]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Vector de estado» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Transformación lineal
> {'id': 'matriz', 'nombre': 'Transformación lineal', 'alias': ['matriz', 'matrices'], 'base': ['vector', 'funcion'], 'ayuda': ['base'], 'debajo': ['vector', 'funcion'], 'problema': '¿Cómo predecir el efecto sobre cualquier vector a partir de una base?', 'mecanismo': 'Conserva sumas y escalas. En bases fijas, cada columna de la matriz representa la imagen de un vector de la base de partida.', 'prueba': '¿Sumar un desplazamiento fijo no nulo es lineal?', 'contraste': 'No. La imagen del cero dejaría de ser cero.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Transformaci%C3%B3n%20lineal'}
>
> Los estados (1,1)/√2 y (1,−1)/√2 dan las mismas probabilidades en la base computacional, pero H los distingue.
>
> **Prueba** · ¿Qué resultado cierto produce H en cada estado?
>
> **Lectura de contraste** · IBM Quantum Learning, Basics of quantum information, sistemas individuales. **Práctica relacionada** · [[13 · Prueba matemática]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Puerta de Hadamard». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [quant-ph](https://arxiv.org/list/quant-ph/recent) · [quantum circuits](https://arxiv.org/search/?query=quantum+circuits&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
