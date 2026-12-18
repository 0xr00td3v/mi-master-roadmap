---
id: own-ele-05
tipo: unidad
titulo: Dispositivos semiconductores y circuitos analógicos
orden: 5
procedencia: sintesis
codigo: ELE-05
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Dispositivos semiconductores y circuitos analógicos

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Física e ingeniería electrónica para la computación]] · **Área:** [[Circuitos y electrónica]] · **Procedencia:** `sintesis`
> **Origen:** Unidad propia (sintesis) a partir de: CE2016 CE-CAE

## Temas

*Temas propuestos como síntesis (no proceden literalmente de un marco curricular).*

- Diodes ^t01
- Transistors as amplifiers and switches ^t02
- Operational amplifiers ^t03
- Analog-to-digital and digital-to-analog conversion ^t04

## Fuentes para investigar

- [[horowitz-hill|The art of electronics]] · acceso: restringido
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[ELE-04 - Análisis de circuitos]]

**Entrada** · [[Física para la computación]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo predecir una corriente antes de construir el circuito y decidir qué puede ignorar el modelo ideal? [[horowitz-hill|Lectura de contexto]]

**Idea de base** · ¿Cómo controlar una corriente con otra señal?

Separa el modelo de interruptor del de amplificador. Dibuja qué regiones de una misma curva utiliza cada uno.

**Si te atascas** · [[Atlas por capas#Transistor|Transistor]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-ele-05 --niveles 1`.

**Para estudiar un tema concreto** · Marca referencias de tensión y sentidos de corriente. Justifica el balance en un nodo. Cambia una carga en el esquema y predice qué lectura variará antes de simular. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "ELE-05.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una etapa ideal de ganancia 10 tiene salida limitada a ±5 V. ¿Puede reproducir una entrada de 0,8 V sin recorte?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Pediría 8 V y saturará. El límite de amplitud de entrada en el modelo es 0,5 V.

Practica en la terminal con `python3 estudio.py examen --tema own-ele-05 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Dispositivos semiconductores y circuitos analógicos](https://es.wikipedia.org/wiki/Special:Search?search=Dispositivos%20semiconductores%20y%20circuitos%20anal%C3%B3gicos) · [[Def · Ley de Ohm|Ley de Ohm]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Diodes» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Ley de Ohm
> {'id': 'transistor', 'nombre': 'Transistor', 'alias': ['MOSFET', 'semiconductor'], 'base': ['circuito'], 'ayuda': ['modelo'], 'debajo': ['carga'], 'problema': '¿Cómo controlar una corriente con otra señal?', 'mecanismo': 'En un MOSFET la tensión de puerta modifica mediante un campo eléctrico la conducción del canal.', 'prueba': '¿Por qué un interruptor ideal oculta consumo real?', 'contraste': 'Ignora fugas, capacitancias y transiciones finitas.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Transistor'}
>
> En simulación, 3 V sobre 1 kΩ producen 3 mA y disipan 9 mW.
>
> **Prueba** · Duplica la tensión en el simulador y comprueba cómo escala la potencia.
>
> **Lectura de contraste** · OpenStax University Physics 2 §§9.4–9.5. **Práctica relacionada** · [[07 · Lógica digital]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Analog-to-digital and digital-to-analog conversion». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [physics.ins-det](https://arxiv.org/list/physics.ins-det/recent) · [electronic noise measurement](https://arxiv.org/search/?query=electronic+noise+measurement&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
