---
id: swe-12-4
tipo: unidad
titulo: Herramientas de calidad
orden: 12
procedencia: fuente
codigo: SWE 12.4
correspondencias:
- SWEBOK v4 12.4
relacionados: []
estado: sin-empezar
titulo_original: Software Quality Tools
---

# Herramientas de calidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 12 (Software Quality), sección 12.4 "Software Quality Tools" · **Título original:** Software Quality Tools

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Análisis estático y clasificación de diagnósticos ^t01
- Registro de defectos y seguimiento de acciones correctivas ^t02

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 12.3 - Aseguramiento de la calidad]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué relación existe entre un requisito universal y una colección finita de ejemplos que han pasado? [[hoare-1969|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Compara avisos de un analizador con defectos confirmados. Dibuja las cuatro combinaciones posibles.

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-12-4 --niveles 1`.

**Para estudiar un tema concreto** · Declara el resultado esperado y cómo lo conocerías de manera independiente. Prueba un caso ordinario y otro de frontera. ¿Qué error sobreviviría a ambos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 12.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Un analizador estático señala cien avisos. ¿Cómo evitar convertir ese número en una falsa medida de riesgo?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Clasifica por impacto, valida una muestra y documenta falsos positivos. Sigue tendencias con versión y reglas constantes.

Practica en la terminal con `python3 estudio.py examen --tema swe-12-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de calidad](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20calidad) · Software Quality Tools · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Análisis estático y clasificación de diagnósticos» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Registro de defectos y seguimiento de acciones correctivas». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
