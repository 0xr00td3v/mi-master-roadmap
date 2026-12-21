# Criterio de la biblioteca

El índice organiza conceptos y fuentes. Solo el estudiante redacta definiciones, explicaciones, respuestas y conclusiones en Obsidian. Conserva las cinco secciones vacías al crear una nota. Cualquier herramienta de búsqueda debe funcionar por separado de las hojas.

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
