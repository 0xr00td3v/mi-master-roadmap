# Comprobación de fuentes

Revisión de las fuentes 1 a 550 del 20 de diciembre de 2026. Los identificadores corresponden al [catálogo numerado](../temario/_fuentes.md). Cada dirección se cuenta una vez. Se comprobó la disponibilidad en la fecha indicada. Los materiales históricos conservan la edición del curso.

| Vía de comprobación | Fuentes |
| --- | ---: |
| Documento o página recuperados directamente | 529 |
| Página abierta mediante el buscador | 12 |
| Coincidencia de título y URL en el índice de búsqueda | 9 |

Las 21 excepciones a la comprobación directa se detallan abajo. Las respuestas 403 y 503 y los estados 202 son los observados desde el cliente de consulta. El índice permite confirmar una referencia, pero el acceso directo puede depender del servidor.

| ID | Referencia | HTTP | Segunda comprobación |
| ---: | --- | --- | --- |
| 2 | [ACM e IEEE-CS · Computing Curricula 2020](https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2020.pdf) | 403 | Índice |
| 3 | [ACM e IEEE-CS · Computer Engineering 2016](https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf) | 403 | Índice |
| 16 | [UC3M · Máster Universitario en Ciberseguridad](https://www.uc3m.es/master/ciberseguridad) | 503 | Página abierta |
| 21 | [Columbia · MS in Data Science](https://datascience.columbia.edu/education/ms-data-science) | 403 | Página abierta |
| 26 | [Carnegie Mellon · Machine Learning PhD Curriculum](https://ml.cmu.edu/current-students/phd-curriculum) | 503 | Índice |
| 27 | [Carnegie Mellon · Software Engineering PhD Curriculum](https://se-phd.s3d.cmu.edu/Student%20Resources/curriculum.html) | 503 | Índice |
| 29 | [NYU · PhD in Data Science](https://cds.nyu.edu/phd-program-overview/) | 403 | Página abierta |
| 33 | [Stanford Online · Free Online Courses](https://online.stanford.edu/free-courses) | 202 | Página abierta |
| 39 | [Carnegie Mellon · CyLab Education](https://www.cylab.cmu.edu/education/) | 503 | Índice |
| 59 | [University of Canterbury · Computer Science Field Guide](https://www.csfieldguide.org.nz/en/) | 503 | Índice |
| 60 | [Universidad de Canterbury · CS Unplugged](https://www.csunplugged.org/es/) | 503 | Página abierta |
| 86 | [Caltech · The Feynman Lectures on Physics](https://www.feynmanlectures.caltech.edu/) | 403 | Página abierta |
| 99 | [OSDev Wiki](https://wiki.osdev.org/Expanded_Main_Page) | 403 | Página abierta |
| 100 | [All About Circuits · Lessons in Electric Circuits](https://www.allaboutcircuits.com/textbook/) | 403 | Página abierta |
| 101 | [Electronics Tutorials](https://www.electronics-tutorials.ws/) | 503 | Página abierta |
| 177 | [IBM Quantum Learning](https://quantum.cloud.ibm.com/learning/en) | 403 | Página abierta |
| 179 | [Carnegie Mellon · Quantum Computation and Quantum Information](https://www.cs.cmu.edu/~odonnell/quantum18/) | 503 | Índice |
| 190 | [dblp · Computer Science Bibliography](https://dblp.org/) | 202 | Página abierta |
| 292 | [ACM e IEEE-CS · Information Technology Curricula 2017](https://www.acm.org/binaries/content/assets/education/curricula-recommendations/it2017.pdf) | 403 | Índice |
| 293 | [ACM e IEEE-CS · Software Engineering 2014](https://www.acm.org/binaries/content/assets/education/se2014.pdf) | 403 | Índice |
| 294 | [INCOSE · About Systems Engineering](https://www.incose.org/about-systems-engineering/) | 403 | Página abierta |

Las referencias 551 a 556 se consultaron directamente el 21 de diciembre de 2026. Se incorporaron para los laboratorios de TCP, contraste, mínimo privilegio, paginación, punteros y aritmética binaria.

## Localizar un término en PDF

En «Investigar» abre «Coincidencias de texto en PDF». El número indica la página física desde 1, incluida la portada. En lectores que ignoran `#page=`, salta al número manualmente. La numeración impresa puede ser distinta. El texto de tus notas se mantiene aparte.

En esta revisión se consultaron los enlaces nuevos 557–622. Las fuentes 607 y 608 amplían la matriz universitaria. El documento 346 se excluyó del índice de páginas por un error de descompresión. El 227 produjo un aviso de tipografía durante la extracción. Los enlaces históricos pueden cambiar y la verificación anterior del catálogo se conserva con su fecha.

Para reproducir el índice se necesitan los PDF de la edición analizada, nombrados con su ID, por ejemplo `222.pdf`. La sección `documentos` de [paginas.json](../relaciones/paginas.json) registra la cantidad de páginas y el SHA-256 de cada archivo local. No se redistribuyen los PDF. Cada regeneración sustituye el índice completo, así que usa un directorio con todas las fuentes que deseas mantener.

```sh
python3 herramientas/paginas.py generado/pdf
python3 herramientas/recuento.py
python3 herramientas/auditar.py
python3 atlas.py validar
python3 -B -m unittest discover -s tests
```

El índice usa pdftotext de Poppler. Busca secuencias de dos a siete palabras inglesas, sin distinguir mayúsculas, con al menos diez caracteres en el título. Normaliza separadores y une palabras partidas con guion entre líneas. La coincidencia puede proceder de un índice o de una cita. Tampoco detecta sinónimos, texto en imágenes ni todas las variantes ortográficas. [Las referencias seleccionadas](../relaciones/referencias.json) se registran y cuentan por separado.

## Contraste documental y alcance

La ampliación 623–718 incluye manuales, cursos, libros y especificaciones. Los [metadatos bibliográficos](../relaciones/bibliografia.json) se vinculan por identificador. Las prepublicaciones incluyen los autores, el año y el DOI de la versión de arXiv según DataCite. El DOI de una edición posterior puede ser diferente. En los apuntes de Stanford se conservan los datos visibles en los originales, como la lección o el número de separata. La ausencia de un campo significa que no se transcribió o no se pudo confirmar.

El generador exige ahora que la frase aparezca en la misma página con dos modos de extracción de Poppler, `-layout` y `-raw`. Se descartan las discrepancias. Ambas extracciones comparten motor. Un resultado coincidente sigue necesitando una lectura crítica. Para contrastar las ediciones y repetir la comprobación ejecuta `python3 herramientas/contrastar.py generado/pdf`. La salida incluye el número de destinos y los que no se pudieron reproducir.

La [revisión de títulos](coincidencias.md) clasifica cada grupo según los conceptos y el contexto. Un concepto compartido aparece en rutas complementarias. Los usos relacionados comparten una idea con aplicaciones diferentes. Los sentidos distintos necesitan desambiguación. La clasificación se edita en [sentidos.json](../relaciones/sentidos.json). El validador detecta cambios en los ID de cada grupo.
