---
id: own-ele-04
tipo: unidad
titulo: Análisis de circuitos
orden: 4
procedencia: sintesis
codigo: ELE-04
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Análisis de circuitos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Circuitos y electrónica]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-CAE, MIT 6.002 (OCW)

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Kirchhoff's laws ^t01
- Thevenin and Norton equivalents ^t02
- RC and RL transients ^t03
- AC analysis and impedance ^t04

## Fuentes para investigar

- [[horowitz-hill|The art of electronics]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CE-CAE3 - Magnitudes eléctricas y elementos básicos]] · [[ELE-05 - Dispositivos semiconductores y circuitos analógicos]]

**Entrada** · [[Física para la computación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir una corriente antes de construir el circuito y decidir qué puede ignorar el modelo ideal? [[horowitz-hill|Lectura de contexto]]

**Idea de base** · ¿Qué limita la corriente en una trayectoria cerrada?

Dibuja un nodo con dos salidas. Deduce la suma de corrientes suponiendo que no se acumula carga y explica cuándo revisar ese supuesto.

**Si te atascas** · [[Atlas por capas#Circuito eléctrico|Circuito eléctrico]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-ele-04 --niveles 1`.

**Para estudiar un tema concreto** · Marca referencias de tensión y sentidos de corriente. Justifica el balance en un nodo. Cambia una carga en el esquema y predice qué lectura variará antes de simular. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "ELE-04.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Dos resistencias iguales en serie dividen 10 V. ¿Qué pasa si pones otra igual en paralelo con la inferior?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La rama inferior pasa a R/2. Sin otra carga la salida cae de 5 V a 10/3 V.

Practica en la terminal con `python3 estudio.py examen --tema own-ele-04 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Análisis de circuitos](https://es.wikipedia.org/wiki/Special:Search?search=An%C3%A1lisis%20de%20circuitos) · [[Def · Ley de Ohm|Ley de Ohm]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Kirchhoff's laws» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Ohm
> {'id': 'circuito', 'nombre': 'Circuito eléctrico', 'alias': ['ley de Ohm', 'voltaje'], 'base': ['carga', 'energia'], 'ayuda': ['algebra'], 'debajo': ['carga', 'energia'], 'problema': '¿Qué limita la corriente en una trayectoria cerrada?', 'mecanismo': 'En una resistencia ideal la caída de tensión es proporcional a la corriente. El voltio expresa energía por unidad de carga.', 'prueba': '¿Qué intensidad predice una resistencia de 2 Ω con 4 V?', 'contraste': '2 A en el modelo óhmico. No supone que todos los dispositivos sean lineales.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Circuito%20el%C3%A9ctrico'}
>
> En simulación, 3 V sobre 1 kΩ producen 3 mA y disipan 9 mW.
>
> **Prueba** · Duplica la tensión en el simulador y comprueba cómo escala la potencia.
>
> **Lectura de contraste** · OpenStax University Physics 2 §§9.4–9.5. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «AC analysis and impedance». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.ins-det](https://arxiv.org/list/physics.ins-det/recent) · [electronic noise measurement](https://arxiv.org/search/?query=electronic+noise+measurement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
