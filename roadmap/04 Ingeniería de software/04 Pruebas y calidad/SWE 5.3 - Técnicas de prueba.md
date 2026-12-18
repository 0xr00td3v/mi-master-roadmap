---
id: swe-5-3
tipo: unidad
titulo: Técnicas de prueba
orden: 3
procedencia: fuente
codigo: SWE 5.3
correspondencias:
- SWEBOK v4 5.3
relacionados: []
estado: sin-empezar
titulo_original: Test Techniques
---

# Técnicas de prueba

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 5 (Software Testing Fundamentals), sección 5.3 "Test Techniques" · **Título original:** Test Techniques

## Temas

- Experience-Based Techniques 3.3.1. Error Guessing 3.3.2. Exploratory Testing 3.3.3. Further Experience-Based Techniques ^t01
- Fault-Based and Mutation Techniques ^t02
- Usage-Based Techniques 3.5.1. Operational Profile 3.5.2. User Observation Heuristics ^t03
- Techniques Based on the Nature of the Application ^t04
- Selecting and Combining Techniques 3.7.1. Combining Functional and Structural 3.7.2. Deterministic vs. Random ^t05
- Techniques Based on Derived Knowledge ^t06

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 5.2 - Niveles de prueba]] · [[SWE 5.4 - Medidas de las pruebas]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

El rango permitido es de 1 a 60. ¿Qué extremos probarías junto a un valor interior?

> [!tip]- Contrasta tu respuesta después de intentarlo
> 0, 1, 60 y 61 cubren ambos límites y sus vecinos exteriores. Un valor como 30 representa el interior.

Practica en la terminal con `python3 estudio.py examen --tema swe-5-3 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Técnicas de prueba](https://es.wikipedia.org/wiki/Special:Search?search=T%C3%A9cnicas%20de%20prueba) · Test Techniques · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Experience-Based Techniques 3.3.1. Error Guessing 3.3.2. Exploratory Testing 3.3.3. Further Experience-Based Techniques» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cobertura
> Ejecutar código aporta evidencia de alcance, sin garantizar que se comprobaron los resultados.
>
> Una prueba que llama a suma(2,3) sin verificar 5 puede recorrer toda la función y pasar con un resultado erróneo.
>
> **Prueba** · Cambia el operador en una copia y comprueba si tu prueba lo detecta.
>
> **Lectura de contraste** · SWEBOK v4, caps. 5 y 12. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Techniques Based on Derived Knowledge». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
