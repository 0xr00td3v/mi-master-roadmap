# Biblioteca de investigación de Ciencias de la Computación

Una biblioteca de investigación: un mapa en desarrollo de una carrera de Ciencias de la Computación, desglosado como un árbol de directorios, desde los números y el transistor hasta la investigación. Son 11 grupos, 77 áreas y 491 subtemas. Cada subtema sube por cinco niveles (básico, intermedio, avanzado, especialización e investigación) y se desglosa en conceptos: 19.054 nodos contando la raíz, con 718 fuentes. El árbol sirve de índice.

## Investigar en Obsidian

La web sirve para recorrer el árbol y encontrar fuentes. Cada apunte conserva los títulos y el orden que elijas. Con `python3 atlas.py web` puedes crear o abrir tu nota en Obsidian. Escribe en `notas/` y reserva `explorar/` para el índice regenerable.

Busca con Ctrl+K o Cmd+K. En la barra lateral puedes elegir Sistema, Claro, Noche u OLED.

[Investigación documental](docs/plan.md) · [Recuento actual](docs/conteos.md) · [Referencias directas](relaciones/referencias.json)

[Auditoría por área](docs/auditoria.md) · [Títulos coincidentes](docs/coincidencias.md) · [Índice de páginas](docs/verificacion.md#localizar-un-término-en-pdf)

Para distinguir títulos repetidos añade el contexto al buscador, por ejemplo `NS DNS` o `NS ICMPv6`. Los encabezados de subtema tienen bibliografía propia. En las coincidencias de PDF comprueba la página antes de citar. [Metadatos](relaciones/bibliografia.json) · [Criterios de revisión](docs/verificacion.md#contraste-documental-y-alcance).

## Escribir y ver los cambios

1. Arranca `python3 atlas.py web` y abre el tema en la web local.
2. Pulsa **Crear mi nota en Obsidian** o **Abrir mi nota en Obsidian**. Si estás en el índice de Obsidian, utiliza el enlace **Mi nota** del tema.
3. Escribe en `notas/<id>.md`. Puedes comenzar con texto libre y añadir títulos, listas, tablas, enlaces y bloques de código. La plantilla solo identifica el tema y su estado, con un enlace de vuelta al índice.
4. Guarda el archivo y recarga la página local. El servidor vuelve a leer tus notas en cada petición. No necesitas regenerar el índice ni reiniciar el servidor al editar.

La web respeta el orden de la nota y separa las fuentes del Atlas. Los apartados vacíos de la antigua plantilla completa se ocultan en la vista sin alterar el archivo. Los enlaces internos a temas conocidos funcionan con `[[TCP]]` o `[[TCP|Transporte]]`. Los complementos de Obsidian, las incrustaciones y las imágenes quedan fuera de esta vista. El HTML público excluye los apuntes.

## Buscar y explorar

Pulsa **Ctrl + K** o **⌘ + K**. Elige con ↑ y ↓, abre con Intro y usa Mayús + Intro para ver todos los resultados. Escape cierra las sugerencias. Dentro del árbol, enfoca un enlace y usa ↑ y ↓ para moverte, → para desplegar o bajar al primer hijo y ← para cerrar o subir al padre. Inicio y Fin saltan a los extremos visibles.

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

Para buscar fuentes de un tema por identificador, ejecuta `python3 herramientas/investigar.py expediente proc-meminfo`. El expediente reúne lecturas, páginas y referencias para Zotero. Queda en `generado/investigaciones/` y funciona sin conexión por defecto. Consulta la [guía de catálogos, STORM y Co-STORM](docs/plan.md#expedientes-de-investigación).

## Red de conocimiento

En el lateral, **Red de conocimiento** abre el entorno del tema actual. Desde la portada muestra las conexiones entre las 77 áreas. El mapa completo sigue mostrando la jerarquía. Los apuntes se escriben en Obsidian.

- Busca por título, traducción inglesa o identificador. Al pulsar un nodo se abre su entorno local. **Abrir en el temario** vuelve a la hoja.
- En **Prerrequisitos**, el orden completo incluye el destino y visita cada requisito una sola vez. Activa las sugerencias para incorporar las bases recomendadas y la progresión por niveles. Desde un concepto puedes abrir los cinco niveles de su subtema.
- **Aplicaciones** recorre usos expresos y temas que requieren el foco. **Entre disciplinas** sigue cruces de área. **Historia y origen** recorre autorías y derivaciones registradas.
- El área, el nivel y la distancia de uno a cinco saltos filtran las relaciones visibles. Los pasos de estudio se calculan independientemente. El lienzo muestra hasta 100 nodos y la lista ofrece todas las relaciones por tandas de 60. Copia la URL para recuperar la selección.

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
python3 atlas.py obsidian            # una nota enlazada por tema en explorar/, para el grafo de Obsidian
```

La web necesita Node.js 22+ la primera vez, para instalar sus dependencias. Abre esta carpeta en Obsidian como bóveda: tus notas van en `notas/`.

## Cobertura y trazabilidad

Consulta la [matriz de cobertura](docs/cobertura.md), la [guía de Stanford](docs/stanford.md), el [índice de lenguajes y formatos](docs/lenguajes.md) y el [informe histórico del temario](docs/informe-temario.md).

## Fuentes por tema

`herramientas/resolver_fuentes.py` busca para cada tema su artículo exacto de Wikipedia (español e inglés), su elemento de Wikidata y hasta tres artículos científicos de OpenAlex (revisiones primero, luego los más citados). Guarda sugerencias que requieren revisión en `datos/fuentes-temas.json`. La web lo muestra en «Artículos de este tema / Lecturas científicas» y `python3 atlas.py obsidian` lo pone en cada nota como «Fuentes de este tema». Necesita internet:

```sh
python3 herramientas/resolver_fuentes.py --limite 300   # prueba corta
python3 herramientas/resolver_fuentes.py --correo tu@correo   # todos los temas (unas horas)
```

## En Obsidian

Abre esta carpeta como bóveda y ejecuta `python3 atlas.py obsidian`. Crea `explorar/`, con una nota por tema (19.054 incluyendo la raíz):

- carpetas por grupo, área y subtema;
- `[[enlaces]]` a la ruta completa y a los subtemas, que forman el árbol en el grafo;
- el nombre en inglés como alias;
- etiquetas `#grupo/…`, `#area/NN` y `#nivel/N-…`, con un color por grupo en el grafo;
- enlaces para investigar y un botón para crear tu nota en `notas/`.

Empieza por `explorar/Ciencias de la computación.md`. La carpeta se rehace entera cada vez que ejecutas el comando y no se sube a git, así que no escribas en ella: tus notas van en `notas/`, y cada una enlaza de vuelta a su tema. Con más de 19.000 notas, el grafo global es pesado; el grafo local de una nota (con profundidad 2 o 3) es la forma cómoda de explorarlo.

## Estructura

| Ruta | Qué contiene |
|---|---|
| `temario/<grupo>/<NN-área>.md` | Un área por archivo: cabecera con base recomendada, prueba de dominio y materiales; después, la lista de subtemas, sus niveles y sus conceptos |
| `temario/_itinerario.md` | Niveles, proyectos integradores, rutas de profundización y referencias |
| `temario/_fuentes.md` | Las 718 fuentes numeradas del catálogo |
| `notas/<id>.md` | Tus notas en Markdown libre, una por tema |
| `atlas.py` | Valida el temario, imprime el árbol y sirve la web |
| `web/` | La web, al estilo de la documentación del kernel de Linux |

Un área se escribe así (dos espacios por nivel, el nombre en inglés tras `|`):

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
