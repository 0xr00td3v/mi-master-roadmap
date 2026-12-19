# Mi Master Roadmap · Atlas

Universidad personal de computación, matemáticas, física e ingeniería, de cero hacia arriba. Atlas no escribe un libro por ti: **ordena lo que hay en internet en un árbol de conceptos** y te dice qué investigar antes de qué. Tú investigas, escribes y dibujas.

- **Tres puertas en la web.** *Empezar desde cero* (doce actividades con tazas, marcas y un primer programa), *Ya sé algo* (diagnóstico de dos casos para saltar lo que dominas) y *Quiero aprender algo concreto* («¿cómo guarda una foto mi celular?», «quiero entender un Transformer»).
- **Un solo roadmap:** [`Roadmap.md`](Roadmap.md), con el inventario de [Atlas 3](docs/atlas-3/00_EMPEZAR.md): 4 niveles (ciclo básico, pregrado, maestría, doctorado), 89 módulos y 1 175 conceptos, indexados también por 9 áreas y 60 ramas. Cada concepto dice si es **lección**, **ficha de referencia** o **pendiente**; el estado real está en el [registro](docs/atlas-3/REGISTRO.md).
- **Cada concepto se abre en sus bases:** antes de la CPU, la puerta lógica; antes de la puerta, el álgebra de Boole. Las bases salen del campo `requiere` de cada ficha.
- **Obsidian es el cuaderno.** Abre esta carpeta como bóveda. En cada ficha escribes tus notas, lo que encontraste fuera (vídeos, cursos, artículos), tus diagramas y lo que hiciste en papel. Así cada página guarda el historial de cómo aprendiste.
- **La web solo presenta.** Muestra el árbol, la ficha, sus fuentes y el grafo de relaciones. No tiene editor.

## Empezar

Necesitas Python 3.10+ y, para la web, Node.js 22+ con npm.

```bash
python3 estudio.py web servir   # http://127.0.0.1:4321/ · Hoy, lecciones y Python sin conexión; se rehace al guardar en Obsidian
python3 estudio.py hoy          # un paso por cada rama activa y los repasos que tocan
python3 estudio.py programa     # el roadmap, rama por rama
python3 estudio.py listo objeto "Cuaderno 1, p. 3: distingo edición y copia"
```

Las ramas activas se eligen en la propiedad `activas` de `Roadmap.md`. Mantén dos o tres a la vez.

## Una ficha de concepto

```
conceptos/puntero.md
├─ propiedades   requiere, área, leido, estado_redaccion, autor_esqueleto…
├─ Resumen de las fuentes   (callout; si lo hizo la IA, cada frase cita [n] y lo dice)
├─ Fuentes                  lista numerada: lo que citan los resúmenes
├─ Mis notas                lo que entendiste, con tus palabras
├─ Lo que encontré          tabla: fecha · tipo · recurso · qué aporta
├─ Diagramas                Mermaid, Excalidraw o una foto de tu hoja
└─ En papel                 qué hiciste a mano y dónde está
```

Cuando termines de trabajarla, pon `leido: true`. Para demostrar que la dominas, `python3 estudio.py listo <id>` con tu evidencia.

## Tres reglas

1. **Solo cuenta la evidencia.** Un concepto pasa a *Demostrado* con una prueba superada y a *Consolidado* tras repasos en sus fechas (1, 3, 7, 14 y 30 días). Repasar antes de tiempo es práctica.
2. **Nada sin verificar se hace pasar por verificado.** Un resumen de IA solo vale si cita sus fuentes frase por frase, y se marca como IA. El texto antiguo sin fuentes queda plegado como «Texto anterior (escrito con IA, sin verificar)».
3. **Tus notas son archivos tuyos.** Viven en Markdown, en esta bóveda o en `ATLAS_HOME/cuaderno`.

## Cómo está organizado

| Ruta | Qué contiene |
|---|---|
| `Roadmap.md` | El único roadmap: niveles → módulos → conceptos |
| `atlas3/` | Inventario de Atlas 3 (`ATLAS.json`, sin editar, y su validador), `ampliaciones.json` con los cambios propios, diagnóstico y metas |
| `docs/atlas-3/` | El encargo, el mapa, la biblioteca, CS2023, arXiv y el [registro de avance](docs/atlas-3/REGISTRO.md) |
| `conceptos/` | Una ficha por concepto (propiedades + secciones de investigación) |
| `roadmap/` | Temario de referencia: 7 ramas, 55 áreas y 302 unidades (CS2023, SWEBOK, OpenStax) |
| `aula/` | Bases F1–F7, retos y paneles generados |
| `biblioteca/` | Fichas de fuentes y `biblioteca.json` (CSL) |
| `sistema/`, `estudio.py`, `web/` | El motor y el lector |
| `ATLAS_HOME` (fuera del repo) | Tu progreso (`progreso.db`), cuaderno y respaldos. Por defecto `~/.local/share/atlas` |

## Comandos útiles

```bash
python3 estudio.py web construir       # genera web/dist/index.html (un archivo, sin servidor)
python3 estudio.py respaldo            # copia comprimida de ATLAS_HOME
python3 estudio.py requisitos derivada --niveles 2
python3 estudio.py wikipedia derivada  # resumen en caché, con licencia y revisión
python3 estudio.py arxiv buscar "virtual memory" --categoria cs.OS
python3 estudio.py indices             # regenera Glosario, Índice por área y Catálogo
python3 -B sistema/comprobar.py        # pruebas y validaciones antes de integrar
```

## Más

- [Guía completa](guia/00%20%C2%B7%20Gu%C3%ADa%20completa.md) · [Atlas 2: de la pregunta a la evidencia](guia/Atlas%202.md)
- [Auditoría de diciembre de 2026](docs/auditoria-2026-12/00-indice.md)
