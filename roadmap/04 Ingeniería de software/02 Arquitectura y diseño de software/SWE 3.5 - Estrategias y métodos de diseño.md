---
id: swe-3-5
tipo: unidad
titulo: Estrategias y métodos de diseño
orden: 9
procedencia: fuente
codigo: SWE 3.5
correspondencias:
- SWEBOK v4 3.5
relacionados: []
estado: sin-empezar
titulo_original: Software Design Strategies and Methods
---

# Estrategias y métodos de diseño

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 3 (Software Design), sección 3.5 "Software Design Strategies and Methods" · **Título original:** Software Design Strategies and Methods

## Temas

- General Strategies ^t01
- Function-Oriented (or Structured) Design ^t02
- Data-Centered Design ^t03
- Object-Oriented Design ^t04
- User-Centered Design ^t05
- Component-Based Design (CBD) ^t06
- Event-Driven Design ^t07
- Aspect-Oriented Design (AOD) ^t08
- Constraint-Based Design ^t09
- Other Methods ^t10

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 3.4 - Registro de diseños]] · [[SWE 3.6 - Análisis y evaluación de la calidad del diseño]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo repartir decisiones para que cambiar una de ellas exija revisar el menor número posible de componentes? [[parnas-1972|Lectura de contexto]]

**Idea de base** · ¿Qué alternativa satisface una necesidad con restricciones?

Divide por funciones y después por objetos. Compara las modificaciones necesarias ante un mismo cambio.

**Si te atascas** · [[Atlas por capas#Diseño de ingeniería|Diseño de ingeniería]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-3-5 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja dos componentes y su contrato. Predice qué partes cambiarían ante un requisito nuevo. Cambia un límite de responsabilidad y vuelve a contar dependencias. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 3.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos proveedores de calendario usan formatos distintos. ¿Qué patrón permitiría una interfaz común?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Un adaptador por proveedor traduce las representaciones externas al contrato interno.

Practica en la terminal con `python3 estudio.py examen --tema swe-3-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Estrategias y métodos de diseño](https://es.wikipedia.org/wiki/Special:Search?search=Estrategias%20y%20m%C3%A9todos%20de%20dise%C3%B1o) · Software Design Strategies and Methods · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «General Strategies» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Acoplamiento
> {'id': 'diseno', 'nombre': 'Diseño de ingeniería', 'alias': ['ingeniería', 'arquitectura de software'], 'base': ['modelo', 'contrato'], 'ayuda': ['valor'], 'debajo': ['contrato', 'modelo'], 'problema': '¿Qué alternativa satisface una necesidad con restricciones?', 'mecanismo': 'Compara opciones bajo una misma carga y documenta qué sacrificas y qué conservarías al sustituir una parte.', 'prueba': '¿Reducir piezas implica mayor fiabilidad?', 'contraste': 'Falta analizar dependencias, redundancia y modos de fallo.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Dise%C3%B1o%20de%20ingenier%C3%ADa'}
>
> Si tres pantallas leen directamente un formato de disco, renombrar un campo puede romper las tres.
>
> **Prueba** · Introduce un adaptador y compara el número de consumidores afectados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 2–3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Other Methods». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
