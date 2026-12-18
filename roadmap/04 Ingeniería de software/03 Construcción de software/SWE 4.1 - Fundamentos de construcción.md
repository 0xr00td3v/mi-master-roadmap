---
id: swe-4-1
tipo: unidad
titulo: Fundamentos de construcción
orden: 1
procedencia: fuente
codigo: SWE 4.1
correspondencias:
- SWEBOK v4 4.1
relacionados: []
estado: sin-empezar
titulo_original: Software Construction Fundamentals
---

# Fundamentos de construcción

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Construcción de software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 4 (Software Construction), sección 4.1 "Software Construction Fundamentals" · **Título original:** Software Construction Fundamentals

## Temas

- Minimizing Complexity ^t01
- Anticipating and Embracing Change ^t02
- Constructing for Verification ^t03
- Reusing Assets ^t04
- Applying Standards in Construction ^t05

## Fuentes para investigar

- [[missing-semester|2020 Lectures · Missing Semester]] · acceso: abierto
- [[ousterhout-posd|A Philosophy of Software Design]] · acceso: restringido
- [[pro-git|Git]] · acceso: abierto
- [[swe-at-google|abseil / Software Engineering at Google]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 4.2 - Gestión de la construcción]]

**Entrada** · [[Fundamentos de programación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo hacer visible la intención de un programa para que otra persona pueda revisarlo y cambiarlo años después? [[knuth-1984|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Especifica un comportamiento observable antes de escribir una función. Identifica qué detalles internos podrías cambiar libremente.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-4-1 --niveles 1`.

**Para estudiar un tema concreto** · Explica qué propiedad hace comprensible una modificación pequeña. Compara dos versiones con el mismo comportamiento y razona sobre lectura, prueba y mantenimiento. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 4.1.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Por qué preferir una función que recibe explícitamente la fecha a leer siempre el reloj global?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Permite probar días límite de manera reproducible y hace visible la dependencia.

Practica en la terminal con `python3 estudio.py examen --tema swe-4-1 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Fundamentos de construcción](https://es.wikipedia.org/wiki/Special:Search?search=Fundamentos%20de%20construcci%C3%B3n) · Software Construction Fundamentals · [[Def · Contrato|Contrato]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Minimizing Complexity» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Contrato
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Una longitud acotada nunca supera n. Con n=0 no necesita leer ningún carácter.
>
> **Prueba** · Formula una postcondición comprobable y un caso de frontera.
>
> **Lectura de contraste** · SWEBOK v4, cap. 4. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Applying Standards in Construction». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [code review](https://arxiv.org/search/?query=code+review&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
