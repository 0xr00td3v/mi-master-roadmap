# 11 · Comandos, mantenimiento y Git

[[00 · Guía completa|Índice]] · [[10 · De una pregunta a una publicación|Anterior]] · [[12 · Qué funciona y qué falta|Siguiente]] · [[Hoy]]

## Referencia rápida

Ejecuta desde la raíz de la bóveda. La opción -B evita crear archivos de caché de Python. Usa `python3 -B estudio.py -h` para consultar la ayuda.

| Tras python3 -B estudio.py | Efecto |
|---|---|
| hoy | Actualiza [[Hoy]], [[Glosario]], [[Índice por área]] y [[Catálogo]] |
| progreso | Imprime el último intento y próxima fecha de cada reto registrado y actualiza los paneles |
| repasar | Muestra el panel con prioridad para lo vencido y regenera los índices |
| definir "dirección virtual" | Consulta un término o alias |
| buscar linux | Busca en títulos, temas y enlaces |
| listo 1 "mi evidencia" | Registra un éxito y calcula el intervalo |
| reintentar 1 "mi dificultad" | Registra un fallo y programa mañana |
| fuente "Título" "https://example.org/" "Tema" | Añade la URL a Mis fuentes |
| validar | Revisa numeración, avances y coherencia de los índices |
| enlaces | Consulta por HTTP las direcciones del catálogo e imprime los resultados |

Los resultados y las altas de fuentes también regeneran los paneles. No guardes trabajo propio en los cuatro archivos generados. La comprobación externa hace peticiones HEAD y puede exponer las direcciones a los servidores de destino. Evita URL privadas. Un 403 o 405 requiere revisión manual. Un 200 no garantiza calidad.

## Capas y puntos de retorno

| Tras python3 estudio.py | Efecto |
|---|---|
| listo F1 "folio y conclusión" | Registra la defensa de un fundamento |
| detectar "Una función tiene límite" | Sugiere términos y enlaces |
| requisitos derivada --niveles 2 | Muestra bases y ayudas |
| profundidad OS-Memory --niveles 2 | Desciende por mecanismos de una unidad |
| explicar límite | Lanza la defensa. Añade --contraste después de intentarlo |
| bloqueo "Modelo" --punto "folio 4" | Guarda un punto al que volver |
| gap "Control experimental" --prioridad alta | Guarda una duda para la semana |
| retomar | Recupera la última parada. Con --cerrar "evidencia" vuelve a la anterior |
| deudas --todas | Lista dudas abiertas y resueltas |
| resolver 1 "evidencia" | Cierra la duda de ese número |
| proyecto-desde-cero derivada --destino ../pendiente | Crea un README de investigación fuera de la bóveda |

Consulta [[Estudiar por capas]] para mantener las tres tablas de aula/capas. Ejecuta `python3 -B sistema/talleres.py` para reconstruir el atlas, el explorador HTML y las actividades. Regenera el glosario con `python3 -B estudio.py hoy --privado`.

## Comandos del campus

| Tras python3 estudio.py | Resultado |
|---|---|
| hoy --privado | Escribe en aula/privado/Mi día.md hasta que vuelvas a usar hoy --compartido |
| examen --tema OS-Memory --cantidad 1 | Practica una pregunta de [[Práctica por unidad]] |
| examen --papel | Muestra enunciados sin escribir resultados |
| examen --resumen | Intentos, autonomía y próximas fechas |
| arxiv temas | Áreas y búsquedas sugeridas en [[Observatorio arXiv]] |
| arxiv buscar "virtual memory" --categoria cs.OS | Enlaces de búsqueda. Con --consultar pide registros a arXiv |
| arxiv ficha 1706.03762v1 --guardar | Abre una ficha privada nueva sin reemplazar una previa |
| wiki "línea de caché" | Enlace para pegar en Obsidian. Añade --leer para consultar el extracto en línea |
| sesion "Platzi Git" 30 2 "Reproduje el flujo" | Registra minutos, autonomía de 0 a 3 y evidencia |
| estadisticas | Tiempo y dificultades por tema |
| semana 30,45,60,0,30,60,15 --curso "Platzi Git" | Plan de siete días e iCalendar desde hoy |
| zotero ../coleccion.json | Importa títulos y enlaces de una exportación CSL JSON |
| pdf "predicción" campus/papel | Busca texto y número de página con pdftotext |
| proyecto ../contador-de-bytes | Crea un repositorio de C fuera de la bóveda |

Para el procedimiento detallado abre [[Campus]]. Para actualizar los enlaces de los seminarios usa `python3 -B sistema/talleres.py`. Los bloques delimitados por taller:inicio y taller:fin se reemplazan. Escribe tus notas fuera de ellos. Las actividades dependen de campus/casos.tsv. Antes de agregar un área con unidades, incluye su caso y conserva las seis columnas separadas por barras verticales.

Cada área necesita también una línea en campus/investigacion/temas.tsv. Las preguntas y respuestas se editan en campus/preguntas.tsv. Sigue [[Práctica por unidad]] para actualizar los dos PDF después de modificar el banco.

## Validación y mapas

Usa `python3 -B sistema/comprobar.py` para ejecutar el conjunto en una copia temporal sin escribir informes en tu bóveda. Incluye una regeneración de talleres y comprueba si hubo diferencias. Para ejecutar los pasos por separado utiliza estos comandos.

```bash
python3 -B estudio.py validar
python3 -B -m unittest -v
python3 -B sistema/motor/roadmap.py --check
python3 -B sistema/motor/validar.py
```

Las pruebas incluyen compilación con cc. La comprobación de mapas no escribe. El último comando actualiza informes de la bóveda, cuenta enlaces internos y distingue errores de avisos. Revisa los cambios antes de confirmarlos.

Si cambias la estructura de roadmap o rutas, guarda tus cambios y duplica primero los mapas personalizados. Ejecuta `python3 -B sistema/motor/roadmap.py` para regenerar mapas y repite las comprobaciones. Para detalles consulta [[Guía de uso]].

## Sincronizar entre equipos

El comando `python3 estudio.py hoy --privado` conserva una preferencia local para hoy, listo, progreso, reintentar y repasar. Abre aula/privado/Mi día.md desde el explorador y márcala como favorita. Los enlaces a Hoy conservan el último panel compartido. Si vuelves a `hoy --compartido` el progreso vuelve a reflejarse en Hoy.md. Esta opción no revierte cambios previos, no oculta las fuentes añadidas al catálogo y no modifica .obsidian/workspace.json.

Cierra Obsidian antes de sincronizar. Confirma con `git status -sb` qué rama usas. Si trabajas en main con el árbol limpio, actualiza mediante `git pull --ff-only origin main`. Si hay cambios, examina `git diff` y los archivos nuevos. Guarda lo importante en un commit o copia privada antes de continuar.

Para conservar temporalmente cambios sin confirmar puedes usar `git stash push -u -m "Antes de actualizar"`. Verifica con `git stash list` que se creó esa entrada. Tras actualizar, aplica únicamente la entrada correcta con `git stash apply` si es la más reciente. La copia sigue en el stash. Si surge un conflicto, revisa los archivos implicados antes de seguir. No fuerces el push ni borres el trabajo local.

Para compartir una ficha selecciona solo su ruta con git add, revisa `git diff --cached`, confirma con git commit y sube a tu rama cuando quieras compartirla. Comprueba especialmente aula/avance.json, notas privadas, PDF y .obsidian/workspace.json. Este último guarda pestañas y disposición de ventanas.

## Si algo falla

- **No encuentra estudio.py**. Comprueba la ruta con pwd y ls. Vuelve a la raíz.
- **El panel muestra otra fecha**. Ejecuta hoy y vuelve a abrir la nota. Comprueba el reloj del equipo.
- **Falta una definición**. Revisa `conceptos/<id>.md`: el id debe coincidir con el nombre del archivo y el cuerpo empezar por `# Título`. Regenera con `python3 estudio.py indices`.
- **Índices desactualizados**. Ejecuta `python3 estudio.py indices` y luego validar. Si falla, revisa el último enlace añadido.
- **Faltan retos con avances**. Recupera el número y archivo originales antes de modificar el historial.
- **Push rechazado**. Guarda las ediciones, consulta git fetch origin y git status -sb. Si las ramas divergen, revisa el historial antes de elegir cómo integrarlas.

[[00 · Guía completa|Índice]] · [[10 · De una pregunta a una publicación|Anterior]] · [[12 · Qué funciona y qué falta|Siguiente]] · [[Hoy]]
