# Escribir y consultar una investigación

Abre la carpeta del proyecto como bóveda de Obsidian y ejecuta `python3 atlas.py web`. La entrada **Apuntes** de la web local conduce a las notas, a su red y a la cobertura. Puedes escribir en Obsidian y editar recursos en el laboratorio local de Atlas. Guarda los documentos de trabajo en `notas/` y los recursos en `recursos/` o junto al documento. Consulta también [identidad, privacidad y restauración](documentos.md).

## Escritura libre y plantillas

Una nota puede empezar con una frase. El complemento nativo Plantillas está configurado en esta bóveda para utilizar `plantillas/`. Inserta un módulo desde la paleta de comandos de Obsidian cuando te resulte útil. Puedes combinar las perspectivas conceptual, formal, demostrativa, computacional, de ingeniería, experimental, histórica, crítica, aplicada, interdisciplinaria, bibliográfica y de investigación avanzada. La plantilla Investigación sirve de base. Ningún apartado es obligatorio.

## Conectar notas

Un enlace como `[[Nota|etiqueta]]` es una mención. También funcionan las rutas Markdown relativas y los alias inequívocos. Para consultar una parte de otra nota usa `[[Nota#Sección]]`. Una inclusión como `![[Nota#Sección]]` muestra la sección y conserva el vínculo. Se limitan las inclusiones a tres niveles y doce destinos por apertura. Los ciclos se detienen.

Cuando exista una relación más precisa, declárala en una lista dentro del encabezado **Relaciones**. Este ejemplo ilustra el formato con nombres de sustitución.

```md
## Relaciones

- requiere:: [[Fundamento]] — para la demostración formal
- aplica:: [[Aplicación]]
- respalda:: [[Afirmación]] — condición y fuente comprobadas por el autor
```

Las declaraciones siguen el sentido de la nota que se está editando al destino. El texto después de la raya acota el alcance. Conserva justificaciones y fuentes en la propia nota. Dos condiciones distintas pueden coexistir. Los duplicados exactos, tipos desconocidos, referencias ambiguas y ciclos de requisitos compatibles se señalan para revisión. Las condiciones se comparan literalmente. Un requisito sin condición se considera general. No se evalúa la verdad ni se razona automáticamente sobre la equivalencia entre condiciones.

**Red de conocimiento → Explorar la red de apuntes** permite filtrar por perspectiva, título y contexto. En Vocabulario aparecen las claves admitidas y sus definiciones. La vista inversa no crea otra afirmación. La red del temario permanece independiente y sigue leyendo el catálogo editorial. Para ampliar el vocabulario personal edita el registro de `web/vocabulario.mjs` y añade una prueba en `tests/ciencia.test.mjs`.

Las líneas discontinuas indican menciones y las flechas muestran la dirección de las relaciones explícitas. Dos notas comparten un solo resorte incluso cuando tienen varias relaciones. Selecciona un nodo para aislar su vecindario o utiliza los controles de la lista con el teclado. El lienzo se limita a cien notas por selección. La lista conserva el resto. En **Apariencia y física** puedes regular fuerzas, distancia, tamaño, opacidad y etiquetas, pausar, encuadrar o restablecer la vista. Ningún ajuste cambia el Markdown.

## Notación y archivos

- Usa dólares sencillos para fórmulas en línea y dobles para bloques. KaTeX y las fuentes se sirven localmente. Las expresiones incompatibles quedan visibles para corregirlas. Se admiten notas al pie Markdown y resaltado de los lenguajes comunes de highlight.js. Los bloques de código ordinario permanecen como texto.
- `![[recursos/figura.png]]` muestra una imagen. `![[recursos/datos.csv]]` muestra una vista previa de hasta 50 filas de datos y una cabecera. Se admiten CSV separados por comas y JSON de tipo objeto o lista. Las vistas tabulares se limitan a 2 MB, 20 columnas y 500 caracteres por celda. Usa el enlace para obtener el original.
- `![[recursos/plano.excalidraw]]` y `![[recursos/plano.excalidraw.md]]` usan la escena original, incluido el bloque compressed-json del complemento. Se prefiere una exportación hermana `plano.excalidraw.png` al menos tan reciente como la fuente. Sin ella, Atlas usa el motor local de Excalidraw y, si falta, una vista simplificada. Las escenas admiten hasta 3.000 elementos y los bloques comprimidos hasta 500.000 caracteres.

## Ensayo reproducible

El bloque siguiente es una prueba técnica optativa del modelo lineal. Los valores son parámetros de demostración. No son observaciones ni resultados de investigación.

````md
```atlas-modelo
{"modelo":"lineal-v1","pendiente":2,"intercepto":1,"desde":0,"hasta":10,"pasos":10,"x":"u","y":"v"}
```
````

El modelo calcula una tabla y una curva según la pendiente y el intercepto. Los campos x e y rotulan las unidades. Admite entre 2 y 500 pasos, magnitudes hasta un millón y un intervalo creciente de al menos 0,000001. Cambiar un control solo actualiza la vista. Para conservar el ensayo, copia la configuración de **Datos simulados y configuración para reproducir** en tu documento. Registra por separado mediciones, limitaciones y conclusiones propias. El nombre y la versión seleccionan una implementación revisada en el código del proyecto. No se evalúan expresiones de usuario.

## Revisar cobertura

La vista local lee las matrices versionadas de CS2023 y CE2016. Las áreas de la matriz son orientaciones. Para registrar una decisión humana usa una lista en la cabecera YAML de la nota. Por ejemplo:

```yaml
---
cobertura:
  - CS2023/AI-Search parcial
  - CE2016/CE-CAE-1 rechazada
---
```

Copia la clave exacta de la unidad. Cambia el último término a **confirmada** cuando hayas revisado la correspondencia. **Parcial** identifica una relación incompleta, **rechazada** descarta la vinculación de ese documento y **excluida** retira la unidad del alcance. Una exclusión junto a otra decisión o dos decisiones incompatibles para un mismo documento requieren revisión. Las unidades sin decisión son pendientes. El numerador cuenta unidades con al menos una correspondencia confirmada sin conflicto. El denominador cuenta las unidades del marco no excluidas. No se suman los porcentajes de marcos distintos.

La huella de la matriz identifica la revisión consultada. Conserva las matrices anteriores al incorporar otra edición. Para añadir una edición revisada, crea su matriz en docs/matrices con las mismas tres columnas y registra su clave y fuentes en MARCOS de atlas.py. Usa una clave de edición nueva y revisa sus correspondencias manualmente. No se crean artículos ni se trasladan confirmaciones entre ediciones. Las decisiones permanecen en los documentos y se recuperan al reconstruir el inventario.

## Laboratorio local

Desde la raíz del proyecto, con Git, Node 22+ y Python 3 instalado con las dependencias de Atlas, prepara los motores y arranca el servidor.

```sh
npm ci --prefix web --ignore-scripts
npm run laboratorio --prefix web
python3 atlas.py web
```

La preparación necesita Internet. Repite los dos pasos de npm tras actualizar el laboratorio. El proceso obtiene [CircuitJS](https://github.com/pfalstad/circuitjs1/tree/602b43ac2c3b17ca7afcd6a2649ead84bec6054f) con su licencia y comprueba las sumas de SymPy y mpmath del registro de Pyodide. Los recursos compilados quedan en web/.lab y los originales externos en web/.motores. Ninguna de estas carpetas forma parte del catálogo público.

Las figuras aparecen en el artículo con fondo blanco. Al acercar el puntero o usar Tab aparecen los iconos para ampliar y, cuando es posible, editar. En pantallas táctiles se mantienen visibles. Los cambios exploratorios de la vista previa son temporales.

Abre un apunte y pulsa **Laboratorio**. Ocupa toda la ventana y usa el tema activo de Atlas. El selector permite crear un recurso o editar uno ya reconocido. Solo **Guardar en el vault** modifica archivos. Los recursos nuevos se añaden al final de la nota.

- Excalidraw crea un archivo .excalidraw en recursos/ y añade el enlace de Obsidian. El selector reconoce dibujos editables enlazados con la ruta completa del vault entre corchetes dobles. Si varias notas usan el mismo archivo, la edición afecta a todas. Los documentos .excalidraw.md del complemento se visualizan en Atlas y se editan en Obsidian para preservar los datos específicos del complemento.
- MathLive edita LaTeX entre dólares. KaTeX lo presenta en el artículo. La edición directa admite fórmulas de una línea. Conserva las expresiones complejas en Obsidian si MathLive no reconoce su sintaxis.
- Plotly permite cambiar la amplitud y la función o introducir pares numéricos x,y separados por saltos de línea. JSXGraph conserva los vértices del triángulo al arrastrarlos. Three.js necesita WebGL 2 y guarda el parámetro de la superficie radial. Las vistas de cámara y zoom son temporales.
- Mermaid representa el texto del bloque al pulsar **Representar**. CircuitJS permite simular y guardar la descripción del circuito. Los modelos lineales conservan el formato atlas-modelo.
- SymPy admite expresiones en x con operadores aritméticos, potencias, sin, cos, exp, log y sqrt. Python usa Pyodide. Pulsa **Ejecutar** solo con código que hayas revisado y en el que confíes. Cada ejecución comienza en un trabajador nuevo, con un límite de 60 segundos y acceso de red limitado por CSP a los archivos locales del motor. Puedes detenerla antes. Guarda la entrada, sin incorporar los resultados al texto.

Los bloques python y mermaid permanecen como código Markdown. Los parámetros interactivos y los circuitos usan un bloque atlas-lab con tipo y valor. El límite de la solicitud de guardado es de 12 MiB.

Antes de reemplazar un archivo Atlas escribe una copia oculta .atlas-*.bak a su lado. Si cambia el inventario del vault, incluso en otra nota, se rechaza el guardado desactualizado. Conserva tu trabajo antes de cerrar y vuelve a abrir la versión actual. Evita editar el mismo archivo simultáneamente en las dos aplicaciones. Para restaurarlo, cierra los editores, conserva la versión actual y comprueba el contenido de la copia antes de recuperar el archivo. Las copias permanecen en tu equipo y pueden sincronizarse con el resto del vault.

Si falla el guardado, **Descargar borrador** permite conservar una copia del recurso fuera del vault antes de volver a abrir el artículo. Para comprobar el recorrido de dibujo y fórmula con Chromium y Playwright, ejecuta `python3 tests/navegador.py --laboratorio`. La prueba prepara una bóveda temporal.
