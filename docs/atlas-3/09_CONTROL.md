# Control de calidad de la edición 3

Registro de consultas de la edición 2, conservado sin repetir la revisión de enlaces. Fecha UTC · 2026-12-19

## Inventario reproducible

- 311 referencias con direcciones de entrada distintas. Hay 91 libros o lecturas, 85 referencias, 47 cursos, 41 prácticas, 19 marcos o programas, 18 artículos o registros de contraste y 10 índices de investigación. Una obra puede estar representada por varias secciones con URL distinta. La cifra no equivale a 311 libros independientes.
- 143 atajos adicionales a apartados y ejercicios. 30 fichas marcadas ES, algunas con traducción parcial. Las fichas con contenidos o licencias restrictivas se utilizan como enlaces bibliográficos.
- 89 módulos, 27 itinerarios, 22 especializaciones. Hay 21 módulos básicos, 41 de pregrado incluidos seis talleres, 24 de maestría incluidos método y tesis, y tres de investigación doctoral. Los 1.172 títulos incluyen los 503 identificadores anteriores y las 93 rutas de la lista inicial.
- Las nueve áreas reúnen 60 ramas. Cada rama propone una pregunta, una progresión, un reto y fuentes de orientación. Una rama puede requerir lecciones nuevas. Los módulos vinculados representan puntos de partida.
- Hay 12 actividades iniciales. Las referencias al final de cada una sirven para ampliar. Las situaciones y respuestas son de elaboración propia.
- Se conservaron los identificadores de los 1.172 conceptos. Se ajustaron seis conjuntos de bases del nivel inicial y se propusieron bases para 796 temas adicionales. Hay 1678 dependencias directas tras eliminar relaciones transitivas. El programa verifica que el grafo no tiene ciclos. Una persona experta debe evaluar si cada relación es necesaria para la tarea concreta.
- Los puentes complementan la ruta solo con las ideas externas que aparecen en las cadenas de conceptos. El orden técnico sirve para comprobación. El comienzo pedagógico se encuentra en las doce actividades.
- Las pruebas locales verifican estructura y ejemplos. Siguen pendientes las pruebas de aprendizaje con estudiantes, las lecciones completas para el inventario, la revisión de cobertura y la integración en el proyecto original.
- 17 áreas y 162 unidades de CS2023. 134 vínculos propuestos y 28 parciales. No interpretes el cociente como porcentaje de acreditación. Los identificadores conservan la terminología del cuerpo de conocimiento. En SPD-SEP se agrupan las variantes por plataforma a partir de p. 247. Las páginas son las del PDF de la parte 3.1, no las de la compilación completa.
- 155 categorías de la taxonomía de arXiv, en ocho grupos. Se proponen consultas y puentes para 84, incluidas las 40 de informática y las cuatro de ingeniería eléctrica y sistemas. Las 71 restantes son enlaces para exploración externa, no itinerarios. De las 46 fichas versionadas de artículos, 12 incluyen un pasaje localizado. Se contrastaron seis con actas de conferencia y una con divulgación de LIGO. El resto no tiene estado editorial verificado. No se ha reproducido experimentalmente ningún resultado por incluirlo en el catálogo.

## Registro bibliográfico heredado de la edición 2

Se priorizaron las páginas del autor, las notas de la asignatura, la documentación de la versión, las actas y los organismos de estándares. Se consultaron las páginas y los textos que devolvieron los servidores. Para las 311 fichas se comprobó HTTP 200 y la presencia de la pista de búsqueda en texto extraído, normalizando puntuación, diacríticos y mayúsculas. En los atajos se comprobó respuesta y contenido textual. Para arXiv se contrastó título e identificador con la página versionada y se localizaron las doce páginas citadas en los PDFs. Las etiquetas, ejercicios, secuencias y correspondencias son propuestas de esta edición.

Una página que responde puede ocultar material, exigir cuenta, cambiar de idioma o carecer de soluciones. Se descartaron respuestas de desafío de acceso y portadas sin contenido útil. Por ejemplo, varias páginas de descarga de ACM e IEEE bloquearon la consulta, por lo que esta edición no presenta sus documentos como auditados. CS2023 sí se consultó en el sitio del grupo autor. La información anterior no sustituye contrastar cada capítulo, verificar derechos, efectuar prácticas ni leer íntegramente cada publicación. Los indicadores de acceso no son una auditoría jurídica ni una garantía de disponibilidad futura.

## Mantenimiento

Al cambiar una fuente comprueba título y sección además del estado HTTP. Conserva versiones fijas para citas y registra la fecha de las páginas dinámicas. Revisa una vez por semestre los cursos y programas, y antes de cada investigación las versiones, correcciones y resultados discrepantes. Si una fuente deja de estar pública, conserva su historial y enlaza una alternativa legal. No subas a un asistente libros completos o recursos de licencia restringida. Las fuentes de OpenStax se reservan para consulta humana. El paquete contiene metadatos, enlaces y anotaciones, no copias de los libros.

Ejecuta `python verificar.py` desde la carpeta descomprimida. Este control es local y no vuelve a consultar internet. Analiza referencias, orden, disyunciones, duplicados de ID y grafo. No detecta por sí solo sinónimos ni errores de interpretación.
