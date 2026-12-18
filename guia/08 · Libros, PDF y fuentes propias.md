# 08 · Libros, PDF y fuentes propias

[[00 · Guía completa|Índice]] · [[07 · Consultar y ampliar la wiki|Anterior]] · [[09 · Aprender con IA sin delegar|Siguiente]] · [[Hoy]]

## Encontrar una lectura que sirva hoy

Empieza por una pregunta concreta. Para entender las páginas de memoria busca paginación en [[Catálogo]], abre [[ostep]] y localiza el capítulo 18. Antes de leer, predice cómo se traduce una dirección. Al terminar, resuelve [[09 · Páginas y traducción]].

Para un curso universitario identifica la edición, los prerrequisitos, una clase y su hoja de ejercicios. Para un repositorio busca la documentación de construcción, la licencia, la versión y una prueba pequeña. En [[Selección]] hay candidatos de MIT, Berkeley, otras universidades y GitHub. Verifica que el recurso y la sección sean los correctos antes de confiar en ellos.

## Artículos de arXiv

En [[Observatorio arXiv]] encontrarás las familias de investigación y una búsqueda por cada área del atlas. Prueba `python3 estudio.py arxiv temas`. Usa [[Articulos.pdf]] para descomponer una ecuación y [[Del PDF a la ecuación]] como ejercicio guiado.

## Registrar con Python

Estas órdenes añaden entradas reales a [[Mis fuentes]]. Ejecuta únicamente las que te interesen. El orden es título, URL completa y tema.

```bash
python3 -B estudio.py fuente "MIT OpenCourseWare" "https://ocw.mit.edu/" "Universidades"
python3 -B estudio.py fuente "Linux Insides" "https://github.com/0xAX/linux-insides" "Linux"
python3 -B estudio.py fuente "GNU C Manual" "https://www.gnu.org/software/c-intro-and-ref/manual/" "Programación en C"
```

Si la URL ya existe, amplía la ficha correspondiente. La comprobación ignora la barra final, pero dos URL distintas pueden llevar al mismo documento.

## Registrar a mano

Edita [[Mis fuentes]] o crea un archivo Markdown de nombre único en aula/fuentes. Cada enlace indexable debe ocupar una línea completa. Escribe los comentarios como párrafos independientes.

```markdown
## Arquitectura de computadores
- [Nombre del recurso](https://example.org/)

Autor, institución, edición, fecha y licencia.
Pregunta que quiero resolver.
Capítulo, página o minuto exacto.
Afirmación principal y evidencia.
Prueba que hice, resultado y limitaciones.
Conceptos relacionados y siguiente pregunta.
```

Sustituye la dirección de ejemplo. Regenera con `python3 -B estudio.py hoy`. Anota tus lecturas extensas en trabajo/lecturas con [[Nota de lectura]].

## PDF y Zotero

1. Busca primero la página del autor, editorial o universidad. Comprueba edición, autoría, permisos y fecha.
2. Añade la referencia a Zotero mediante DOI, ISBN o el conector del navegador. Revisa los datos importados y adjunta una copia autorizada si está disponible.
3. Si prefieres carpetas locales, separa Matemáticas, Física, Computación, Ingeniería, IA, Artículos y Cursos. Usa nombres como Autor-Año-Título.pdf.
4. En la nota conserva el DOI o enlace estable, la página del PDF y la sección impresa. Evita depender de una ruta absoluta de tu equipo.
5. Antes de publicar, revisa licencias y permisos. Un enlace de acceso libre no implica permiso para redistribuir el contenido.

Consulta [[Biblioteca híbrida]] para importar una colección CSL JSON y buscar por página con Poppler. La descarga y organización de los adjuntos permanecen en Zotero. El catálogo puede contener referencias repetidas y enlaces aún sin comprobar.

[[00 · Guía completa|Índice]] · [[07 · Consultar y ampliar la wiki|Anterior]] · [[09 · Aprender con IA sin delegar|Siguiente]] · [[Hoy]]
