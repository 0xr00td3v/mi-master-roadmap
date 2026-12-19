# 02 · Auditoría de interfaz y experiencia

Navegación real con Playwright y Chrome, a 1440×900 y en las resoluciones indicadas. Las capturas están en `capturas/`. La sección “Observado” recoge solo lo que se vio; “Hipótesis” marca lo que se supone del uso real.

## Veredicto

La estética base es correcta: fondo blanco, serif en los títulos, enlaces azules, líneas finas y un modo oscuro que funciona. El problema es la **densidad de herramientas** y que **cada pantalla inventa su propia navegación**. No hace falta más diseño, hace falta quitar.

## Observado, pantalla por pantalla

| Pantalla | Captura | Qué funciona | Qué falla |
|---|---|---|---|
| Portada | `01` | Un buscador y una tarjeta “Hoy” con la siguiente acción | Hay tres filas de enlaces debajo que duplican el menú superior (Explorar, Rutas, Laboratorios, Mi espacio, Biblioteca, Cuaderno, Mapas, Guía en PDF). El menú repite a su vez Hoy, Explorar y Mi espacio |
| Programa | `03` | Lista ordenada con estado por paso | 21 pasos en E0 sin agrupar; mezcla conceptos (“Objeto”) con preguntas de reto (“¿Cuántos libros tienes?”) en la misma lista; la barra dice 0/87 sin explicar qué cuenta |
| Artículo de Derivada | `08`, `30-*` | Buena tipografía de lectura, gráfica interactiva útil, índice a la izquierda | **Diez controles** antes del primer párrafo (U-01) |
| Artículo de Puntero | `09` | Pila “Volver a Derivada” | “Conexiones” incluye *Glosario* y *¿Qué debe g…?* (páginas, no conceptos); etiquetas cortadas con “…” |
| Artículo de SQL | `10` | — | El texto principal es una frase que se repite en “Conceptos relacionados”. Cuatro bloques de relaciones (Fundamentos, Mecanismos, Apoyo opcional, Conexiones) para una sola frase |
| Unidad de memoria | `20` | Objetivos con anclas | Texto en inglés, ficha de procedencia que ocupa más que el contenido, dos grafos |
| Grafo global | `13` | Zoom y botones | Diseño por capas con aristas que cruzan toda la pantalla; ilegible a partir de unos 30 nodos |
| Mi espacio | `16` | Exportar e importar evidencias | Botón de archivo nativo sin estilo; “Historial · 0” plegado; las lecturas recientes ocupan la mayor parte |
| Cuaderno | `26` | Se abre al lado sin perder el artículo | Un `textarea` monoespaciado; “Solo en este navegador”; selector de estado con un tercer vocabulario |
| Búsqueda | `24` | Rápida; agrupa por tipo | 142 resultados para “memoria”; dos entradas con el mismo título; “Recuperación activa” aparece por el texto, no por relevancia |
| Curso de un concepto | `23` | — | Pantalla vacía con solo “Elegir una ruta” |
| Móvil, 390 px | `30-derivada-390x844` | Responde y conserva la legibilidad | Los controles ocupan la primera pantalla entera; el primer párrafo aparece por debajo del pliegue |
| Modo oscuro | `25` | Negro real, contraste correcto | — |

## Problemas de raíz

1. **No hay una jerarquía de tareas.** Leer, estudiar, registrar, planificar y configurar tienen el mismo peso visual.
2. **Navegación triplicada.** Menú superior, barra lateral “Herramientas” (Mi espacio, Laboratorios, Mapas mentales, Mis apuntes, Imprimir) y enlaces al pie llevan a los mismos sitios.
3. **Dos grafos por artículo** con conjuntos de relaciones distintos. El lector no sabe cuál creer.
4. **Desplegables anidados.** “Fundamentos y lectura principal”, “Wikipedia”, “Guía del Atlas”, “Fuentes externas” y “Listas” son `<details>` que esconden lo importante (la lectura principal) al mismo nivel que lo accesorio.
5. **Estados vacíos sin diseñar.** `progreso` no imprime nada, el curso aparece vacío y el historial dice “0”.

## Hipótesis sobre sesiones de dos o tres horas

- **Medido** en Derivada a 1440 px: el texto es Arial o Helvetica (sans) de 16,6 px, con interlineado de 28,6 px, en un párrafo de 717 px. Eso da **unos 90 caracteres por línea**, por encima del rango cómodo de 45–75. La serif Source Serif 4 se incluye en el bundle, pero solo se usa en los títulos. En `main` hay 39 elementos interactivos antes del primer párrafo, contando el índice lateral.
- Hipótesis: esa medida de línea cansa en sesiones de dos o tres horas.
- El azul de todos los controles compite con el azul de los enlaces del texto, así que la vista salta.
- Tres columnas con grafos en movimiento distraen. La lectura profunda pide una sola columna con márgenes.

## Especificación propuesta (simple, no más diseño)

| Elemento | Valor | Motivo |
|---|---|---|
| Texto | Serif de lectura: Source Serif 4, que ya viene incluida, a 18 px con interlineado 1,6 | Cómoda en sesiones largas; ya se distribuye en el bundle |
| Interfaz | Inter, que ya viene incluida, a 14 px | Separa la interfaz del texto |
| Medida de línea | 66 caracteres como máximo (`max-width: 38rem`) | Rango clásico de 45–75 caracteres |
| Títulos | Serif: h1 2,2 rem; h2 1,5 rem con filete de 1 px debajo | Estilo Wikipedia y ArchWiki |
| Código | Monoespaciada a 15 px con fondo `#f6f6f6` y sin bordes redondeados | Legible sin parecer una tarjeta |
| Fórmulas | KaTeX en bloque, centradas y con 1 em de margen | Ya funciona |
| Colores | Texto `#1a1a1a` sobre `#fff`; enlaces `#0645ad` (visitados `#0b0080`); un solo acento para la acción principal | Pocos colores, todos con significado |
| Oscuro | `#000` y `#e6e6e6`; enlaces `#8ab4f8` | Ya existe |
| Bordes redondeados | 0–2 px | Menos aspecto de plantilla |
| Diseño | Escritorio: índice de 200 px · texto de 38 rem · margen de 260 px (grafo local y prerrequisitos). Por debajo de 1100 px el margen pasa al final del artículo; por debajo de 760 px el índice se vuelve un botón | Una sola columna dominante |
| Teclado | `/` busca, `g h` va a Hoy, `g g` al grafo, `n` abre o cierra el cuaderno, `[` vuelve en la pila | Ya hay `/`; el resto es barato |
| Movimiento | Respetar `prefers-reduced-motion`; grafo estático cuando está activo | Accesibilidad |
| Contraste | Mínimo AA (4,5:1) en todos los textos, incluidos los grises de metadatos | Hoy algunos grises claros quedan cerca del límite; verificar con axe |

## Regla para el encabezado de cada artículo

Bajo el título, **una sola línea**:

```text
Derivada                                        [Estudiar]
Cálculo · requiere Límite, Fracción · Demostrado · repaso 24 dic
```

Todo lo demás (Wikipedia, fuentes, listas, dificultad, guía) se mueve **al final del artículo**, en una sección “Fuentes y más”, o al margen. El botón “Estudiar” abre el modo estudio, que contiene la prueba y el registro de evidencia.

## Cuántas pantallas hacen falta

De las doce pedidas, **bastan cinco** (ver 11):

1. **Hoy**: la portada; responde “qué hago ahora”.
2. **Artículo**: concepto, unidad, lectura o laboratorio, con el mismo marco.
3. **Explorar**: búsqueda más grafo global más índice por áreas, en una sola pantalla.
4. **Programa**: la ruta principal y las especializaciones.
5. **Biblioteca**: fuentes, PDF y papers.

El cuaderno, los proyectos y la investigación **no son pantallas de la web**: viven en Obsidian (ver 10). El modo estudio es un estado del artículo, no una pantalla aparte. “Curso” es la vista Programa filtrada por etapa.

## Pruebas por perfil

“Observado” es lo que se recorrió en el navegador; “Hipótesis”, lo que se supone de una persona real. Los clics se cuentan desde la portada.

| Perfil | Objetivo | Recorrido y clics | Observado | Hipótesis: confusión o pérdida de contexto | Experiencia ideal |
|---|---|---|---|---|---|
| 1. Desde cero | Saber por dónde empezar | Portada → Comenzar (1) → Objeto | Hoy recomienda Objeto, con pregunta y lectura | Tres filas de enlaces compiten con “Comenzar” | Una sola acción en Hoy |
| 2. Aprendiendo C | Entender punteros | Buscar “puntero” (2) → artículo | 165 palabras útiles y la pila “Volver” | No sabe que le faltan *dirección* y *tipo*: no existen | Árbol pedagógico con los huecos marcados |
| 3. Matemáticas | Estudiar Derivada | Buscar (2) → Derivada | El mejor artículo del sistema; la tangente funciona | Diez controles antes del texto | Encabezado de una línea |
| 4. Concepto desconocido | Entender “memoria virtual” | Buscar → 142 resultados | El concepto tiene 14 palabras; la unidad está en inglés | Salta a Wikipedia y pierde el hilo | Esqueleto + lectura ancla OSTEP cap. 18 + volver |
| 5. Ingeniero, sistemas operativos | Profundizar en xv6 | Programa → E4 (2–3) | Cinco conceptos, cuatro de ellos de 14–19 palabras | Busca el temario completo y se pierde en `roadmap/` | Línea “Máquina” del programa N3–N4 con lecturas |
| 6. Leyendo un paper | Reproducir una ecuación | Laboratorios → Del PDF a la ecuación | Existe el laboratorio | No hay una ficha de biblioteca para el paper | Añadir por arXiv, ficha y nota en el cuaderno |
| 7. Retoma tras dos semanas | Saber qué olvidó | Hoy | No se simularon días (no verificado) | Con A-01, el estado diría “Demostrado” aunque lo haya olvidado | Hoy con los repasos vencidos primero, como máximo 3 |
| 8. Cuaderno físico | Vincular la página 14 | Registrar evidencia | Campo de texto libre | Nada estructura cuaderno y página | `soporte: C2-p14` |
| 9. Usa Platzi | Integrar un curso | `estudio.py semana --curso` | Existe en la CLI | No aparece en la web | Nota de lectura en el cuaderno, enlazada a conceptos |
| 10. Proyecto en GitHub | Crear un repo externo | Guía “Proyectos externos y Git” | Existe la guía | Es un documento más entre muchos | Salida de etapa con plantilla de repo |
