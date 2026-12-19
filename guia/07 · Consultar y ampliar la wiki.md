# 07 · Consultar y ampliar la wiki

[[00 · Guía completa|Índice]] · [[06 · Cuaderno, hojas y Post-it|Anterior]] · [[08 · Libros, PDF y fuentes propias|Siguiente]] · [[Hoy]]

## Buscar sin perder el hilo

Prueba con [[puntero|puntero]]. En el ordenador pasa el cursor sobre el enlace y mantén Ctrl o Cmd si lo requiere el modo de edición. Si no aparece la vista previa, revisa el complemento principal Vista previa de página. Un clic abre la ficha. Usa Atrás para volver al párrafo.

- Si el término bloquea tu próxima acción, consulta [[Glosario]] y resuelve el ejemplo.
- Si solo despierta curiosidad, anótalo en un Post-it y continúa.
- Si requiere estudiar una disciplina entera, deja el enlace en trabajo/preguntas.

```bash
python3 -B estudio.py definir pointer
python3 -B estudio.py definir pagina
python3 -B estudio.py buscar memoria
```

Definir prioriza términos y alias exactos e ignora acentos y mayúsculas. Buscar consulta títulos de notas y datos del catálogo. Para el contenido completo de las notas usa la búsqueda global de Obsidian.

## Desmontar la palabra

`python3 estudio.py detectar "La derivada usa un límite"` sugiere enlaces a términos conocidos y búsquedas en Wikipedia. Elige solo las palabras que obstaculizan el razonamiento. Prueba `python3 estudio.py requisitos derivada --niveles 2` y dibuja la relación. Explica luego el caso con `python3 estudio.py explicar derivada`. [[Estudiar por capas]] explica cómo volver y cómo ampliar los recorridos con tus propios conceptos.

## Cuándo basta con un enlace externo

Con `python3 estudio.py wiki "coherencia de caché"` obtienes un enlace Markdown a Wikipedia. Pégalo sobre el primer término que necesites explicar. Usa `--leer` para solicitar un extracto si tienes red. Puedes guardar el enlace del artículo concreto cuando confirmes el significado. Reserva las notas locales para tus propios modelos, experimentos y errores. Abre [[cache|Caché]] como ejemplo y [[Entrada de enciclopedia]] para copiar la estructura.

## Tu primera ficha

Crea `conceptos/linea-de-cache.md` si el id está libre. El nombre del archivo es el id; el título puede llevar tildes.

```markdown
---
id: linea-de-cache
titulo: Línea de caché
aliases:
  - cache line
area: arquitectura-de-computadores
requiere:
  - cache
  - byte
lecturas:
  - https://pages.cs.wisc.edu/~remzi/OSTEP/ capítulo de cachés
prueba: Al recorrer un array dos veces, ¿en qué condiciones es más rápida la segunda pasada?
estado_redaccion: borrador
autor_esqueleto: propio
---
# Línea de caché

Bloque de datos que se transfiere como unidad entre niveles de memoria.
```

Desde otra nota enlázala con `[[linea-de-cache|línea de caché]]`. Enlaza la primera aparición útil, evitando código, rutas de archivo y fórmulas. Los enlaces antiguos del tipo `[[Def · Término]]` siguen funcionando en la web, pero en Obsidian usa el id.

Ejecuta `python3 -B estudio.py indices` y comprueba con `python3 -B estudio.py definir "cache line"`. Si la ficha nace de una propuesta de la IA, déjala en `borrador`: aparecerá en el programa como tarea de verificación hasta que la contrastes con su lectura y la marques `revisado`.

[[00 · Guía completa|Índice]] · [[06 · Cuaderno, hojas y Post-it|Anterior]] · [[08 · Libros, PDF y fuentes propias|Siguiente]] · [[Hoy]]

## Buscar sin perder el hilo

Prueba con [[puntero|puntero]]. En el ordenador pasa el cursor sobre el enlace y mantén Ctrl o Cmd si lo requiere el modo de edición. Si no aparece la vista previa, revisa el complemento principal Vista previa de página. Un clic abre la ficha. Usa Atrás para volver al párrafo.

- Si el término bloquea tu próxima acción, consulta [[Glosario]] y resuelve el ejemplo.
- Si solo despierta curiosidad, anótalo en un Post-it y continúa.
- Si requiere estudiar una disciplina entera, deja el enlace en trabajo/preguntas.

```bash
python3 -B estudio.py definir pointer
python3 -B estudio.py definir pagina
python3 -B estudio.py buscar memoria
```

Definir prioriza términos y alias exactos e ignora acentos y mayúsculas. Buscar consulta títulos de notas y datos del catálogo. Para el contenido completo de las notas usa la búsqueda global de Obsidian.

## Desmontar la palabra

`python3 estudio.py detectar "La derivada usa un límite"` sugiere enlaces a términos conocidos y búsquedas en Wikipedia. Elige solo las palabras que obstaculizan el razonamiento. Prueba `python3 estudio.py requisitos derivada --niveles 2` y dibuja la relación. Explica luego el caso con `python3 estudio.py explicar derivada`. [[Estudiar por capas]] explica cómo volver y cómo ampliar los recorridos con tus propios conceptos.

## Cuándo basta con un enlace externo

Con `python3 estudio.py wiki "coherencia de caché"` obtienes un enlace Markdown a Wikipedia. Pégalo sobre el primer término que necesites explicar. Usa `--leer` para solicitar un extracto si tienes red. Puedes guardar el enlace del artículo concreto cuando confirmes el significado. Reserva las notas locales para tus propios modelos, experimentos y errores. Abre [[cache|Caché]] como ejemplo y [[Entrada de enciclopedia]] para copiar la estructura.

## Tu primera ficha

El formato de la ficha y cómo enlazarla están al principio de este capítulo. Una ficha nueva empieza en `borrador` y se marca `revisado` solo después de contrastarla con su lectura.

[[00 · Guía completa|Índice]] · [[06 · Cuaderno, hojas y Post-it|Anterior]] · [[08 · Libros, PDF y fuentes propias|Siguiente]] · [[Hoy]]
