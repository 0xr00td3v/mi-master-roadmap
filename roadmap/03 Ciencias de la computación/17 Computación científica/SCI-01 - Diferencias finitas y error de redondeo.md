---
id: own-sci-01
tipo: unidad
titulo: Diferencias finitas y error de redondeo
orden: 1
procedencia: decision
codigo: SCI-01
correspondencias: []
relacionados: []
estado: sin-empezar
---

# Diferencias finitas y error de redondeo

%% gen:inicio %%
> [!info] Ficha
> **Rama** · [[Ciencias de la computación]] · **Área** · [[Computación científica]]
> **Origen:** Diseño introductorio propio. La lectura sugerida queda pendiente de contraste.

## Temas

- Derivada numérica ^t01
- Error de truncamiento ^t02
- Precisión finita ^t03

## Pregunta de partida

Las tablas de valores y las simulaciones permiten aproximar derivadas cuando solo se dispone de evaluaciones de una función. Reducir el paso combate un error y puede agravar otro.

## Modelo y límites

Para f(x)=x², desarrolla (f(x+h)−f(x))/h. Queda 2x+h, con error h frente a la derivada exacta. En el ordenador, restar cantidades cercanas puede destruir cifras útiles. Si x+h se redondea a x, el numerador calculado será cero.

## Laboratorio en papel y proyecto

Programa ambas fórmulas para exp(x) en x=1 con h de 10⁻¹ a 10⁻¹⁸. Guarda h, estimación y diferencia absoluta frente a exp(1). Dibuja ambas curvas con escala logarítmica y explica por qué los mínimos dependen del método.

Registra tu predicción, una tabla o dibujo y una limitación en [[Bitácora de laboratorio]]. Intercambia el registro con otra persona o reconstruye el resultado mañana sin mirar. Para profundizar, automatiza la tabla y escribe una prueba que detecte un error de tu primer intento.

## Lectura sugerida

[Driscoll y Braun, Fundamentals of Numerical Computation, finite differences](https://fncbook.com/finitediffs/). Identifica un supuesto del modelo anterior y busca cómo lo formula la fuente. Registra sección y edición.
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[Computación científica]]

**Entrada** · [[Análisis numérico]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿Cómo extraer predicciones útiles de una ecuación para la que solo podemos calcular aproximaciones? [[higham-accuracy|Lectura de contexto]]

**Idea de base** · ¿Qué precisión de una respuesta está justificada?

Separa en una diferencia finita el error de aproximación del de representar números. ¿Por qué reducir el paso puede empeorar el total?

**Si te atascas** · [[Atlas por capas#Error numérico|Error numérico]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad own-sci-01 --niveles 1`.

**Para estudiar un tema concreto** · Deriva una predicción con un modelo de solución conocida. Cambia resolución y precisión por separado. Distingue convergencia numérica de validez del modelo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SCI-01.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

En x=3 y h=0,25, ¿cuánto dan las diferencias hacia delante y centrada para x² en aritmética exacta?

> [!tip]- Contrasta tu respuesta después de intentarlo
> La primera da 6,25. La centrada divide f(3+h)−f(3−h) entre 2h y da 6. Se cancelan los términos pares.

Practica en la terminal con `python3 estudio.py examen --tema own-sci-01 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Diferencias finitas y error de redondeo](https://es.wikipedia.org/wiki/Special:Search?search=Diferencias%20finitas%20y%20error%20de%20redondeo) · [[Def · Cancelación|Cancelación]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Derivada numérica» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Cancelación
> {'id': 'error', 'nombre': 'Error numérico', 'alias': ['redondeo', 'aproximación', 'error absoluto'], 'base': ['distancia', 'real'], 'ayuda': ['limite'], 'debajo': ['distancia'], 'problema': '¿Qué precisión de una respuesta está justificada?', 'mecanismo': 'Compara el valor calculado con una referencia. El error absoluto es la distancia entre ambos. Dividir por el valor absoluto de la referencia no nula da el error relativo.', 'prueba': '¿Qué sucede con la medida relativa cuando la referencia es cero?', 'contraste': 'El cociente queda indefinido. Informa del error absoluto o justifica una escala alternativa.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Error%20num%C3%A9rico'}
>
> En doble precisión habitual, 1,0 + 10⁻²⁰ se redondea a 1,0.
>
> **Prueba** · ¿Cuándo deja de disminuir el error si reduces h diez veces por ensayo?
>
> **Lectura de contraste** · Driscoll y Braun, Fundamentals of Numerical Computation, finite differences. **Práctica relacionada** · [[14 · Física y simulación]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Precisión finita». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.CE](https://arxiv.org/list/cs.CE/recent) · [scientific computing](https://arxiv.org/search/?query=scientific+computing&searchtype=all)
%% taller:fin %%

## Mi recorrido por esta unidad
