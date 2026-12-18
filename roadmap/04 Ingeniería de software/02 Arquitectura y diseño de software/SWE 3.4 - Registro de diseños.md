---
id: swe-3-4
tipo: unidad
titulo: Registro de diseños
orden: 8
procedencia: fuente
codigo: SWE 3.4
correspondencias:
- SWEBOK v4 3.4
relacionados: []
estado: sin-empezar
titulo_original: Recording Software Designs
---

# Registro de diseños

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Arquitectura y diseño de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 3 (Software Design), sección 3.4 "Recording Software Designs" · **Título original:** Recording Software Designs

## Temas

- Model-Based Design ^t01
- Structural Design Descriptions ^t02
- Behavioral Design Descriptions ^t03
- Design Patterns and Styles ^t04
- Specialized and Domain-Specific Languages ^t05
- Design Rationale ^t06

## Fuentes para investigar

- [[brooks-1987|No Silver Bullet Essence and Accidents of Software Engineering]] · acceso: restringido
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[parnas-1972|On the criteria to be used in decomposing systems into modules]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 3.3 - Cualidades del diseño]] · [[SWE 3.5 - Estrategias y métodos de diseño]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo repartir decisiones para que cambiar una de ellas exija revisar el menor número posible de componentes? [[parnas-1972|Lectura de contexto]]

**Idea de base** · ¿Qué respalda una afirmación?

Reconstruye una decisión a partir de contexto, alternativas y consecuencias. ¿Qué dato falta si solo ves el diagrama final?

**Si te atascas** · [[Atlas por capas#Evidencia|Evidencia]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-3-4 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja dos componentes y su contrato. Predice qué partes cambiarían ante un requisito nuevo. Cambia un límite de responsabilidad y vuelve a contar dependencias. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 3.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué perderías si un registro de decisión solo guardara la opción ganadora?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Faltarían contexto, restricciones, opciones rechazadas y condiciones que justificarían reabrir la decisión.

Practica en la terminal con `python3 estudio.py examen --tema swe-3-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Registro de diseños](https://es.wikipedia.org/wiki/Special:Search?search=Registro%20de%20dise%C3%B1os) · Recording Software Designs · [[Def · Acoplamiento|Acoplamiento]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Model-Based Design» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Acoplamiento
> {'id': 'evidencia', 'nombre': 'Evidencia', 'alias': ['epistemología'], 'base': ['objeto'], 'ayuda': [], 'debajo': [], 'problema': '¿Qué respalda una afirmación?', 'mecanismo': 'Conserva procedencia, observación y paso inferencial por separado.', 'prueba': '¿Dos artículos que citan el mismo ensayo son dos ensayos?', 'contraste': 'Ambos dependen de una misma medición.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Evidencia'}
>
> Si tres pantallas leen directamente un formato de disco, renombrar un campo puede romper las tres.
>
> **Prueba** · Introduce un adaptador y compara el número de consumidores afectados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 2–3. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Design Rationale». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software architecture](https://arxiv.org/search/?query=software+architecture&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
