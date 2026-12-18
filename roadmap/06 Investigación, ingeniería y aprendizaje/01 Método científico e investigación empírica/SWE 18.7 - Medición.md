---
id: swe-18-7
tipo: unidad
titulo: Medición
orden: 2
procedencia: fuente
codigo: SWE 18.7
correspondencias:
- SWEBOK v4 18.7
relacionados: []
estado: sin-empezar
titulo_original: Measurement
---

# Medición

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[Método científico e investigación empírica]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.7 "Measurement" · **Título original:** Measurement

## Temas

- Levels (Scales) of Measurement ^t01
- Implications of Measurement Theory for Programming Languages ^t02
- Direct and Derived Measures ^t03
- Reliability and Validity ^t04
- Assessing Reliability ^t05
- Goal-Question-Metric Paradigm: Why Measure? ^t06

## Fuentes para investigar

- [[hamming-1986|You and Your Research]] · acceso: abierto
- [[zimmerman-2007|The development of scientific thinking skills in elementary and middle school]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.4 - Métodos empíricos y técnicas experimentales]] · [[SWE 18.9 - Análisis de causa raíz]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué observación te obligaría a revisar la explicación que más te convence? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Qué valores puede sostener una lectura experimental?

Repite una lectura con el mismo instrumento y luego con un patrón. Distingue reproducibilidad y calibración.

**Si te atascas** · [[Atlas por capas#Incertidumbre de medida|Incertidumbre de medida]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-7 --niveles 1`.

**Para estudiar un tema concreto** · Plantea dos hipótesis que expliquen el mismo dato. Diseña una observación en que difieran, fija el criterio antes de mirar y declara una explicación alternativa. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.7.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un instrumento muestra tres decimales. ¿Garantiza esa exactitud?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Los dígitos indican resolución de lectura. La exactitud requiere referencia, calibración y caracterización del error.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-7 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Medición](https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n) · Measurement · [[Def · Control experimental|Control experimental]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Levels (Scales) of Measurement» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Control experimental
> {'id': 'incertidumbre', 'nombre': 'Incertidumbre de medida', 'alias': ['incertidumbre', 'resolución instrumental'], 'base': ['medida', 'datos'], 'ayuda': ['varianza'], 'debajo': ['medida', 'datos'], 'problema': '¿Qué valores puede sostener una lectura experimental?', 'mecanismo': 'Declara la resolución del instrumento, la variación entre réplicas y las fuentes de sesgo. Una estimación de incertidumbre requiere un modelo que indique cómo se combinan esas contribuciones.', 'prueba': '¿Diez lecturas idénticas garantizan que una balanza está bien calibrada?', 'contraste': 'Un desplazamiento constante puede afectar a todas. Hace falta una referencia independiente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Incertidumbre%20de%20medida'}
>
> Dos recorridos de matrices con tamaños distintos confunden el efecto del orden de visita y el tamaño.
>
> **Prueba** · Fija tamaño y compilador, alterna el orden y registra medianas.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Goal-Question-Metric Paradigm: Why Measure?». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [experimental design](https://arxiv.org/search/?query=experimental+design&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
