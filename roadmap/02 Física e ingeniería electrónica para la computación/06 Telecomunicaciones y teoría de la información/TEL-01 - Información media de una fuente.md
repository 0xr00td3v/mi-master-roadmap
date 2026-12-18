---
id: own-tel-01
tipo: unidad
titulo: Información media de una fuente
orden: 1
procedencia: decision
codigo: TEL-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Información media de una fuente

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Física e ingeniería electrónica para la computación]] · **Área** · [[Telecomunicaciones y teoría de la información]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Sorpresa de un símbolo ^t01
- Entropía binaria ^t02
- Longitud media de un código ^t03

## Pregunta de partida

La teoría de Shannon distingue la cantidad de información de un mensaje de su significado. ¿Cómo cuantificarías lo inesperado de una señal si sabes qué símbolos aparecen?

## Modelo y límites

Un símbolo de probabilidad p positiva aporta −log₂(p) bits de sorpresa. Si dos sucesos son independientes, multiplicas sus probabilidades y sumas sus sorpresas. La entropía es el promedio ponderado de esas sorpresas. Los sucesos imposibles aportan cero al promedio por continuidad.

## Laboratorio en papel y proyecto

Para probabilidades 1/2, 1/4, 1/8 y 1/8, asigna 0, 10, 110 y 111. Calcula la longitud media. Verifica que puedes leer una concatenación sin separadores. Intercambia los códigos extremos y explica el coste adicional.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Shannon, A Mathematical Theory of Communication, parte I §6](https://people.math.harvard.edu/~ctm/home/text/others/shannon/entropy/entropy.pdf). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Telecomunicaciones y teoría de la información]]

**Entrada** · [[Probabilidad y estadística]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cuánto puede acortarse una representación si ciertos símbolos son mucho más frecuentes que otros? [[shannon-1948|Lectura de contexto]]

**Idea de base** · ¿Cómo medir la incertidumbre media de una fuente discreta?

Deduce por qué sumar sorpresas de sucesos independientes sugiere usar un logaritmo de su probabilidad conjunta. Compara bases dos y diez.

**Si te atascas** · [[Atlas por capas#Entropía de Shannon|Entropía de Shannon]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-tel-01 --niveles 1`.

**Para estudiar un tema concreto** · Construye un alfabeto pequeño y dos distribuciones de mensajes. Distingue símbolo, señal y canal. Compara redundancia, coste y recuperación ante un error. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "TEL-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué entropía tiene una moneda que siempre da cara? ¿Y una moneda justa?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La primera tiene cero bits por lanzamiento porque el resultado es seguro. La justa aporta un bit de media, con dos resultados equiprobables.

Practica en la terminal con `python3 estudio.py examen --tema own-tel-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Información media de una fuente](https://es.wikipedia.org/wiki/Special:Search?search=Informaci%C3%B3n%20media%20de%20una%20fuente) · [[Def · Bit|Bit]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Sorpresa de un símbolo» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Bit
> {'id': 'entropia', 'nombre': 'Entropía de Shannon', 'alias': ['entropía', 'teoría de la información'], 'base': ['prob', 'logaritmo'], 'ayuda': ['bit'], 'debajo': ['prob', 'logaritmo'], 'problema': '¿Cómo medir la incertidumbre media de una fuente discreta?', 'mecanismo': 'Para cada resultado de probabilidad positiva calcula el logaritmo en base dos de su probabilidad inversa. Promedia esos valores ponderando por su probabilidad.', 'prueba': 'Compara un símbolo seguro con una moneda justa.', 'contraste': 'El símbolo seguro aporta cero bits de incertidumbre. Cada cara de la moneda tiene sorpresa de un bit y el promedio vale un bit.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Entrop%C3%ADa%20de%20Shannon'}
>
> Si p=1/8, su sorpresa es 3 bits. Eso no determina el promedio de la fuente.
>
> **Prueba** · ¿Cuántos bits de sorpresa aporta una pareja independiente de esos símbolos?
>
> **Lectura de contraste** · Shannon, A Mathematical Theory of Communication, parte I §6. **Práctica relacionada** · [[03 · Bytes y representación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Longitud media de un código». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.IT](https://arxiv.org/list/cs.IT/recent) · [channel capacity](https://arxiv.org/search/?query=channel+capacity&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
