---
id: swe-12-2
tipo: unidad
titulo: Gestión de la calidad
orden: 10
procedencia: fuente
codigo: SWE 12.2
correspondencias:
- SWEBOK v4 12.2
relacionados: []
estado: sin-empezar
titulo_original: Software Quality Management Process
---

# Gestión de la calidad

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 12 (Software Quality), sección 12.2 "Software Quality Management Process" · **Título original:** Software Quality Management Process

## Temas

- Software Quality Improvement ^t01
- Plan Quality Management ^t02
- Evaluate Quality Management 2.3.1. Software Quality Measurement ^t03
- Perform Corrective and Preventive Actions 2.4.1. Defect Characterization ^t04

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 12.1 - Fundamentos de calidad del software]] · [[SWE 12.3 - Aseguramiento de la calidad]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué relación existe entre un requisito universal y una colección finita de ejemplos que han pasado? [[hoare-1969|Lectura de contexto]]

**Idea de base** · ¿Qué se sacrifica al elegir?

Distingue prevenir un defecto de detectarlo y repararlo. Construye un ejemplo con costes en etapas distintas.

**Si te atascas** · [[Atlas por capas#Coste de oportunidad|Coste de oportunidad]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-12-2 --niveles 1`.

**Para estudiar un tema concreto** · Declara el resultado esperado y cómo lo conocerías de manera independiente. Prueba un caso ordinario y otro de frontera. ¿Qué error sobreviviría a ambos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 12.2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué debe incluir un objetivo de calidad para fallos de importación?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Una definición de fallo, denominador, periodo, umbral y responsable de seguimiento.

Practica en la terminal con `python3 estudio.py examen --tema swe-12-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Gestión de la calidad](https://es.wikipedia.org/wiki/Special:Search?search=Gesti%C3%B3n%20de%20la%20calidad) · Software Quality Management Process · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Software Quality Improvement» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> {'id': 'coste', 'nombre': 'Coste de oportunidad', 'alias': ['economía'], 'base': ['valor'], 'ayuda': ['medida'], 'debajo': ['valor'], 'problema': '¿Qué se sacrifica al elegir?', 'mecanismo': 'Identifica la mejor alternativa viable descartada y su beneficio perdido.', 'prueba': '¿Una herramienta gratuita tiene coste de oportunidad?', 'contraste': 'Aprenderla ocupa tiempo que podrías dedicar a otra alternativa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Coste%20de%20oportunidad'}
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Perform Corrective and Preventive Actions 2.4.1. Defect Characterization». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
