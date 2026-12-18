# 07 · Consultar y ampliar la wiki

[[00 · Guía completa|Índice]] · [[06 · Cuaderno, hojas y Post-it|Anterior]] · [[08 · Libros, PDF y fuentes propias|Siguiente]] · [[Hoy]]

## Buscar sin perder el hilo

Prueba con [[Def · Puntero|puntero]]. En el ordenador pasa el cursor sobre el enlace y mantén Ctrl o Cmd si lo requiere el modo de edición. Si no aparece la vista previa, revisa el complemento principal Vista previa de página. Un clic abre la ficha. Usa Atrás para volver al párrafo.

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

Con `python3 estudio.py wiki "coherencia de caché"` obtienes un enlace Markdown a Wikipedia. Pégalo sobre el primer término que necesites explicar. Usa `--leer` para solicitar un extracto si tienes red. Puedes guardar el enlace del artículo concreto cuando confirmes el significado. Reserva las notas locales para tus propios modelos, experimentos y errores. Abre [[Def · Caché]] como ejemplo y [[Entrada de enciclopedia]] para copiar la estructura.

## Tu primera ficha

Crea `aula/conceptos/Def · Línea de caché.md` si el nombre está libre. Conserva el prefijo, el título coincidente y la definición en una línea. Los alias son opcionales.

```markdown
---
aliases:
- cache line
---

# Línea de caché

Bloque de datos que se transfiere como unidad entre niveles de memoria.

**Ejemplo** · Recorre dos veces un array. ¿Bajo qué condiciones sería más rápida la segunda pasada?

**Conecta** · [[Def · Byte|byte]] y [[Def · Dirección virtual|dirección virtual]].

**Para ampliar** · [[csapp3]], capítulo 6.
```

En otra nota escribe dos corchetes de apertura, busca Def · Línea de caché y selecciona el nombre. Añade una barra vertical y la palabra que debe verse antes de cerrar los dos corchetes. Sigue el patrón del ejemplo con byte. Enlaza la primera aparición útil, evitando código, rutas de archivo y fórmulas.

Ejecuta `python3 -B estudio.py hoy` y comprueba con `python3 -B estudio.py definir "cache line"`. Si la palabra ya existe, amplía la ficha con una pregunta nueva y una referencia. El índice se actualiza automáticamente al ejecutar hoy. Los enlaces contextuales se escriben a mano.

[[00 · Guía completa|Índice]] · [[06 · Cuaderno, hojas y Post-it|Anterior]] · [[08 · Libros, PDF y fuentes propias|Siguiente]] · [[Hoy]]
