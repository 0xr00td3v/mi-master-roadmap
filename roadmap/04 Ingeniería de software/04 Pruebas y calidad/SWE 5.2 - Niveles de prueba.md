---
id: swe-5-2
tipo: unidad
titulo: Niveles de prueba
orden: 2
procedencia: fuente
codigo: SWE 5.2
correspondencias:
- SWEBOK v4 5.2
relacionados: []
estado: sin-empezar
titulo_original: Test Levels
---

# Niveles de prueba

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Pruebas y calidad]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 5 (Software Testing Fundamentals), sección 5.2 "Test Levels" · **Título original:** Test Levels

## Temas

- The Target of the Test 2.1.1. Unit Testing 2.1.2. Integration Testing 2.1.3. System Testing 2.1.4. Acceptance Testing ^t01

## Fuentes para investigar

- [[hoare-1969|An axiomatic basis for computer programming]] · acceso: restringido
- [[software-foundations|Software Foundations]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 5.1 - Fundamentos de pruebas]] · [[SWE 5.3 - Técnicas de prueba]]

**Entrada** · [[Construcción de software]]

### Prueba sin apuntes

¿Dónde probarías que el archivo escrito por el exportador se vuelve a leer sin pérdidas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> En integración entre escritor y lector, además de las pruebas unitarias de cada componente.

Practica en la terminal con `python3 estudio.py examen --tema swe-5-2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Niveles de prueba](https://es.wikipedia.org/wiki/Special:Search?search=Niveles%20de%20prueba) · Test Levels · [[Def · Cobertura|Cobertura]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «The Target of the Test 2.1.1. Unit Testing 2.1.2. Integration Testing 2.1.3. System Testing 2.1.4. Acceptance Testing» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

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
2. **Aplicación** · construye un caso para «Cobertura». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [property based testing](https://arxiv.org/search/?query=property+based+testing&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
