---
id: swe-6-6
tipo: unidad
titulo: Herramientas de operaciones
orden: 6
procedencia: fuente
codigo: SWE 6.6
correspondencias:
- SWEBOK v4 6.6
relacionados: []
estado: sin-empezar
titulo_original: Software Engineering Operations Tools
---

# Herramientas de operaciones

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 6 (Software Engineering Operations), sección 6.6 "Software Engineering Operations Tools" · **Título original:** Software Engineering Operations Tools

## Temas

- Containers and Virtualization ^t01
- Deployment ^t02
- Automated Test ^t03
- Monitoring and Telemetry ^t04

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 6.5 - Consideraciones prácticas de operaciones]] · [[SWE 7.1 - Fundamentos de mantenimiento]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿A quién representan las mediciones?

Contrasta registros de eventos, métricas agregadas y trazas de una solicitud. ¿Qué detalle se pierde al agregar?

**Si te atascas** · [[Atlas por capas#Muestra estadística|Muestra estadística]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-6-6 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 6.6.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un usuario reporta un error concreto. ¿Qué aporta vincular métricas, registros y trazas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Las métricas muestran alcance, los registros dan eventos y la traza conecta las etapas de una operación.

Practica en la terminal con `python3 estudio.py examen --tema swe-6-6 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de operaciones](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20operaciones) · Software Engineering Operations Tools · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Containers and Virtualization» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'datos', 'nombre': 'Muestra estadística', 'alias': ['estadística', 'datos', 'muestra'], 'base': ['conjunto', 'modelo'], 'ayuda': ['prob'], 'debajo': ['conjunto', 'evidencia'], 'problema': '¿A quién representan las mediciones?', 'mecanismo': 'Identifica población, regla de selección, unidad observada y valores ausentes antes de agregar.', 'prueba': '¿Más respuestas voluntarias eliminan el sesgo de selección?', 'contraste': 'Pueden reducir variación sin corregir quién participa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Muestra%20estad%C3%ADstica'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Monitoring and Telemetry». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
