# 10 · Cuaderno científico

## Decisión

**El cuaderno es una bóveda de Obsidian en `ATLAS_HOME/cuaderno`**, con archivos Markdown en tu disco. Atlas no construye un editor propio. El `textarea` actual (`web/cuaderno.mjs`) se retira después de exportar lo que haya en `localStorage`.

## Por qué no construir un editor

| Opción | Qué es | Veredicto |
|---|---|---|
| **Obsidian** | Editor de Markdown local con wikilinks, LaTeX, Mermaid, plantillas, historial y plugins (Excalidraw ya está instalado en `.obsidian/plugins`) | **Elegido.** Cubre casi toda tu lista sin código propio. Los archivos siguen siendo tuyos aunque dejes Obsidian |
| CodeMirror 6 | Componente de editor para la web | Sería la base si hubiera que construir uno. Son semanas de trabajo para llegar a menos que Obsidian |
| ProseMirror o Milkdown | Edición WYSIWYG sobre un modelo de documento | Peor para Markdown puro y LaTeX; más complejo |
| Editor.js | Bloques en JSON | No es Markdown: rompe la portabilidad |
| JupyterLab | Cuadernos con código ejecutable | **Complementario**, para experimentos numéricos. El `.ipynb` se enlaza desde la nota |
| Excalidraw | Dibujo a mano alzada | Ya está como plugin de Obsidian. Para diagramas rápidos |
| Typst | Composición tipográfica | Para exportar artículos y apuntes limpios a PDF. Opcional |
| Logseq | Bosquejo por bloques | Otro paradigma; no aporta sobre Obsidian aquí |
| Zettlr | Escritura académica con citas | Bueno con Zotero; Obsidian + Citations hace lo mismo sin cambiar de herramienta |

## Pantalla dividida

En escritorio con un gestor de ventanas en mosaico, como el de tu escritorio Linux, la división ya está resuelta: **navegador con Atlas (Quartz) a la izquierda y Obsidian a la derecha**, cada uno con su ancho ajustable. Otra opción: abrir el concepto dentro de Obsidian. `conceptos/` es Markdown legible, y Obsidian lo muestra en un panel a la izquierda con tu nota a la derecha.

```text
┌──────────────────────────────┬─────────────────────────────┐
│ Atlas · Puntero (Quartz)     │ Obsidian · cuaderno         │
│                              │ notas/2026-12-19 punteros.md│
│ Valor que designa un objeto… │ conceptos: [[puntero]]      │
│                              │ soporte: Cuaderno 2, p. 14  │
│ [Citar selección] ───────────┼──▶ > «p+3 es formable…»     │
│                              │   > — [[puntero]] · Beej §5 │
│ Lecturas: Beej §5 · C11 …    │ Mi explicación:             │
│                              │ …                           │
└──────────────────────────────┴─────────────────────────────┘
```

**Citar con procedencia.** Un pequeño script en el sitio añade un botón al seleccionar texto: copia al portapapeles un bloque Markdown con la cita, el wikilink al concepto y la lectura de origen. Pegarlo en Obsidian conserva el enlace. Son unas 40 líneas, la única pieza propia del cuaderno.

## Cómo cubre la lista pedida

| Necesidad | Cómo |
|---|---|
| Markdown, LaTeX, tablas, código | Nativo en Obsidian |
| Diagramas | Mermaid nativo; Excalidraw para dibujo |
| Wikilinks a conceptos | `[[puntero]]`: la bóveda incluye `conceptos/` como carpeta enlazada de solo lectura, o se resuelve por alias |
| Referencias y citas | Plugin de citas leyendo `biblioteca/biblioteca.json` (CSL), que ya existe |
| Imágenes y capturas | `adjuntos/` |
| Experimentos, resultados, hipótesis, errores, preguntas, conclusiones | Plantillas por `tipo:` (ya hay 16 en `plantillas/`; se reducen a 6) |
| Historial | Git propio en `ATLAS_HOME/cuaderno`, o la recuperación de archivos de Obsidian |
| Guardado automático y sin pérdidas | Obsidian guarda en disco continuamente |
| Sin conexión | Sí |
| Exportar a Markdown o PDF | Ya es Markdown; PDF desde Obsidian, o Typst para lo cuidado |
| Pantalla completa | Obsidian |

## Cuaderno físico

Convención simple que el motor entiende:

```yaml
soporte: "C2-p14"          # cuaderno 2, página 14
# o "Carpeta E1 / folio 12", "Pared / 2026-12"
foto: adjuntos/C2-p14.jpg  # opcional
```

- **Cada cuaderno físico** lleva un código (C1, C2…) en la portada y páginas numeradas.
- **Una línea de evidencia** en `Entradas.md` puede citar el soporte: `- [x] puntero | 2026-12-19 | C2-p14, defendí p+3 sin apuntes`. El motor ya admite este formato con `estudio.py obsidian`.
- **Revisión semanal**: fotografía las páginas importantes y guárdalas en `adjuntos/`. El índice FTS5 indexa el nombre y la nota, no la imagen; el OCR es opcional.
- **La pared** es tu mapa conceptual propio. Una nota `Pared.md` con una foto mensual da trazabilidad sin intentar digitalizarla.

## Datos privados y portables

```text
ATLAS_HOME/cuaderno/
├── Hoy.md            generado por el motor (no editar)
├── Entradas.md       tus evidencias, una por línea
├── notas/  preguntas/  experimentos/  proyectos/  lecturas/  errores/
├── plantillas/
└── adjuntos/
```

Todo es texto plano y sin base de datos propietaria. Copias de seguridad con `estudio.py respaldo` o con Git privado.

## Migración desde `localStorage`

1. Antes de retirar el cuaderno web: botón “Exportar todo”, que ya existe en Mis apuntes, para obtener un JSON.
2. `estudio.py importar-apuntes archivo.json`, que crea una nota por artículo en `cuaderno/notas/` con `conceptos: [[id]]`.
3. Verificar el recuento: tantas notas como entradas. Solo entonces se retira el cuaderno web.
