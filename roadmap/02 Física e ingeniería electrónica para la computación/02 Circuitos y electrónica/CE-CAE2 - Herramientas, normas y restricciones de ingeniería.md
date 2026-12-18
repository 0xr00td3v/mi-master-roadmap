---
id: ce-cae2
tipo: unidad
titulo: Herramientas, normas y restricciones de ingeniería
orden: 2
procedencia: fuente
codigo: CE-CAE2
correspondencias:
- CE2016 CE-CAE2
relacionados: []
estado: sin-empezar
titulo_original: Relevant tools, standards, and/or engineering constraints
---

# Herramientas

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Circuitos y electrónica]] · **Procedencia:** `fuente`
> **Origen:** CE2016, área CE-CAE (Circuits and Electronics), unidad CE-CAE2 "Relevant tools, standards, and/or engineering constraints" · **Título original:** Relevant tools, standards, and/or engineering constraints

## Objetivos de comprensión

*Literales de la fuente (en inglés). Son metas, no respuestas: compruébalas sin ayuda.*

1. Describe at least two common types of circuit simulators and contrast the advantages and applications of each. ^o01
2. Interpret issues associated with interfacing digital computer systems with an analog world, including the use of standard data conversion circuits. ^o02
3. Summarize the role of standards in compatibility, interconnection, and safety of systems. ^o03
4. Articulate the purpose of buses and other interconnection and communication networks. ^o04
5. Illustrate the role of constraints, parameters, and tradeoffs in electronic circuit design. ^o05

## Temas

*Ampliación didáctica propia. La fuente curricular no enumera subtemas para esta unidad.*

- Lectura de una hoja de datos y valores máximos absolutos ^t01
- Presupuesto térmico y tolerancias en simulación ^t02

## Fuentes para investigar

- [[horowitz-hill|The art of electronics]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[CE-CAE1 - Historia y panorama de circuitos y electrónica]] · [[CE-CAE3 - Magnitudes eléctricas y elementos básicos]]

**Entrada** · [[Física para la computación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir una corriente antes de construir el circuito y decidir qué puede ignorar el modelo ideal? [[horowitz-hill|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Modela un voltímetro como una resistencia en paralelo. ¿Qué condición debe cumplir para alterar poco la lectura?

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad ce-cae2 --niveles 1`.

**Para estudiar un tema concreto** · Marca referencias de tensión y sentidos de corriente. Justifica el balance en un nodo. Cambia una carga en el esquema y predice qué lectura variará antes de simular. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "CE-CAE2.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una resistencia de 100 Ω con tolerancia del 5 % mide 104 Ω. ¿Está dentro del intervalo nominal?

> [!tip]- Contrasta tu respuesta después de intentarlo
> El intervalo es 95 a 105 Ω. La lectura es compatible si la incertidumbre instrumental no cambia la conclusión.

Practica en la terminal con `python3 estudio.py examen --tema ce-cae2 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas, normas y restricciones de ingeniería](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%2C%20normas%20y%20restricciones%20de%20ingenier%C3%ADa) · Relevant tools, standards, and/or engineering constraints · [[Def · Ley de Ohm|Ley de Ohm]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Lectura de una hoja de datos y valores máximos absolutos» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Ohm
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> En simulación, 3 V sobre 1 kΩ producen 3 mA y disipan 9 mW.
>
> **Prueba** · Duplica la tensión en el simulador y comprueba cómo escala la potencia.
>
> **Lectura de contraste** · OpenStax University Physics 2 §§9.4–9.5. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Presupuesto térmico y tolerancias en simulación». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.ins-det](https://arxiv.org/list/physics.ins-det/recent) · [electronic noise measurement](https://arxiv.org/search/?query=electronic+noise+measurement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
