---
id: swe-13-5
tipo: unidad
titulo: Herramientas de seguridad del software
orden: 5
procedencia: fuente
codigo: SWE 13.5
correspondencias:
- SWEBOK v4 13.5
relacionados: []
estado: sin-empezar
titulo_original: Software Security Tools
---

# Herramientas de seguridad del software

%% gen:inicio %%
> [!info] Ficha
> **Rama:** [[Ingeniería de software]] · **Área:** [[Seguridad del software]] · **Procedencia:** `fuente`
> **Origen:** SWEBOK v4.0, capítulo 13 (Software Security), sección 13.5 "Software Security Tools" · **Título original:** Software Security Tools

## Temas

- Security Vulnerability Checking Tools ^t01
- Penetration Testing Tools ^t02

## Fuentes para investigar

- [[anderson-se3|Security Engineering - A Guide to Building Dependable Distributed Systems]] · acceso: abierto
%% gen:fin %%

%% taller:inicio %%
## Taller de la unidad

[[Seminarios por área]] · [[SWE 13.4 - Ingeniería de seguridad para sistemas de software]] · [[SWE 13.6 - Seguridad específica de dominio]]

**Entrada** · [[Construcción de software]] · [[Seguridad]]

### Antes de usar la herramienta o la fórmula

**Pregunta del área** · ¿En qué partes de la cadena de construcción se deposita confianza además del código fuente que leemos? [[thompson-1984|Lectura de contexto]]

**Idea de base** · ¿Cómo convertir una comparación en un dato reproducible?

Clasifica avisos de una herramienta defensiva según revisión independiente. Distingue precisión de cobertura.

**Si te atascas** · [[Atlas por capas#Medición|Medición]] · [[Estudiar por capas|Guardar el punto de retorno]]. Intenta reconstruir el paso y vuelve a esta unidad. En terminal usa `python3 estudio.py profundidad swe-13-5 --niveles 1`.

**Para estudiar un tema concreto** · Traza el recorrido de una entrada ficticia y anota las garantías de cada componente. Define qué debe rechazarse y cómo verificar el rechazo con un caso de prueba inocuo. Por ejemplo, abre el primer tema con `python3 estudio.py explicar "SWE 13.5.t01"`. Cambia el sufijo por la referencia del tema sin el signo ^.

### Prueba sin apuntes

Una herramienta indica que una dependencia necesita revisión. ¿Qué verificar antes de cerrar el aviso?

> [!tip]- Contrasta tu respuesta después de intentarlo
> Versión instalada, alcance de uso, recomendación oficial y pruebas después de actualizar. Documenta la decisión.

Practica en la terminal con `python3 estudio.py examen --tema swe-13-5 --cantidad 1`. [[Práctica por unidad|Ver cómo se puntúa]].

**Vocabulario** · [Herramientas de seguridad del software](https://es.wikipedia.org/wiki/Special:Search?search=Herramientas%20de%20seguridad%20del%20software) · Software Security Tools · [[Def · Validación de entradas|Validación de entradas]]. Abre la búsqueda solo si necesitas precisar el término.

**Meta** · explica con un ejemplo «Security Vulnerability Checking Tools» y distingue qué se puede comprobar en esta unidad de lo que pertenece al caso general del área.

> [!example]- Caso transversal del área · Validación de entradas
> {'id': 'medida', 'nombre': 'Medición', 'alias': ['magnitud', 'unidades'], 'base': ['numero', 'objeto'], 'ayuda': ['modelo'], 'debajo': ['numero', 'evidencia'], 'problema': '¿Cómo convertir una comparación en un dato reproducible?', 'mecanismo': 'Define magnitud, unidad, instrumento, procedimiento e incertidumbre.', 'prueba': '¿Un termómetro con más decimales garantiza mayor exactitud?', 'contraste': 'Puede mostrar una lectura fina manteniendo un sesgo sistemático.', 'wiki': 'https://es.wikipedia.org/wiki/Special:Search?search=Medici%C3%B3n'}
>
> Una duración de sesión de 1500 minutos contradice un límite diario de 1440.
>
> **Prueba** · Especifica pruebas locales para 0, 1, 1440 y 1441 minutos.
>
> **Lectura de contraste** · SWEBOK v4, cap. 13. **Práctica relacionada** · [[02 · C y contratos]].

### Del estudio a la evidencia

1. **Base** · elige una fuente de esta ficha. Define el primer tema en español, conserva el término original y dibuja el mecanismo o argumento. Cita página y edición.
2. **Aplicación** · construye un caso para «Penetration Testing Tools». Declara los supuestos y cambia uno solo. Predice qué se conserva y compruébalo con un cálculo, una traza o una fuente independiente.
3. **Profundización** · compara el resultado con el caso del área. Identifica una diferencia que impida trasladar su conclusión automáticamente. Busca un antecedente fechado y explica qué limitación intentaba resolver.

**Entrega** · [[Bitácora de laboratorio]] con pregunta, modelo, resultado y límite. Para superar la prueba, repite la explicación sin notas, resuelve una variante y deja un procedimiento que otra persona pueda seguir. [[Evaluación y calendario]]

**Investiga después de practicar** · [[Observatorio arXiv]] · [cs.SE](https://arxiv.org/list/cs.SE/recent) · [secure software development](https://arxiv.org/search/?query=secure+software+development&searchtype=all)
%% taller:fin %%

## Mis preguntas

- 

## Mi trabajo

*Enlaza aquí tus notas, diagramas, experimentos y evidencias de aprendizaje (carpeta `trabajo/`).*

- 
