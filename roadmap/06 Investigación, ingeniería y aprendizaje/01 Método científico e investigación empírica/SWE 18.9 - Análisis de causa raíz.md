---
id: swe-18-9
tipo: unidad
titulo: Análisis de causa raíz
orden: 3
procedencia: fuente
codigo: SWE 18.9
correspondencias:
- SWEBOK v4 18.9
relacionados: []
estado: sin-empezar
titulo_original: Root Cause Analysis
---

# Análisis de causa raíz

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[Método científico e investigación empírica]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.9 "Root Cause Analysis" · **Título original:** Root Cause Analysis

## Temas

- Root Cause Analysis Techniques ^t01
- Root Cause-Based Improvement ^t02

## Fuentes para investigar

- [[hamming-1986|You and Your Research]] · acceso: abierto
- [[zimmerman-2007|The development of scientific thinking skills in elementary and middle school]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.7 - Medición]] · [[INV-01 - Revisión de literatura y lectura crítica]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué observación te obligaría a revisar la explicación que más te convence? [[swebok4|Lectura de contexto]]

**Idea de base** · ¿Cómo distinguir dos explicaciones del mismo dato?

Propón dos causas de un mismo síntoma. Diseña una observación que separe sus predicciones antes de intervenir.

**Si te atascas** · [[Atlas por capas#Hipótesis|Hipótesis]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-9 --niveles 1`.

**Para estudiar un tema concreto** · Plantea dos hipótesis que expliquen el mismo dato. Diseña una observación en que difieran, fija el criterio antes de mirar y declara una explicación alternativa. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.9.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un fallo desaparece al reiniciar. ¿Demuestra eso su causa?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Solo identifica una acción que cambió el estado. Aísla variables, reproduce el síntoma y prueba una predicción causal.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-9 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis de causa raíz](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20de%20causa%20ra%C3%ADz) · Root Cause Analysis · [[Def · Control experimental|Control experimental]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Root Cause Analysis Techniques» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Control experimental
> {'id': 'hipotesis', 'nombre': 'Hipótesis', 'alias': ['hipótesis científica', 'predicción'], 'base': ['modelo', 'evidencia'], 'ayuda': ['logica'], 'debajo': ['modelo', 'evidencia'], 'problema': '¿Cómo distinguir dos explicaciones del mismo dato?', 'mecanismo': 'Deriva una predicción para una situación nueva bajo cada explicación. Explicita las condiciones auxiliares. Elige una observación en la que las predicciones difieran.', 'prueba': 'Un reloj parado y otro exacto coinciden al mediodía. ¿Cómo separarlos?', 'contraste': 'Observa ambos un minuto después frente a una referencia independiente con resolución suficiente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Hip%C3%B3tesis'}
>
> Dos recorridos de matrices con tamaños distintos confunden el efecto del orden de visita y el tamaño.
>
> **Prueba** · Fija tamaño y compilador, alterna el orden y registra medianas.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Root Cause-Based Improvement». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [stat.ME](https://arxiv.org/list/stat.ME/recent) · [experimental design](https://arxiv.org/search/?query=experimental+design&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
