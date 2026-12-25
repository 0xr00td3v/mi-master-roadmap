# Documentos locales de Atlas

## Guardar, consultar y vincular

Inicia Atlas desde la carpeta del proyecto con `python3 atlas.py web`. Se necesitan Python 3.10 o posterior, las dependencias de requirements.txt y Node 22 o posterior, también durante la lectura. La prueba automatizada de navegador es opcional y requiere Playwright para Python y Chromium. La aplicación funciona sin servicios externos una vez instaladas las dependencias.

Abre la misma carpeta como bóveda de Obsidian. Usa **Apuntes** en la barra lateral local para ver las notas, filtrarlas por ruta, título o alias y, si lo deseas, buscar una frase en los archivos. Esta última operación se ejecuta localmente al escribir al menos dos caracteres. Recorre los documentos autorizados. No envía el corpus al navegador. La búsqueda general sigue consultando el catálogo y las fuentes.

Se admiten archivos Markdown en `notas/` y sus subcarpetas. Se reservan el README de la raíz de notas, los archivos ocultos, enlaces de sistema de archivos, archivos con varios enlaces físicos y escenas .excalidraw.md. No uses esa carpeta para secretos o documentos que no quieras consultar en la web local. Los materiales de trabajo externos al directorio no se incorporan por accidente.

Un documento normal puede contener solamente texto. Una cabecera YAML inicial permite añadir propiedades opcionales. Ejemplo de estructura:

```yaml
---
tema: [tcp, udp]
aliases: [Transporte]
estado: investigando
---
```

- `tema` admite una clave del catálogo o una lista. El mismo apunte puede aparecer en varias secciones. Varias notas sobre un tema se ofrecen como lista. Mantén la asociación en el documento original.
- Si falta `tema`, un nombre como `notas/tcp.md` conserva la vinculación antigua. Usa `tema: []` para evitarla. Antes de renombrar una nota que depende de esa coincidencia, declara el tema si quieres conservarlo.
- `estado` sigue siendo personal y opcional. El título visible procede del primer encabezado de nivel uno o del nombre del archivo. Las etiquetas de la antigua plantilla vacía se ocultan en la vista sin editar las fuentes.
- Los enlaces Markdown relativos y los wikilinks admiten ruta, nombre, alias y sección. Si varios destinos tienen el mismo alias, escribe la ruta explícita. Actualiza los enlaces por nombre desde Obsidian al mover un documento. Un ID persistente estabiliza la URL de Atlas, no corrige por sí solo la escritura de un enlace antiguo.
- Se pueden referenciar imágenes PNG, JPEG, WebP o GIF y enlazar PDF, CSV y JSON de `notas/` y `recursos/`, hasta 32 MiB por archivo. Ejemplo de figura local: `![[recursos/figura.png]]`. El inventario de recursos es exclusivamente local. No se ejecuta HTML de la nota, no se solicitan imágenes externas ni se sirve SVG activo. Las escenas editables, las fórmulas y los modelos admitidos se describen en la [guía de investigación](investigar.md).

## Identidad y respaldo

Los documentos sin `atlas_id` usan una clave derivada de la ruta. Pueden leerse sin cambios. Para fijar la identidad de un único archivo guarda y cierra su edición antes de usar el comando. No ejecutes escrituras simultáneas ni durante conflictos de sincronización.

```sh
python3 atlas.py identificar "carpeta/nota.md"
python3 atlas.py identificar "carpeta/nota.md" --aplicar
```

La primera orden solo informa. La segunda genera una propiedad UUID, guarda una copia oculta .bak junto al original y sustituye el archivo después de verificar que sigue intacto. No recorre otras notas para escribir ni asigna IDs automáticamente. La propiedad existente se respeta. Si copias una nota con su ID, el inventario señalará ambos archivos y evitará elegir uno arbitrariamente. Decide cuál conserva el ID, retira la propiedad del duplicado en Obsidian y, si lo necesitas, vuelve a identificarlo. No incluyas un UUID fijo en una plantilla.

Si necesitas restaurar el archivo, detén las ediciones, guarda por separado cualquier trabajo posterior y compara el respaldo indicado por el comando con la versión actual. Recupera el respaldo únicamente tras esa revisión. La copia oculta no sustituye una copia de seguridad privada de la bóveda.

## Funcionamiento y límites de privacidad

El catálogo se compila sin leer los apuntes. El servidor escucha en 127.0.0.1. El navegador pide una versión ligera cada dos segundos con la pestaña visible y al recuperar el foco. Tras cambios recibe metadatos de navegación y solicita solo el artículo abierto. El servidor lee el Markdown, procesa la representación con Node y markdown-it por entrada y salida estándar, y vuelve a comprobar las firmas. Un cambio de recursos invalida su URL derivada. No se mantiene una base de cuerpos de notas. Los controles de lectura detectan cambios concurrentes, pero un guardado por partes puede producir un estado intermedio válido. Se recomienda el guardado mediante reemplazo de archivo.

La web avisa de problemas de lectura y de cambios del catálogo. La recarga manual sigue disponible. Si cambia el programa Python, reinicia el servidor. Si cambia el catálogo o la interfaz, recarga cuando quieras aplicar la nueva versión. Reiniciar reconstruye el inventario en memoria desde los originales. Los vínculos del grafo editorial siguen procediendo de sus fuentes anteriores. El servidor analiza las notas en memoria al cambiar el inventario para reconstruir las conexiones. El navegador recibe las aristas y sus contextos, no una copia completa de los documentos.

- **Uso personal.** Solo se admite la interfaz local en navegadores modernos con metadatos de solicitudes de mismo origen. Se comprueban host y procedencia, no se permiten rutas arbitrarias de archivos y las respuestas indican no almacenar en caché. Esto no autentica frente a otros procesos de tu equipo. No expongas el puerto, ni lo compartas por túnel o proxy.
- **Publicación.** Distribuye exclusivamente el archivo `web/dist/index.html` generado por `python3 atlas.py construir` o las exportaciones públicas revisadas. No compartas la carpeta completa. Esta versión no publica apuntes ni adjuntos, incluso si están vinculados. La publicación selectiva sigue desactivada.
- **Git.** Los archivos nuevos bajo notas/ y recursos/ se ignoran. Git continúa registrando los cambios en los archivos que ya estaban versionados. Comprueba el destino de tus cambios antes de compartirlos. Un respaldo privado externo al repositorio protege tus originales.
- **Índice para Obsidian.** El comando opcional `python3 atlas.py obsidian` genera explorar/Atlas.md y un sello de integridad. Nunca elimina el árbol anterior ni cambia colores del vault. Si ya existe una carpeta sin sello compacto válido o con cambios manuales, el comando se detiene. Se puede seguir usando Atlas sin ejecutar este comando. Un índice previo no se renueva solo. No borres ni muevas contenidos sin inventariarlos.

## Verificación y reversión

```sh
python3 atlas.py validar
python3 -m unittest discover -s tests
node --test tests/*.mjs
python3 atlas.py construir
python3 tests/navegador.py
```

La última prueba crea su propia carpeta temporal. No usa las notas personales. Para comparar con la revisión anterior sin tocar la bóveda actual, detén el servidor y crea un árbol separado con `git worktree add --detach ../atlas-referencia b595127`. Nunca ejecutes el generador antiguo de explorar/ sobre la bóveda actual. El código anterior desconoce las nuevas asociaciones y puede incluir textos completos al servir en local. Si necesitas suspender el uso de la web, los documentos permanecen disponibles en Obsidian.
