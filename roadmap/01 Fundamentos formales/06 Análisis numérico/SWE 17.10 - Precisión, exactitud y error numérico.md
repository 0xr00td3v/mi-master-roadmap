---
id: swe-17-10
tipo: unidad
titulo: Precisión, exactitud y error numérico
orden: 1
procedencia: fuente
codigo: SWE 17.10
correspondencias:
- SWEBOK v4 17.10
relacionados: []
estado: sin-empezar
titulo_original: Numerical Precision, Accuracy, and Error
---

# Precisión

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Fundamentos formales]] · **Área:** [[Análisis numérico]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 17 (Mathematical Foundations), sección 17.10 "Numerical Precision, Accuracy, and Error" · **Título original:** Numerical Precision, Accuracy, and Error

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Error absoluto, relativo y cifras significativas ^t01
- Redondeo y pérdida de precisión por cancelación ^t02

## Fuentes para investigar

- [[concrete-math|Concrete mathematics: a foundation for computer science]] · acceso: restringido
- [[goldberg-float|What every computer scientist should know about floating-point arithmetic]] · acceso: restringido
- [[higham-accuracy|Accuracy and Stability of Numerical Algorithms: Second Edition]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[NUM-02 - Métodos numéricos fundamentales]]

**Entrada** · [[Álgebra lineal]] · [[Cálculo y análisis]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · Cuando una expresión exacta no cabe en la máquina, ¿cómo distinguir el error del método del de representación? [[goldberg-float|Lectura de contexto]]

**Idea de base** · ¿Qué valores puede sostener una lectura experimental?

Separa error sistemático y variación con cinco lecturas idénticas desplazadas del patrón. ¿Qué mejora promediar y qué permanece?

**Si te atascas** · [[Atlas por capas#Incertidumbre de medida|Incertidumbre de medida]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-17-10 --niveles 1`.

**Para estudiar un tema concreto** · Construye un caso con solución conocida. Refina el paso y después la precisión por separado. Compara los errores y explica si tu referencia también es aproximada. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 17.10.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un sensor siempre lee 9,8 cuando la referencia es 10. ¿Qué tipo de error sugiere?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Alta repetibilidad con sesgo de −0,2. La magnitud del error relativo es 2 %.

Practica en la terminal con `python3 estudio.py examen --tema swe-17-10 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Precisión, exactitud y error numérico](https://es.wikipedia.org/wiki/Special:Search?search=Precisi%C3%B3n%2C%20exactitud%20y%20error%20num%C3%A9rico) · Numerical Precision, Accuracy, and Error · [[Def · Cancelación|Cancelación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Error absoluto, relativo y cifras significativas» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cancelación
> {'id': 'incertidumbre', 'nombre': 'Incertidumbre de medida', 'alias': ['incertidumbre', 'resolución instrumental'], 'base': ['medida', 'datos'], 'ayuda': ['varianza'], 'debajo': ['medida', 'datos'], 'problema': '¿Qué valores puede sostener una lectura experimental?', 'mecanismo': 'Declara la resolución del instrumento, la variación entre réplicas y las fuentes de sesgo. Una estimación de incertidumbre requiere un modelo que indique cómo se combinan esas contribuciones.', 'prueba': '¿Diez lecturas idénticas garantizan que una balanza está bien calibrada?', 'contraste': 'Un desplazamiento constante puede afectar a todas. Hace falta una referencia independiente.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Incertidumbre%20de%20medida'}
>
> Al redondear 1,004 y 1,003 a dos decimales se obtiene diferencia cero en lugar de 0,001.
>
> **Prueba** · Repite con tres precisiones y grafica el error relativo.
>
> **Lectura de contraste** · Goldberg, What Every Computer Scientist Should Know About Floating-Point Arithmetic, Cancellation. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Redondeo y pérdida de precisión por cancelación». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [math.NA](https://arxiv.org/list/math.NA/recent) · [floating point error](https://arxiv.org/search/?query=floating+point+error&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
