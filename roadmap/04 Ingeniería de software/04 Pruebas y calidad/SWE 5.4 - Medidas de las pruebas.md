---
id: swe-5-4
tipo: unidad
titulo: Medidas de las pruebas
orden: 4
procedencia: fuente
codigo: SWE 5.4
correspondencias:
- SWEBOK v4 5.4
relacionados: []
estado: sin-empezar
titulo_original: Test-Related Measures
---

# Medidas de las pruebas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 5 (Software Testing Fundamentals), sección 5.4 "Test-Related Measures" · **Título original:** Test-Related Measures

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Cobertura de instrucciones y ramas ^t01
- Capacidad de una prueba para detectar cambios de comportamiento ^t02

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 5.3 - Técnicas de prueba]] · [[SWE 5.5 - Proceso de pruebas]]

**Entrada** · [[Construcción de software]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Qué relación existe entre un requisito universal y una colección finita de ejemplos que han pasado? [[hoare-1969|Lectura de contexto]]

**Idea de base** · ¿Cómo representar una parte sin depender del tamaño del corte?

Calcula cobertura de líneas y de ramas de una condición. ¿Qué comportamiento podría faltar incluso con cobertura total?

**Si te atascas** · [[Atlas por capas#Fracción|Fracción]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-5-4 --niveles 1`.

**Para estudiar un tema concreto** · Declara el resultado esperado y cómo lo conocerías de manera independiente. Prueba un caso ordinario y otro de frontera. ¿Qué error sobreviviría a ambos? Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 5.4.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una suite recorre 18 de 20 ramas. ¿Qué porcentaje cubre y qué falta saber?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 90 %. No indica si las verificaciones detectan respuestas incorrectas o si las dos ramas restantes son críticas.

Practica en la terminal con `python3 estudio.py examen --tema swe-5-4 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Medidas de las pruebas](https://es.wikipedia.org/wiki/Special:Search?search=Medidas%20de%20las%20pruebas) · Test-Related Measures · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Cobertura de instrucciones y ramas» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> {'id': 'fraccion', 'nombre': 'Fracción', 'alias': ['racional', 'fracciones', 'proporciones'], 'base': ['numero', 'division'], 'ayuda': ['entero'], 'debajo': ['division'], 'problema': '¿Cómo representar una parte sin depender del tamaño del corte?', 'mecanismo': 'El denominador positivo fija partes iguales de la unidad y el numerador cuántas tomas. Multiplicar ambos por el mismo entero positivo preserva la razón.', 'prueba': '¿Es un medio siempre mayor que un tercio en cantidad física?', 'contraste': 'Solo si comparas partes de la misma unidad o conoces sus tamaños.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Fracci%C3%B3n'}
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Capacidad de una prueba para detectar cambios de comportamiento». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
