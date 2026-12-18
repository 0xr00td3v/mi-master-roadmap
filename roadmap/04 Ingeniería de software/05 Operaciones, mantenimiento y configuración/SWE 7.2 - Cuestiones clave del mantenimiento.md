---
id: swe-7-2
tipo: unidad
titulo: Cuestiones clave del mantenimiento
orden: 8
procedencia: fuente
codigo: SWE 7.2
correspondencias:
- SWEBOK v4 7.2
relacionados: []
estado: sin-empezar
titulo_original: Key Issues in Software Maintenance
---

# Cuestiones clave del mantenimiento

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Operaciones, mantenimiento y configuración]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 7 (Software Maintenance), sección 7.2 "Key Issues in Software Maintenance" · **Título original:** Key Issues in Software Maintenance

## Temas

- Technical Issues 2.1.1. Limited Understanding 2.1.2. Testing 2.1.3. Impact Analysis 2.1.4. Maintainability ^t01
- Software Maintenance Costs 2.3.1. Technical Debt Cost Estimation 2.3.2. Maintenance Cost Estimation ^t02
- Software Maintenance Measurement ^t03

## Fuentes para investigar

- [[pro-git|Git]] · acceso: abierto
- [[sre-book|Google SRE book- Comprehensive guide to site reliability]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 7.1 - Fundamentos de mantenimiento]] · [[SWE 7.3 - Procesos de mantenimiento]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo detectar que una versión perjudica a sus usuarios cuando todos los procesos siguen activos? [[sre-book|Lectura de contexto]]

**Idea de base** · ¿Cómo describir asociaciones sin imponer una dirección de búsqueda?

Traza un formato antiguo hasta dos consumidores. ¿Qué contrato implícito limita una modificación aparentemente local?

**Si te atascas** · [[Atlas por capas#Relación|Relación]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-7-2 --niveles 1`.

**Para estudiar un tema concreto** · Dibuja una línea temporal de cambio, señal y recuperación. Especifica qué dato distingue una coincidencia de un efecto del cambio. Define un criterio de reversión. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 7.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué puede ser costoso cambiar una constante que aparece en muchos módulos?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Puede representar contratos distintos y datos históricos. Identifica el significado de cada uso antes de centralizarla.

Practica en la terminal con `python3 estudio.py examen --tema swe-7-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Cuestiones clave del mantenimiento](https://es.wikipedia.org/wiki/Special:Search?search=Cuestiones%20clave%20del%20mantenimiento) · Key Issues in Software Maintenance · [[Def · Reproducibilidad|Reproducibilidad]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Technical Issues 2.1.1. Limited Understanding 2.1.2. Testing 2.1.3. Impact Analysis 2.1.4. Maintainability» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Reproducibilidad
> {'id': 'relacion', 'nombre': 'Relación', 'alias': ['relaciones', 'relación binaria'], 'base': ['conjunto'], 'ayuda': ['logica'], 'debajo': ['conjunto'], 'problema': '¿Cómo describir asociaciones sin imponer una dirección de búsqueda?', 'mecanismo': 'Selecciona pares de un producto cartesiano. Un elemento puede relacionarse con varios.', 'prueba': '¿Puede Ana tener dos libros?', 'contraste': 'Sí, dos pares con primera componente común son válidos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Relaci%C3%B3n'}
>
> Dos builds del mismo commit con opciones de compilación distintas pueden diferir en tamaño.
>
> **Prueba** · Compara -O0 y -O2 registrando versión, tamaño y resultados.
>
> **Lectura de contraste** · SWEBOK v4, caps. 6–8. **Práctica relacionada** · [[05 · Objetos y ELF]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Software Maintenance Measurement». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [software maintenance](https://arxiv.org/search/?query=software+maintenance&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
