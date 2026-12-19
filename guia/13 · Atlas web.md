# Atlas web

> Para el programa principal y sus evidencias sigue [[Atlas 2]]. Las marcas de lectura explicadas aquí pertenecen a los recorridos libres.

[[00 · Guía completa]] · [[Antes de programar]] · [[Estudiar por capas]] · [[Campus]]

## Abrir y elegir una primera pregunta

Si ya tienes el HTML generado, puedes abrirlo con un navegador moderno. Contiene los artículos, los mapas, los PDF, las tipografías y el motor del lector. Para trabajar a diario en tu equipo usa el servidor local desde la raíz del repositorio.

```bash
python3 estudio.py web
```

Entra en `http://127.0.0.1:4321/`. Para construir por primera vez necesitas Python 3.10 o posterior, Node.js 22 o posterior, npm y conexión al registro de paquetes. El comando instala las versiones de web/package-lock.json si faltan las dependencias. Para usar otro puerto añade `--puerto 4322`. Detén el servidor con Ctrl+C.

La portada permite buscar, retomar y elegir un modo. Pulsa el globo de Atlas para volver. Si empiezas desde cero, busca F1. La primera sesión de [[F1 · Objeto e identidad]] solo requiere papel. Si quieres probar una gráfica, busca [[derivada|Derivada]].

## Elige cómo avanzar

- **Explorar** abre la enciclopedia. En un artículo, usa **Guía del Atlas** para orientarte. En **Fuentes externas** encontrarás los enlaces del Markdown cuando existan, notas relacionadas con bibliografía y búsquedas por título. Los buscadores requieren conexión. Las sugerencias se generan automáticamente y pueden ser imprecisas. Prueba el término en inglés en arXiv y MIT OCW.
- **Conexiones** muestra hasta ocho vecinos en el margen derecho o debajo en móvil. Pulsa un nodo para leerlo. Los vínculos incluyen referencias entrantes, salientes y relaciones del temario. Si una página está aislada, **Del mismo tipo** muestra alternativas. El mapa conceptual mantiene el orden de los fundamentos.
- **Estudiar por rutas** permite escoger un itinerario, una serie conceptual o prácticas. Abre la ruta y pulsa **Modo estudio**. Predice en papel, despliega la explicación, consulta la lectura completa y vuelve con el botón Atrás. Prueba una variante y escribe tu justificación. El cuaderno agrupa los temas por artículo. Pon el título del tema al inicio de cada entrada.
- **Completar y continuar** acredita el paso por autoevaluación. **Siguiente** permite saltarlo. **Volver a practicar** lo deja pendiente. La portada retoma la última sesión activa. También puedes iniciar un recorrido desde los fundamentos de un concepto.
- **Mi espacio** reúne favoritos, listas, dificultad, estados y lecturas recientes. En cada artículo pulsa el marcador junto al título o abre **Listas**. Crea una lista o marca varias existentes. Desmarca el artículo para retirarlo. Puedes borrar una lista vacía desde Mi espacio. La dificultad es tu valoración y no modifica el avance.

### Cómo se calcula el porcentaje

Cada ruta se descompone en temas o lecturas finales. Las rutas anidadas comparten el progreso y cada paso repetido cuenta una vez. Marca casillas junto a los temas de una unidad o usa el modo estudio. El estado Dominado de una unidad acredita todos sus temas. Desmarcar un tema conserva los demás. Sin explorar borra las marcas parciales de esa unidad. En una ruta o área el estado personal de la página es independiente del porcentaje de los pasos internos. El porcentaje se redondea hacia abajo. Si ya avanzaste menos del 1 %, se indica como `<1%`. Una visita por sí sola no acredita nada.

### Cómo ampliar las lecturas

En una nota pública de Markdown añade un enlace con la forma `[Título de la lectura](https://ocw.mit.edu/)`. Enlaza otras notas con la sintaxis habitual de Obsidian. Al reconstruir, el compilador extrae los enlaces del artículo y actualiza las conexiones. Para una nota nueva revisa la lista de publicación antes de incluirla. La guía automática usa los datos locales del temario. El lector no llama a servicios de IA.

## Una sesión de lectura y escritura

1. **Predice**. Antes de tocar la gráfica, dibuja la tangente de la parábola en un número negativo. Escribe el signo que esperas para la pendiente. Prueba con el deslizador y luego con cero.
2. **Baja una capa**. Pulsa Límite en el mapa conceptual. Reduce la tolerancia de la gráfica. Elige Distancia o Cuantificador según qué paso no puedas justificar. En móvil usa Mapa conceptual. También puedes pulsar `/` o Ctrl+K y escribir una palabra, `OS-Memory` o `MEL-01.t04`.
3. **Escribe**. Abre Cuaderno y selecciona una plantilla. En escritorio la chincheta mantiene una nota abierta mientras visitas otros artículos. Selecciona un fragmento del texto y usa Citar en el cuaderno. Añade la sección y escribe tu interpretación con tus palabras.
4. **Vuelve**. Usa Atrás del navegador. Recuperarás la posición de lectura y el valor del control al volver por un enlace interno. Explica el paso inicial sin consultar la pista.
5. **Comprueba**. En Prueba sin apuntes registra tu respuesta antes de abrir el contraste. Elige tu estado al pie del artículo o en el cuaderno. Reserva Dominado para una variante que resolviste y justificaste por tu cuenta.

Cuando no reconozcas una palabra, pasa el cursor por un enlace conceptual para ver una explicación breve. Escribe cualquier término en el buscador para consultar Wikipedia. Ese enlace y las fuentes externas requieren conexión. El texto del cuaderno se queda en el navegador.

## Grafos, rutas y mapas mentales

- El mapa lateral resume conexiones. El grafo ampliado distingue fundamentos y mecanismos. En el ejemplo de derivada aparece también la fracción, que interviene en el cociente de incrementos.
- Elige Todos los conceptos o Todas las áreas. Arrastra para moverte, amplía con los botones y pasa el cursor sobre un nodo para destacar sus conexiones directas. También puedes navegar por la lista de relaciones en texto.
- La ruta de fundamentos recorre las dependencias de tu concepto, con cada idea compartida una sola vez. Las rutas de estudio conservan además el orden curricular definido en las fichas de Obsidian.
- Mapas mentales contiene los esquemas SVG. Abre el mapa y pulsa sobre él para ampliar. Cuando haya una versión Canvas, descárgala y ábrela en Obsidian.
- Biblioteca agrupa PDF, referencias y cursos. Laboratorios reúne prácticas, simulaciones y el acceso a [[Observatorio arXiv]].

## Escribir fórmulas y diagramas

Usa `$x^2$` dentro del párrafo y dos signos de dólar para una ecuación centrada. Prueba este ejemplo en una nota y abre Vista previa.

```latex
$$
T = 2\pi\sqrt{\frac{L}{g}}
$$
```

Para un mapa personal elige la plantilla Mapa mental. Cada nivel de sangría representa una rama.

```mindmap
mindmap
  Velocidad
    Posición
      Distancia
      Tiempo
    Cambio instantáneo
      Límite
    Evidencia
      Observaciones
      Error de medida
```

El lector interpreta este subconjunto de mapas indentados y los diagramas Mermaid sencillos de flechas del campus. Las construcciones no reconocidas se muestran como código. KaTeX interpreta las fórmulas compatibles con su sintaxis. Un ejemplo gráfico de física está en [[Cómo contrastar un modelo]].

## Dónde quedan mis avances

| Información | Ubicación | Copia de seguridad |
|---|---|---|
| Notas, sesión, marcas, listas, dificultad, tema, favoritos e historial web | Almacenamiento local del navegador | Mis apuntes → Exportar datos |
| Una nota web | Cuaderno del artículo | Descargar Markdown |
| Defensas, sesiones, exámenes, pausas y semana de la terminal | ~/.local/share/atlas/progreso.db y aula/privado/ | Copia privada de ambos |
| Material publicable | Archivos aprobados en web/publicacion.txt | Git |

El navegador y la terminal llevan registros independientes. Para cambiar de ordenador, navegador, puerto o dirección, exporta el JSON antes de salir. En el destino usa Mis apuntes → Importar copia. Importar reemplaza los datos tras la confirmación. En navegación privada o al abrir un archivo local algunos navegadores restringen o borran el almacenamiento. La aplicación avisa si falla la escritura.

Los datos locales se guardan sin cifrar. Otros scripts del mismo origen pueden acceder al almacenamiento del navegador. Para material sensible usa la versión local en un perfil propio. Guarda copias y notas exportadas en aula/privado/ o fuera del repositorio. Los documentos que subas a un repositorio público seguirán siendo accesibles en GitHub aunque no aparezcan en la web.

## Convertir un Markdown nuevo en artículo

1. Escribe una nota con nombre único en una carpeta de contenido, por ejemplo `campus/laboratorios/Pendiente de una rampa.md`. Empieza con un título de nivel uno. Puedes añadir un identificador estable como `id: rampa` en el frontmatter.
2. Añade enlaces internos desde otra nota aprobada. En una definición usa el formato de [[07 · Consultar y ampliar la wiki]]. Para que también figure en el grafo edita las ideas siguiendo [[Estudiar por capas]].
3. Revisa que la nota pueda compartirse y añade su ruta exacta a `web/publicacion.txt`. Las fichas mixtas de roadmap, rutas y biblioteca solo aportan sus bloques de contenido generado y de taller. En las demás notas aprobadas el cuerpo completo es público. Conserva lo personal en archivos separados.
4. Si cambiaste el temario, regenera los mapas y talleres según [[11 · Comandos, mantenimiento y Git]]. Si solo cambiaste el texto, guarda y recarga la pestaña del servidor local. El servidor reconstruye el índice cuando detecta cambios.
5. Ejecuta las comprobaciones desde la raíz.

```bash
python3 estudio.py web indexar
python3 estudio.py web validar
python3 estudio.py web construir
python3 -B sistema/comprobar.py
```

El primer comando lista el índice en la terminal. El segundo compila y prueba una copia temporal. El tercero escribe `web/dist/index.html`. El cuarto revisa el aula y la bóveda. Para repetir las pruebas visuales opcionales usa `python3 web/navegador.py` con Playwright y Chromium instalados.

## Publicación opcional en GitHub Pages

El lector usa el analizador de Markdown de Quartz Community, un generador propio en Python, KaTeX para fórmulas y Dagre para grafos. Todos los recursos quedan dentro del HTML. La generación local no publica nada.

Antes de habilitar la publicación revisa los artículos, las citas de terceros y los derechos de distribución de cada adjunto. La lista pública excluye las notas de trabajo, la configuración de Obsidian, el panel diario, el catálogo personal y los registros del estudiante. Para evitar publicar un volcado accidental, el flujo prepara únicamente el HTML construido desde el código de la rama principal.

Una vez integrados los cambios, si decides publicar, selecciona **GitHub Actions** en Settings → Pages → Build and deployment. En Actions elige **Publicar Atlas** y ejecútalo manualmente desde main. En este repositorio la URL prevista es `https://0xr00td3v.github.io/mi-master-roadmap/`. El despliegue depende de la disponibilidad de Pages y de los permisos del repositorio.
