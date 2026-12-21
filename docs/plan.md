# Criterio de la biblioteca

El índice organiza conceptos y fuentes. Solo el estudiante redacta definiciones, explicaciones, respuestas y conclusiones en Obsidian. Cada nota admite texto libre y los encabezados que el estudiante decida usar, en su propio orden. Cualquier herramienta de búsqueda debe funcionar por separado de las hojas.

La web guarda únicamente la preferencia visual. Los datos de versiones anteriores permanecen en el navegador de origen. No se sincronizan con Obsidian. Antes de regenerar el índice, mueve cualquier edición manual de `explorar/` a `notas/`.

## Investigación documental

Usa Python 3.10 o posterior con SQLite FTS5. Para PDF instala Poppler con pdftotext. El índice incluye Markdown, TXT y texto extraíble de PDF. Cada ejecución sustituye el índice anterior si termina correctamente y obtiene texto. Guarda los documentos privados en `generado/corpus/`, fuera de Git. Las rutas locales pueden aparecer en resultados y borradores.

```sh
python3 herramientas/investigar.py indexar generado/corpus
python3 herramientas/investigar.py buscar "memoria TLB"
python3 herramientas/investigar.py buscar "memoria TLB" --hibrida
```

La búsqueda predeterminada usa BM25. La opción híbrida requiere scikit-learn y NumPy, combina BM25 y análisis semántico latente mediante fusión de posiciones. Calcula la descomposición en cada consulta y está pensada para colecciones pequeñas. Comprueba manualmente la página y el contexto original.

### Adaptador de Stanford STORM

En un entorno aislado configura [STORM](https://github.com/stanford-oval/storm) y Ollama según el [ejemplo de los autores](https://github.com/stanford-oval/storm/blob/main/examples/storm_examples/run_storm_wiki_ollama.py). Comprueba que el modelo esté disponible en localhost, puerto 11434. El adaptador sustituye el recuperador de búsqueda por el índice local. No garantiza aislamiento de red de todas las dependencias. Trabaja con material público y evita introducir notas privadas.

```sh
python3 herramientas/investigar.py indexar generado/corpus
python3 herramientas/investigar.py storm tcp --modelo llama3
```

Se solicita investigación y esquema, sin generar el artículo final. Revisa los archivos en `generado/borradores/`. Comprueba que cada afirmación pueda localizarse, separa pruebas de hipótesis y contrasta versiones. Las coincidencias por palabras pueden ser erróneas. El adaptador no escribe en el temario ni en las notas. La generación con modelo real queda por validar.

## Mejoras pendientes compatibles con las hojas vacías

- Revisar títulos repetidos y traducciones en contexto, conservando los identificadores de las notas.
- Contrastar la cobertura curricular y verificar los destinos de las referencias por tema.
- Mejorar la navegación por teclado, el contraste y el mapa de relaciones.
- Evaluar la búsqueda documental con fuentes primarias y registrar las limitaciones de cada conector.

## Expedientes de investigación

Ejecuta los comandos desde la raíz del repositorio. Con Python 3.10 o posterior basta para consultar el catálogo y las relaciones del Atlas. El índice de archivos es opcional.

```sh
python3 herramientas/investigar.py expediente proc-meminfo
python3 herramientas/investigar.py expediente sistemas-operativos-y-linux
python3 herramientas/investigar.py buscar "self attention" --exacta
```

Cada expediente crea una carpeta fechada en `generado/investigaciones/`, excluida de Git. Las hojas, el temario y los apuntes quedan intactos.

- `lecturas.txt` distingue referencias directas, contexto del tema superior, páginas con coincidencias, títulos coincidentes y entidades por desambiguar. Abre la página original para verificar una cita. La numeración del PDF puede diferir del folio impreso.
- `expediente.json` conserva consultas, procedencia, resultados agrupados, discrepancias, posibles términos y conceptos del subárbol sin referencia directa. Una referencia heredada o una mención automática no cubre ese vacío.
- `zotero.ris` se importa como archivo en Zotero. Se exporta el primer registro de cada grupo bibliográfico. Revisa el JSON antes de importar si hay diferencias de título, autoría o fecha. Las entidades de Wikidata y los documentos del disco quedan fuera del RIS.

La búsqueda local del expediente prueba las frases del título en inglés y español con la tokenización de SQLite FTS5. Una búsqueda por tokens puede ignorar puntuación significativa en nombres como C++. El índice debe regenerarse cuando cambien los documentos. Las rutas de archivos y las preguntas son privadas. Revisa el expediente antes de compartirlo.

### Consultas externas opcionales

```sh
python3 herramientas/investigar.py expediente autoatencion --red openalex crossref arxiv --limite 10
python3 herramientas/investigar.py expediente tcp --consulta "Transmission Control Protocol" --red semantic dblp wikidata
```

Cada proveedor seleccionado recibe la consulta explícita o, por defecto, el título inglés del tema y en su ausencia el español. El comando no envía notas ni fragmentos del corpus a los catálogos. El límite se aplica por proveedor, de 1 a 20. Configura las claves opcionales mediante `OPENALEX_API_KEY` y `S2_API_KEY`. Evita incluirlas en argumentos o archivos versionados. Ante un HTTP 429, espera antes de reintentar. Una respuesta HTML o un error de formato quedan registrados. Si fallan todos los proveedores solicitados, el comando conserva el expediente local y termina con error.

Se agrupa por DOI normalizado y, si falta, por URL. Las obras de igual título con identificadores distintos se mantienen separadas. El contraste se limita a metadatos. Las coincidencias de título y los términos repetidos pueden ser irrelevantes. Se proponen expresiones o palabras clave ausentes de los títulos del temario cuando aparecen en al menos dos títulos bibliográficos distintos con la consulta. El estudiante decide si procede investigar o incorporar cada término.

### Recuperación asistida con una pregunta propia

Usa un entorno separado con `knowledge-storm==1.1.1`, `dspy-ai==2.4.9`, un modelo instalado en Ollama y el índice local preparado. Comprueba el nombre con `ollama list`. Los ejemplos suponen que llama3 está disponible.

```sh
python3 herramientas/investigar.py storm tcp --modelo llama3 --pregunta "¿Dónde se especifica el control de flujo?"
python3 herramientas/investigar.py costorm tcp --modelo llama3 --pregunta "¿Qué documentos distinguen congestión y control de flujo?"
```

Con `--pregunta`, STORM usa QuestionToQuery y Co-STORM ejecuta solo retrieve_information. Ambos buscan en el índice local y guardan consultas y ubicaciones. Estos modos omiten la generación de respuestas y artículos. Co-STORM se limita a la recuperación de una pregunta por ejecución. El comando anterior `storm` sin pregunta mantiene la generación de esquemas en borradores. Las dependencias de terceros pueden efectuar conexiones durante su inicialización. Usa material público.
