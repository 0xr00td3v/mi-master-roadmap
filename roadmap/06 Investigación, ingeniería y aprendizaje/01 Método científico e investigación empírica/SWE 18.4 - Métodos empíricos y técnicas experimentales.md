---
id: swe-18-4
tipo: unidad
titulo: Métodos empíricos y técnicas experimentales
orden: 1
procedencia: fuente
codigo: SWE 18.4
correspondencias:
- SWEBOK v4 18.4
relacionados: []
estado: sin-empezar
titulo_original: Empirical Methods and Experimental Techniques
---

# Métodos empíricos y técnicas experimentales

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[Método científico e investigación empírica]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.4 "Empirical Methods and Experimental Techniques" · **Título original:** Empirical Methods and Experimental Techniques

## Temas

- Designed Experiment ^t01
- Observational Study ^t02
- Retrospective Study ^t03

## Fuentes para investigar

- [[hamming-1986|You and Your Research]] · acceso: abierto
- [[zimmerman-2007|The development of scientific thinking skills in elementary and middle school]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.7 - Medición]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué observación te obligaría a revisar la explicación que más te convence? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué cambiaría si interviniéramos sobre una variable?

Desmonta una afirmación causal en tratamiento, resultado y variables de confusión. Formula una predicción refutable.

**Si te atascas** · [[Atlas por capas#Causalidad|Causalidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-4 --niveles 1`.

**Para estudiar un tema concreto** · Plantea dos hipótesis que expliquen el mismo dato. Diseña una observación en que difieran, fija el criterio antes de mirar y declara una explicación alternativa. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué alternar el orden de dos programas al medirlos en el mismo equipo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Reduce la confusión por calentamiento, caché y deriva temporal. Registra el orden para poder reproducirlo.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Métodos empíricos y técnicas experimentales](https://es.wikipedia.org/wiki/Special:Search?search=M%C3%A9todos%20emp%C3%ADricos%20y%20t%C3%A9cnicas%20experimentales) · Empirical Methods and Experimental Techniques · [[Def · Control experimental|Control experimental]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Designed Experiment» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Control experimental
> {'id': 'causalidad', 'nombre': 'Causalidad', 'alias': ['causa', 'correlación', 'confusión causal'], 'base': ['experimento', 'cond'], 'ayuda': ['hipotesis'], 'debajo': ['experimento', 'cond'], 'problema': '¿Qué cambiaría si interviniéramos sobre una variable?', 'mecanismo': 'Distingue comparar grupos ya formados de asignar una intervención. Una causa común puede producir asociación. La aleatorización bien realizada ayuda a equilibrar causas previas en promedio.', 'prueba': '¿Vender más helados provoca más días de playa porque suelen coincidir?', 'contraste': 'Esa asociación también sería compatible con que el calor aumentara ambas cantidades. La dirección causal sigue abierta.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Causalidad'}
>
> Dos recorridos de matrices con tamaños distintos confunden el efecto del orden de visita y el tamaño.
>
> **Prueba** · Fija tamaño y compilador, alterna el orden y registra medianas.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Retrospective Study». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [experimental design](https://arxiv.org/search/?query=experimental+design&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
