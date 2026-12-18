---
id: swe-18-8
tipo: unidad
titulo: Normas
orden: 5
procedencia: fuente
codigo: SWE 18.8
correspondencias:
- SWEBOK v4 18.8
relacionados: []
estado: sin-empezar
titulo_original: Standards
---

# Normas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Investigación, ingeniería y aprendizaje]] · **Área:** [[La ingeniería como disciplina]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 18 (Engineering Foundations), sección 18.8 "Standards" · **Título original:** Standards

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Diferencias entre norma, especificación y convención ^t01
- Matriz de conformidad entre requisitos y pruebas ^t02

## Fuentes para investigar

- [[dym-2005|Engineering Design Thinking, Teaching, and Learning]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 18.6 - Modelado, simulación y prototipado]]

**Entrada** · Explica los términos del enunciado con un ejemplo propio.

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo elegir entre soluciones funcionales cuando fiabilidad, coste y tiempo apuntan en direcciones distintas? [[dym-2005|Lectura de contexto]]

**Idea de base** · ¿Qué puede esperar alguien que usa un componente?

Lee una cláusula normativa y separa obligación, recomendación y ejemplo. Diseña una evidencia para cada obligación.

**Si te atascas** · [[Atlas por capas#Contrato|Contrato]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-18-8 --niveles 1`.

**Para estudiar un tema concreto** · Explicita objetivo, restricciones y margen de error. Compara dos diseños bajo la misma carga y muestra una condición en que cambie tu preferencia. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 18.8.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

¿Qué diferencia una afirmación de conformidad de una declaración vaga de buenas prácticas?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Identifica norma, versión, requisitos aplicables, evidencia de cada comprobación y excepciones justificadas.

Practica en la terminal con `python3 estudio.py examen --tema swe-18-8 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Normas](https://es.wikipedia.org/wiki/Special:Search?search=Normas) · Standards · [[Def · Restricción de diseño|Restricción de diseño]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Diferencias entre norma, especificación y convención» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Restricción de diseño
> {'id': 'contrato', 'nombre': 'Contrato', 'alias': ['requisito', 'especificación'], 'base': ['imp'], 'ayuda': ['modelo'], 'debajo': ['imp'], 'problema': '¿Qué puede esperar alguien que usa un componente?', 'mecanismo': 'Fija precondiciones y obligaciones observables. Las pruebas deben distinguir incumplimientos reales de usos fuera de dominio.', 'prueba': '¿Qué falta en «procesar rápido»?', 'contraste': 'Carga, entorno, métrica, umbral y forma de comprobarlos.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Contrato'}
>
> Un búfer de 512 bytes no cabe en un presupuesto libre de 384 aunque mejore la velocidad.
>
> **Prueba** · Diseña dos alternativas y justifica cuál conserva margen de memoria.
>
> **Lectura de contraste** · SWEBOK v4, cap. 18. **Práctica relacionada** · [[04 · Punteros y reserva]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Matriz de conformidad entre requisitos y pruebas». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [eess.SY](https://arxiv.org/list/eess.SY/recent) · [systems engineering](https://arxiv.org/search/?query=systems+engineering&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
