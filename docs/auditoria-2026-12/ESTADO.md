# Estado de aplicación de la auditoría

Rama `feature/HU-atlas-consolidacion-01`, sobre `main` @ `b874008`. Cada fase es un commit con las pruebas en verde (`sistema/comprobar.py`, `estudio.py web validar` y las pruebas de navegador de `web/navegador.py`).

## Aplicado

| Hallazgo | Qué se hizo | Dónde |
|---|---|---|
| A-01 Repaso espaciado | Un éxito antes de la fecha prevista cuenta como práctica y no adelanta etapa ni consolidación. La web aplica la misma regla | `sistema/atlas.py:states`, `web/programa.mjs:summarize`, `test_atlas.py` |
| A-02 Apuntes en el navegador | Copia automática en `ATLAS_HOME/apuntes-web.json` (diez versiones) con el servidor local; `importar-apuntes` los pasa a notas de Obsidian; `respaldo` | `sistema/sitio.py:save_notes`, `web/base.mjs`, `sistema/atlas.py` |
| A-03 Dos sistemas de progreso | Las marcas manuales pasan a llamarse *marcas de lectura* (Leyendo, Releer, Con dudas, Leído) y no se presentan como dominio; el selector sale del artículo | `web/base.mjs`, `web/vistas.mjs` |
| C-01 Cinco almacenes de conceptos | `conceptos/` es la única fuente. Las 111 Def y `ideas.tsv` se fundieron en las fichas (102 Def eran idénticas y 9 estaban contenidas en su ficha). 795 enlaces reescritos | `sistema/migraciones/m001_concepto_unico.py` |
| T-01 Frontmatter y Obsidian | YAML con listas en bloque y sin objetos anidados, leído por un analizador sin dependencias | `sistema/ficha.py`, `test_ficha.py` |
| C-02 Procedencia | Campos `estado_redaccion` y `autor_esqueleto`; `lecturas` en lugar de `principal`. Las 175 fichas importadas quedan como `sin-revisar` | `conceptos/*.md` |
| C-03 Contenido delgado (parcial) | Retiradas 57 búsquedas de Wikipedia de los cuerpos; sección *Lecturas*; sin texto duplicado en los conceptos cortos | `web/vistas.mjs` |
| C-04 Áreas equivocadas | Los conceptos se asignan a un **área**; 35 corregidas (modelo, evidencia, vector, CPU, memoria…) | `conceptos/*.md` |
| C-05 Prerrequisitos | Puntero requiere dirección, tipo y array; límite y distancia pasan por los reales; aprendizaje automático requiere probabilidad, matrices y gradiente | `conceptos/*.md` |
| P-01 Programa | Aritmética, fracciones y reales en E0; datos y algoritmos (E4) antes que sistema operativo (E5); los borradores entran como tarea de verificación y ninguna etapa queda bloqueada | `rutas/principal.yml`, `sistema/atlas.py:program` |
| U-01 Diez controles | Bajo el título queda una línea (área, requisitos, estado, *Estudiar ↓*); el resto pasa a *Estudiar y fuentes* al final | `web/vistas.mjs`, `web/programa.mjs:statusLine` |
| U-02 Grafo local | En los conceptos queda un solo diagrama: el árbol de prerrequisitos (*¿Qué necesito antes?*) | `web/vistas.mjs` |
| U-04 Estados vacíos | `progreso` sin historial indica el siguiente paso | `sistema/atlas.py` |
| T-03 SQLite | Conexiones cerradas con `contextlib.closing` | `sistema/atlas.py`, `sistema/recursos.py` |
| Texto engañoso | “Procesado con Quartz” pasa a “analizado con remark-obsidian” | `web/compilar.mjs` |
| Índices | Nuevo `estudio.py indices`: `hoy` ya no regeneraba el Glosario y `validar` pedía hacerlo con `hoy` | `estudio.py` |
| Medida de línea | Texto limitado a 70 caracteres (antes, unos 90) | `web/atlas.css` |

**Fichas nuevas en borrador** (escritas con IA, pendientes de que las verifiques): dirección de memoria, tipo de dato, recursión, lista enlazada, tabla hash, complejidad asintótica.

## Pendiente, por decisión o por alcance

| Tema | Por qué no se hizo aquí | Siguiente paso |
|---|---|---|
| F2 · Experimento con Quartz | Requiere decidir entre las opciones C y D con un prototipo; no se migra el lector sin esa prueba | Rama aparte con 30 conceptos (ver 12) |
| Grafo de fuerzas y grafo global agrupado | Depende de F2 | Plugin de Quartz o d3-force en el lector actual |
| F6 · Ingesta unificada | Bandeja única, deduplicación por DOI y arXiv, Wikidata como identidad | Ver 07 |
| Revisión de contenido | Solo tú puedes marcar `revisado`: 0 de 188 fichas lo están | Empezar por las 15 del núcleo |
| Programa en tres líneas paralelas (09) | Cambia el modelo de `principal.yml` y la vista Programa | Tras unas semanas de uso con las etapas corregidas |
| T-04 Texto literal de CS2023 en Pages | Solo afecta si se publica en Pages | Antes de activar el flujo de publicación |
| Eventos con id `proyecto-e5` | La antigua etapa E5 pasó a ser E4; un registro previo con `proyecto-e5` ya no corresponde | Ninguno, salvo que tengas eventos de ese proyecto |

## Segunda fase · lector de investigación (rama `feature/HU-atlas-lector-02`)

| Cambio | Dónde |
|---|---|
| Un solo roadmap, `Roadmap.md`: Nivel 1 · Ciclo básico con 12 ramas; niveles 2–4 por construir. `hoy` da un paso por rama activa | `Roadmap.md`, `sistema/atlas.py` (`read_roadmap`, `panel`) |
| Ficha de investigación: Resumen de las fuentes, Fuentes numeradas, Mis notas, Lo que encontré, Diagramas, En papel; el texto anterior sin fuentes queda plegado y marcado | `sistema/migraciones/m002_ficha_de_investigacion.py` |
| 27 resúmenes de IA con cita por frase (Wikipedia en español, CC BY-SA) para las ramas Pensar con precisión, Números y álgebra y Programación en C | `conceptos/` |
| Web de solo lectura: árbol del roadmap con bases anidadas, ficha tipo enciclopedia, grafo de fuerzas local y global, búsqueda y vistas previas. Sin editor ni escritura al servidor; 1,4 MB en lugar de 8,2 MB | `web/app.mjs`, `web/grafo.mjs`, `web/atlas.css`, `sistema/lector.py`, `sistema/sitio.py` |

Pendiente: resúmenes citados del resto del Ciclo básico (Objeto, Identidad, Propiedad, Evidencia, Modelo, Cadena de C, Comportamiento indefinido y las ramas de geometría, discretas, cálculo, probabilidad, física, máquina, algoritmos, SO y redes).
