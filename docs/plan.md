# Plan de la biblioteca

El criterio de avance es la evidencia reproducible. Una ficha se cuenta solo cuando tiene una pregunta, una tarea, un desarrollo, lecturas localizables y una prueba de dominio. El [recuento](conteos.md) distingue el árbol de la cobertura editorial.

| Historias | Entregado en esta etapa | Pendiente de cierre |
| --- | --- | --- |
| 001–013 · Integridad | Recuento reproducible, prueba de vigencia, validación de ciclos y mínimos, títulos corregidos sin cambiar ID | Auditoría semántica de repeticiones y traducciones, migraciones entre versiones, revisión de cada correspondencia curricular |
| 014–030 · Interfaz | Cuatro temas visuales, tipografía, lectura, impresión, búsqueda, comparación, favoritos, historial, apuntes, pestañas fijadas, reparto ajustable y copias JSON | Revisión WCAG manual completa |
| 031–050 · Contenido | Pilotos y fichas en los once grupos, oráculos en Python y C | Completar la cobertura de subtemas, incorporar implementaciones originales, historia, casos límite y referencias por afirmación cuando correspondan |
| 051–070 · Investigación | Referencias directas, resolución parcial conservadora, índice local por página, búsqueda híbrida, adaptador experimental de STORM | Ejecutar STORM con modelo real, Co-STORM, grafo de citas, revisión de contradicciones y conectores bibliográficos complementarios |
| 071–082 · Grafo | Bases y aplicaciones en ambos sentidos, validación, recorrido transitivo y mapa local | Distinguir relaciones opcionales, históricas y de implementación, optimizar rutas según competencias demostradas |
| 083–102 · Aprendizaje | Proyectos por área, laboratorios, cuaderno exportable, autoevaluación y repaso | Pruebas externas, diagnóstico adaptativo, defensa, replicaciones y revisión académica de itinerarios |

## Cómo estudiar

Abre un laboratorio en la portada. Antes de mostrar la explicación, escribe una predicción en el cuaderno. Recoge una medición y señala qué resultado te haría cambiar de opinión. Al final intenta explicar el caso límite a otra persona. El grado del cuaderno es una autoevaluación. Registrar un repaso programa el siguiente a 0, 1, 2, 4, 7, 14, 30 o 60 días según el grado de 0 a 7. No hay notificaciones externas.

Los apuntes del navegador se guardan en el almacenamiento local de ese origen. Al cambiar de puerto, navegador o archivo pueden dejar de estar disponibles. Exporta el JSON antes de borrar datos. Obsidian conserva por separado el trabajo permanente en `notas/`. La vista `explorar/` se regenera.

## Pruebas de los cinco pilotos

Primero intenta resolver [aritmética](../conocimiento/binario-y-hexadecimal.md), [punteros](../conocimiento/punteros-punteros-y-arreglos.md), [paginación](../conocimiento/paginacion-memoria-virtual.md), [TCP](../conocimiento/tcp.md) y [autoatención](../conocimiento/autoatencion.md). Contrasta con los oráculos después de justificar tu resultado.

```sh
python3 laboratorios/pilotos.py
cc -std=c17 -Wall -Wextra -Werror -pedantic laboratorios/punteros.c -o /tmp/atlas-punteros
/tmp/atlas-punteros
python3 -m unittest discover -s tests
```

## Investigación documental

Usa Python 3.10 o posterior con SQLite FTS5. Para PDF instala Poppler con pdftotext. El índice incluye Markdown, TXT y texto extraíble de PDF. Cada ejecución sustituye el índice anterior si termina correctamente y obtiene texto. Guarda los documentos privados en `generado/corpus/`, fuera de Git. Las rutas locales pueden aparecer en resultados y borradores.

```sh
python3 herramientas/investigar.py indexar conocimiento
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

Se solicita investigación y esquema, sin generar el artículo final. Revisa los archivos en `generado/borradores/`. Comprueba que cada afirmación pueda localizarse, separa pruebas de hipótesis y contrasta versiones. Las coincidencias por palabras pueden ser erróneas. El adaptador no publica ni sobrescribe fichas. La generación con modelo real queda por validar.

## Política editorial

1. Selecciona un identificador del árbol y comprueba los sentidos del término y sus prerrequisitos.
2. Documenta en `conocimiento/<id>.md` la pregunta inicial, el reto, las secciones de razonamiento y el cierre con el encabezado exacto «Evidencia de dominio».
3. Registra fuentes y secciones en [lecturas](../relaciones/lecturas.json). Para una referencia directa sin ficha usa [referencias](../relaciones/referencias.json).
4. Regenera las métricas con `python3 herramientas/recuento.py`. Verifica enlaces y fuentes. El test comprueba que el ID exista, no la veracidad de una afirmación.
5. Revisa en la web, en Obsidian y en el PR. Separa los cambios de etiquetas de los cambios de ID.

Se mantienen los cinco niveles originales del temario. La preparación se expresa mediante las bases y la frontera científica mediante preguntas abiertas. Una contribución original exige evaluación externa. Los niveles del cuaderno miden otro eje, la confianza declarada por el lector.

Cada laboratorio incluye una prueba numérica con otros datos y una pista tras un error. El resultado no cambia la autoevaluación. Para probar estas funciones ejecuta `node --test web/cuaderno.test.mjs`.
