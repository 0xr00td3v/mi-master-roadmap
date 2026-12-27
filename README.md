# Atlas · Enciclopedia del conocimiento computacional

Atlas es un índice temático y bibliográfico de **Computación (Computing)**, desde los fundamentos de la realidad física y del conocimiento hasta disciplinas, aplicaciones e investigación. Las siete disciplinas curriculares de CC2020 son pares, no subramas obligatorias de Ciencias de la Computación.

La clasificación reúne **seis ejes**: Fundamentos, Disciplinas de la computación, Campos transversales, Aplicaciones, Tecnologías y plataformas, e Investigación. Cada área tiene una ubicación principal y puede aparecer enlazada en otras ramas sin duplicar los temas. Son 33 grupos, 79 áreas y 497 subtemas. Cada subtema sube por cinco niveles (básico, intermedio, avanzado, especialización e investigación): 19.234 nodos contando la raíz, con 722 fuentes.

El temario y las fuentes orientan el estudio; **solo el estudiante escribe los apuntes**. Consulta los [criterios y alcance](temario/_clasificacion.md). La estructura se define en [relaciones/clasificacion.json](relaciones/clasificacion.json), sin mover los archivos históricos ni recalcular sus identificadores.


## Investigar en Obsidian

La web sirve para recorrer el árbol y encontrar fuentes. Cada apunte conserva los títulos y el orden que elijas. Con `python3 atlas.py web` puedes crear o abrir tu nota en Obsidian. Escribe en `notas/` y reserva `explorar/` para el índice regenerable.

Busca con Ctrl+K o Cmd+K. En la barra lateral puedes elegir Sistema, Claro, Noche u OLED.

[Investigación documental](docs/plan.md) · [Recuento actual](docs/conteos.md) · [Referencias directas](relaciones/referencias.json)

[Auditoría por área](docs/auditoria.md) · [Títulos coincidentes](docs/coincidencias.md) · [Índice de páginas](docs/verificacion.md#localizar-un-término-en-pdf)

Para distinguir títulos repetidos añade el contexto al buscador, por ejemplo `NS DNS` o `NS ICMPv6`. Los encabezados de subtema tienen bibliografía propia. En las coincidencias de PDF comprueba la página antes de citar. [Metadatos](relaciones/bibliografia.json) · [Criterios de revisión](docs/verificacion.md#contraste-documental-y-alcance).

[Guía de investigación en Obsidian](docs/investigar.md) · [Identidad, privacidad y recuperación](docs/documentos.md)

Desde **Apuntes** puedes consultar las conexiones entre documentos, revisar la cobertura académica y leer fórmulas, figuras y experimentos. El servidor local utiliza Markdown como fuente de los artículos. Las plantillas son opcionales.

## Escribir y ver los cambios

1. Con Python 3.10+ y Node 22.13+, instala el lector YAML en tu entorno con `python3 -m pip install -r requirements.txt`. Ejecuta `npm ci --prefix web --ignore-scripts` si faltan dependencias web.
2. Abre esta carpeta como bóveda en Obsidian. Arranca `python3 atlas.py web` y abre el enlace local. **Apuntes** muestra también los documentos sin tema. En un tema puedes abrir la nota vinculada o crearla en Obsidian.
3. Escribe libremente en `notas/` o sus subcarpetas. Guarda para actualizar la vista local. El nombre del archivo sigue vinculando las notas antiguas en la raíz. La propiedad opcional `tema: [tcp, udp]` asocia un artículo a varias entradas sin duplicarlo.
4. Para comprobar la asignación de identidad estable ejecuta `python3 atlas.py identificar "carpeta/nota.md"`. Solo escribe si añades `--aplicar`. Revisa antes la [guía de almacenamiento, privacidad y recuperación](docs/documentos.md).

El HTML público contiene únicamente el catálogo. Los archivos de apuntes ya versionados siguen visibles para quienes tienen acceso al repositorio. No publiques la bóveda completa.

Para editar dibujos, fórmulas y experimentos dentro de un apunte, instala las dependencias del paso 1 y ejecuta `npm run laboratorio --prefix web`. Abre **Laboratorio** en el artículo local. Consulta la [guía del laboratorio](docs/investigar.md#laboratorio-local) para conocer los formatos y las copias de seguridad.

## Espacios de investigación

La barra superior reúne espacios de trabajo y pestañas. El menú del selector permite crear, renombrar y cerrar espacios; el **+** abre una pestaña. Un clic en un tema, apunte o enlace lo abre dentro del espacio; **Ctrl/Cmd + clic** (o clic central) crea una rama de navegación debajo de la pestaña activa. En la derecha, alterna **Pestañas** y **Mapa local**. El árbol permite plegar ramas, añadir carpetas, mover pestañas, fijarlas y recuperar la última cerrada. Una estrella guarda favoritos entre espacios. Las pestañas fijadas se protegen contra cierres accidentales.

Atajos dentro de Atlas: **Alt+W** cierra la pestaña activa (Ctrl+W solo cuando el navegador entrega el evento); **Alt+Shift+T** abre una nueva, **Alt+Shift+R** reabre la última cerrada, **Alt+Shift+P** fija o desfija y **Alt+Shift+D** alterna el favorito. Los espacios y nombres, rutas y posiciones de lectura se guardan localmente, sin duplicar apuntes ni sincronizar sesiones con Git. Las vistas se reconstruyen al cambiar de pestaña; una web externa puede volver a cargarse y su navegación interna no queda bajo el control de Atlas.

- Wikipedia abre por defecto la página original, incluyendo su diseño y recursos si el sitio permite incrustarla. El modo lector, opcional, utiliza la API pública con atribución y enlaces; no pretende reproducir la interfaz de Wikipedia.
- PDF.js renderiza documentos locales autorizados y PDF remotos (hasta 32 MiB). Si la lectura directa falla por CORS, el servidor local puede solicitar un PDF público HTTPS sin cookies ni credenciales, validando la dirección y cada redirección. No es un proxy web general. Si no es accesible, puedes seleccionar una copia PDF local temporal. Los controles de página y zoom se conservan al volver a la pestaña.
- Las webs HTTPS se muestran en un marco aislado sin acceso a los apuntes ni capacidad de navegar la ventana principal. Si el sitio impide la incrustación o necesita funciones no permitidas, utiliza el icono de abrir original. Los enlaces de Obsidian, correo y descargas mantienen su comportamiento.

## Aprendizaje y seguimiento personal

En **Aprendizaje** están la ruta global sistemática, las rutas por campo, el mapa interactivo, el progreso y el repaso. La [configuración curricular](rutas/global.json) distribuye las 79 áreas en ocho etapas: 31 esenciales y 48 ampliaciones. Es una propuesta editorial revisable, no un programa acreditado. Las fuentes provienen del catálogo; los requisitos se distinguen de las recomendaciones y del orden sugerido. La cobertura de dependencias sigue siendo parcial.

- **Ruta global:** el núcleo básico/intermedio calcula el promedio de los niveles 1 y 2 de las áreas esenciales. Las ampliaciones no condicionan este indicador.
- **Rutas por campo:** los seis ejes, campos y áreas utilizan los identificadores existentes. Los mapas de React Flow permiten abrir temas, mover nodos, hacer zoom y consultar las fuentes de cada dependencia registrada.
- **Dominio:** registra No estudiado, Explorado, Comprendido, Aplicado, Consolidado o Dominado (0–100%). Desde Comprendido se exige una referencia o evidencia personal. Un registro explícito prevalece en su tema; no acredita automáticamente sus descendientes. Las ramas promedian subtemas y el hexágono muestra los seis ejes. Crear un apunte no equivale a dominar un tema.
- **Repaso:** propone una fecha de revisión a 1, 3, 7, 14 o 30 días según el estado; registrar el repaso actualiza el calendario y conserva la actividad reciente.
- **Privacidad:** el progreso local se guarda en `progreso/aprendizaje.sqlite3` (excluido de Git y de la web pública). Haz una copia de ese archivo con el servidor detenido si quieres conservar el registro al migrar de equipo. Los mapas y rutas funcionan también en la exportación estática, pero para guardar dominio abre el servidor local.

Los apuntes siguen siendo Markdown de Obsidian, visibles antes del itinerario, que queda plegado inicialmente. Atlas no escribe el contenido académico del estudiante.

## Buscar y explorar

Pulsa **Ctrl + K** o **⌘ + K**. La búsqueda rápida se abre en el centro. Pasa el puntero por un resultado o usa ↑ y ↓ para ver su ficha. Abre con Intro y usa Mayús + Intro para ver todos los resultados. Escape cierra el buscador. Dentro del árbol, enfoca un enlace y usa ↑ y ↓ para moverte, → para desplegar o bajar al primer hijo y ← para cerrar o subir al padre. Inicio y Fin saltan a los extremos visibles.
En escritorio, los títulos completos se ajustan en varias líneas sin abreviaturas. El temario tiene por defecto el mismo ancho que el panel derecho. Usa la chincheta para fijar una columna más ancha; arrastra su borde derecho o enfócalo y usa ← y →. El doble clic o Intro restablece el ancho. El navegador recuerda el ajuste.


| Consulta | Resultado |
|---|---|
| `NS DNS` o `NS ICMPv6` | Distingue términos según su contexto |
| `autoatencoin` | Intenta corregir una edición o transposición si no hay coincidencias |
| `id:proc-meminfo` | Identificador del temario |
| `area:20 nivel:2 tipo:concepto` | Conceptos intermedios de sistemas operativos |
| `"memoria virtual" -linux` | Frase con una exclusión |
| `autor:Vaswani`, `universidad:Stanford`, `publicacion:algorithms` | Metadatos disponibles en las fuentes |
| `doi:10.48550/arxiv.1706.03762`, `fuente:215` | Ficha bibliográfica |
| `tipo:libro idioma:español` | Libros del catálogo en español |
| `pdf:215 atención` | Temas de atención con páginas identificadas en el documento 215 |

La búsqueda admite español, inglés, siglas y sinónimos seleccionados. La corrección aproximada se aplica a una palabra de cinco caracteres o más. La vista de resultados muestra hasta 40 entradas por página. Las rutas de temas, búsquedas y fichas se pueden guardar en marcadores. Ejemplos locales [TCP](http://127.0.0.1:4321/#/tcp), [fuente 215](http://127.0.0.1:4321/#/-/fuentes?ref=215) y [búsqueda por autor](http://127.0.0.1:4321/#/-/buscar?q=autor%3AVaswani).

### Uso local y exportación

Abre `web/dist/index.html` después de ejecutar `python3 atlas.py construir`. El índice, los filtros y los enlaces internos funcionan sin red. La primera compilación requiere Node y las dependencias. Los enlaces externos necesitan conexión. La plantilla y tus notas personales se gestionan con el servidor local y Obsidian. El índice generado con `python3 atlas.py obsidian` incluye un enlace de regreso al tema. Si cambias de puerto, usa el mismo `--puerto` en los comandos `web` y `obsidian`.

Para consultar el contenido de tus PDF, TXT y Markdown, [prepara el índice local](docs/plan.md#investigación-documental) y arranca `python3 atlas.py web --corpus`. En **Búsqueda avanzada**, abre **Buscar una frase en mis documentos locales**. La consulta privada se procesa en el servidor de tu equipo y devuelve nombres relativos y páginas de los primeros 80 fragmentos. El índice no se incrusta en la web pública. Los PDF escaneados requieren reconocimiento de texto previo.

```sh
python3 atlas.py exportar
python3 atlas.py exportar sistemas-operativos-y-linux
```

Cada ejecución crea una carpeta fechada en `generado/exportaciones/`. Incluye JSON con páginas, Markdown jerárquico, tres CSV de temas, fuentes y relaciones, y un grafo dirigido GraphML. Al elegir una rama se conservan las relaciones internas y las referencias del subárbol. Los identificadores en GraphML llevan prefijos `t_` y `f_`. Las exportaciones excluyen notas, expedientes y archivos privados.

## Investigación documental

Para buscar fuentes de un tema por identificador, ejecuta `python3 herramientas/investigar.py expediente proc-meminfo`. El expediente reúne lecturas, páginas y referencias para Zotero. Queda en `generado/investigaciones/` y funciona sin conexión por defecto. Consulta la [guía de catálogos](docs/plan.md#expedientes-de-investigación).

## Red de conocimiento

**Mapa completo** y **Red de conocimiento** ofrecen una vista jerárquica del catálogo desde Computación: seis ejes en sectores iguales, sus ramas en orden canónico y colores consistentes. Selecciona una categoría o un nodo con descendientes para explorar su interior; usa la ruta de navegación para volver a un nivel superior y el selector de profundidad para elegir cuántos niveles mostrar. **Vista general** restablece el mapa. Busca cualquier tema en el campo central y elige una coincidencia con las flechas e Intro; el enlace inferior abre el tema. **Relaciones libres** muestra las conexiones transversales entre áreas, con filtros por categoría; desde un tema se puede abrir también su red local. El mapa respeta la preferencia de movimiento reducido del sistema. Los apuntes se escriben en Obsidian.

- Busca por título, traducción inglesa o identificador. Al pulsar un nodo se abre su entorno local. **Abrir en el temario** vuelve a la hoja.
- En **Prerrequisitos**, el orden completo incluye el destino y visita cada requisito una sola vez. Activa las sugerencias para incorporar las bases recomendadas y la progresión por niveles. Desde un concepto puedes abrir los cinco niveles de su subtema.
- **Aplicaciones** recorre usos expresos y temas que requieren el foco. **Entre disciplinas** sigue cruces de área. **Historia y origen** recorre autorías y derivaciones registradas.
- El área, el nivel y la distancia de uno a cinco saltos filtran las relaciones visibles. Los pasos de estudio se calculan independientemente. El lienzo muestra hasta 100 nodos y la lista ofrece todas las relaciones por tandas de 60. Copia la URL para recuperar la selección.

Las flechas ← y → de cada mapa permiten regresar a los nodos visitados y avanzar de nuevo durante la sesión.

Los requisitos son decisiones curriculares revisables. La cobertura es parcial y la ausencia de una relación puede indicar trabajo pendiente. El CSV de cobertura cuenta requisitos salientes, referencias directas y cruces incidentes por concepto. Las menciones automáticas en PDF quedan fuera.

### Edición de relaciones

Cada fila de `relaciones/grafo.json` contiene origen, tipo, destino y número de fuente del catálogo o `null` para una decisión editorial. Usa identificadores estables, dos dígitos para las áreas y `@número` para destinos bibliográficos. Las etiquetas en ambas direcciones están en `semantica.TIPOS`. Para especialización, registra el sentido inverso con `generaliza`.

Las bases, los niveles consecutivos, los sentidos compartidos o relacionados y las referencias del temario se incorporan al construir. La web añade la jerarquía por separado. Un título homónimo con sentidos distintos no genera un enlace. El validador rechaza ciclos de estudio, duplicados y destinos desconocidos. Las relaciones de aplicación pueden ser recíprocas.

## Comandos

```bash
python3 atlas.py web                 # la biblioteca en http://127.0.0.1:4321/
python3 atlas.py tree                # el árbol completo, como `tree` en Unix
python3 atlas.py tree 19 -L 2           # un área por su número
python3 atlas.py tree CPU --hasta 2     # solo los niveles 1 y 2 de estudio
python3 atlas.py ruta transformer       # requisitos en orden
python3 atlas.py ruta comparar-estimadores-bayesianos --sugeridas
python3 atlas.py cobertura > cobertura.csv
python3 atlas.py validar             # comprueba el temario
python3 -m unittest discover -s tests # pruebas del cargador, la web y la vista de Obsidian
python3 atlas.py construir           # web/dist/index.html, un archivo suelto
python3 atlas.py obsidian            # índice compacto en explorar/
```

La web necesita Node.js 22+ la primera vez, para instalar sus dependencias. Abre esta carpeta en Obsidian como bóveda: tus notas van en `notas/`.

## Cobertura y trazabilidad

Consulta la [matriz de cobertura](docs/cobertura.md), la [guía de Stanford](docs/stanford.md), el [índice de lenguajes y formatos](docs/lenguajes.md) y el [informe histórico del temario](docs/informe-temario.md).

## Fuentes por tema

`herramientas/resolver_fuentes.py` busca para cada tema su artículo exacto de Wikipedia (español e inglés), su elemento de Wikidata y hasta tres artículos científicos de OpenAlex (revisiones primero, luego los más citados). Guarda sugerencias que requieren revisión en `datos/fuentes-temas.json`. La web lo muestra en «Artículos de este tema / Lecturas científicas» y `python3 atlas.py obsidian` enlaza a los temas desde el índice. Necesita internet:

```sh
python3 herramientas/resolver_fuentes.py --limite 300   # prueba corta
python3 herramientas/resolver_fuentes.py --correo tu@correo   # todos los temas (unas horas)
```

## En Obsidian

El comando opcional `python3 atlas.py obsidian` crea un índice compacto en `explorar/Atlas.md`. Conserva directorios antiguos y personalizaciones del grafo. Si el archivo contiene cambios manuales, la actualización se detiene.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `relaciones/clasificacion.json` | Jerarquía de navegación, fuentes de clasificación, áreas principales y cruces |
| `temario/_clasificacion.md` | Criterios editoriales y límites de cobertura |
| `temario/<grupo>/<NN-área>.md` | Un área por archivo: cabecera con base recomendada, prueba de dominio y materiales; después, la lista de subtemas, sus niveles y sus conceptos |
| `temario/_itinerario.md` | Niveles, proyectos integradores, rutas de profundización y referencias |
| `temario/_fuentes.md` | Las 722 fuentes numeradas del catálogo |
| `notas/` | Documentos Markdown, con cero, una o varias asociaciones |
| `atlas.py` | Valida el temario, imprime el árbol y sirve la web |
| `web/` | La web, al estilo de la documentación del kernel de Linux |

Los directorios de temario conservan su orden de lectura histórico para estabilizar identificadores. Agrega áreas nuevas con un número nuevo y una única ubicación principal en la clasificación. No es necesario mover las hojas para cambiar la navegación. Un área se escribe así (dos espacios por nivel, el nombre en inglés tras `|`):

```markdown
---
area: 19
base: 11, 18
prueba: Traza una carga de memoria desde la instrucción hasta la RAM…
materiales: 45, 93
---
# Arquitectura y microarquitectura | Computer architecture and microarchitecture

- CPU | Central processing unit
  - 1 · Contador y registros | Program counter and registers
  - 2 · Búsqueda y decodificación | Instruction fetch and decode
  - Ruta de datos | Datapath
    - Unidad aritmético-lógica | Arithmetic logic unit
```

Las líneas `1 · …` a `5 · …` son los niveles de estudio y van justo debajo del subtema. Lo demás son conceptos, a cualquier profundidad. Si dos temas comparten título bajo el mismo padre, añade al final un id propio, por ejemplo `{puerta-nand-digital}`. Después ejecuta `python3 atlas.py validar`.

La versión anterior, con lecciones, actividades y el inventario Atlas 3, se conserva en la rama `feature/HU-archivo-atlas-cursos-01`.

Tux, el pingüino, es obra de Larry Ewing, creado con The GIMP.
