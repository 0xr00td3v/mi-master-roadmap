# 12 · Plan de migración

Plan por fases. Atlas sigue funcionando en cada una: no se borra nada hasta que la pieza nueva tenga paridad comprobada. Cada fase es una rama y un PR, revisable y reversible con `git revert`.

Las estimaciones suponen una persona con un asistente de código y son **orientativas**.

```mermaid
gantt
  dateFormat  X
  axisFormat %s
  section Base
  F0 Correcciones P0          :f0, 0, 3
  F1 Concepto único (YAML)    :f1, after f0, 10
  section Decisión
  F2 Experimento Quartz       :f2, after f1, 3
  section Experiencia
  F3 Cuaderno en Obsidian     :f3, after f1, 5
  F4 Lector nuevo             :f4, after f2, 15
  section Contenido
  F5 Programa por líneas      :f5, after f1, 10
  F6 Ingesta y cobertura      :f6, after f4, 10
```

*(Unidades: días de trabajo.)*

## F0 · Correcciones P0 (2–3 días)

- **Objetivo:** que el progreso diga la verdad y que ningún apunte se pierda.
- **Problema que resuelve:** A-01, A-02 (de forma provisional) y T-03.
- **Archivos afectados:** `sistema/atlas.py` (`states`, `store`), `web/programa.mjs`, `web/base.mjs`, `test_atlas.py`.
- **Cambios:**
  1. `states()` cuenta un repaso solo si `fecha >= repaso_previsto`; si no, el evento queda como práctica.
  2. Aviso permanente en el cuaderno web: “Tus apuntes están solo en este navegador · Exportar”. Además, exportación automática a `ATLAS_HOME/apuntes-web.json` vía `POST /api/apuntes` cuando se usa el servidor local.
  3. `contextlib.closing` en todas las conexiones SQLite.
- **Datos que migrar:** ninguno; los eventos se recalculan.
- **Pruebas:** secuencias de A-01; Playwright escribe una nota y aparece en `apuntes-web.json`.
- **Criterio de aceptación:** cinco éxitos en días seguidos dan etapa 1; cero `ResourceWarning` en las pruebas.
- **Reversión:** revertir el PR.
- **Resultado visible:** el estado “Consolidado” deja de aparecer por insistir varios días.

## F1 · Concepto único (1–2 semanas)

- **Objetivo:** una sola fuente por concepto, en YAML compatible con Obsidian.
- **Problema que resuelve:** C-01, C-02 (esquema), C-04 y T-01.
- **Archivos afectados:** `conceptos/*.md`, `aula/conceptos/*`, `aula/capas/*.tsv`, `sistema/atlas.py` (`concept`, `integrate`), `sistema/capas.py`, `web/publicacion.txt`, nuevo `motor/atlas/modelo.py`, nuevo `biblioteca/*.yml`.
- **Dependencias:** PyYAML.
- **Cambios:**
  1. Script `migrar_conceptos.py`. Pasa de JSON por línea a YAML en bloque. Funde `aula/conceptos/Def · X.md` en `conceptos/x.md` cuando el texto aporta, y crea `conceptos/x.md` para las 111 Def que no tienen ficha. Reescribe los 70 cuerpos con `[[Def · X|y]]` → `[[x|y]]`. Aplana `relaciones` en claves de primer nivel. Cambia `unidad` por `area` (las 55 áreas) y conserva `temario: [unidad]`.
  2. Los archivos Def pasan a ser **redirecciones** con `redirect: conceptos/x` durante una versión; después se eliminan.
  3. `ideas.tsv` y `unidades.tsv`: sus columnas `problema`, `mecanismo`, `prueba` y `contraste` ya están en las fichas. Se archivan en `generado/legado/` y se dejan de leer.
  4. `principal` se sustituye por `lecturas: [{fuente, localizador}]`. Las 98 búsquedas de Wikipedia se eliminan del cuerpo; Wikipedia pasa a ser la capa 3 automática.
  5. `revision: heredado` se convierte en `estado_redaccion: borrador` para las 175 fichas importadas. Solo las 15 del núcleo se revisan a mano en esta fase.
- **Pruebas:** el validador rechaza listas en una línea mal formadas, objetos anidados y fuentes inexistentes. Todos los wikilinks antiguos resuelven. El recuento de conceptos coincide antes y después.
- **Criterio de aceptación:** existe un único archivo por concepto; `grep -r "Def ·" conceptos/` devuelve 0; abrir y guardar una ficha en las Propiedades de Obsidian no rompe el build.
- **Reversión:** el script es idempotente y conserva una copia en `generado/legado/`; basta con revertir el PR.
- **Resultado visible:** la búsqueda deja de mostrar duplicados; cada concepto tiene una sola página.

## F2 · Experimento con Quartz (2–3 días)

- **Objetivo:** decidir entre las opciones C y D (ver 04) con evidencia.
- **Archivos afectados:** solo una carpeta nueva `sitio/` en una rama de experimento.
- **Cambios:** Quartz v5 con 30 conceptos de F1, sus áreas, el grafo local, la búsqueda, una figura interactiva portada (la tangente) y la pila “Volver”.
- **Criterios para continuar con Quartz (todos):**
  - Wikilinks y alias resuelven sin cambiar el contenido.
  - La figura interactiva funciona como componente o bloque HTML en menos de un día de trabajo.
  - Construcción completa por debajo de 30 s.
  - El frontmatter YAML de F1 se lee tal cual.
- **Si algún criterio falla:** opción D, que mantiene `web/`, pero con una página por artículo, Flexsearch y un grafo con d3-force.
- **Reversión:** borrar la rama.

## F3 · Cuaderno en Obsidian (3–5 días)

- **Objetivo:** apuntes en archivos tuyos (A-02 definitivo).
- **Archivos afectados:** `sistema/atlas.py` (comando `obsidian`), nuevos `importar-apuntes` y `respaldo`, `plantillas/`, `web/cuaderno.mjs` (se retira al final).
- **Cambios:** la bóveda vive en `ATLAS_HOME/cuaderno`; `importar-apuntes` desde el JSON de `localStorage`; seis plantillas por tipo; el botón “Citar selección” en el lector; “Mis notas (n)” en cada artículo, leyendo la bóveda.
- **Datos que migrar:** el JSON de apuntes de cada navegador usado.
- **Criterio de aceptación:** recuento de notas igual al de entradas exportadas; el cuaderno web queda en modo solo lectura y después se elimina.
- **Reversión:** el cuaderno web sigue disponible hasta el final de la fase.

## F4 · Lector nuevo (2–3 semanas)

- **Objetivo:** las cinco pantallas de 11, en Quartz (C) o en el lector reducido (D).
- **Archivos afectados:** `sitio/` o `web/`; `sistema/sitio.py`; `.github/workflows/pages.yml`; `web/publicacion.txt`.
- **Cambios:** `Hoy.md` y `Programa.md` generados por el motor; encabezado de una línea; grafo local con fuerzas; árbol pedagógico generado; fuentes al final del artículo; estados vacíos.
- **Convivencia:** el lector viejo sigue en `estudio.py web --legado` hasta tener paridad.
- **Pruebas:** Playwright con las capturas de esta auditoría como referencia; axe para el contraste; teclado.
- **Criterio de aceptación:** ver 14, secciones UI y grafo.
- **Reversión:** `--legado`.

## F5 · Programa por líneas (1–2 semanas, en paralelo con F4)

- **Objetivo:** aplicar 09 y corregir los prerrequisitos (C-05, P-01).
- **Archivos afectados:** `programa/principal.yml`, `conceptos/*` (`requiere`), `sistema/atlas.py` (`program`, `next_step`).
- **Cambios:** niveles N0–N7 con tres líneas; conceptos nuevos para los huecos (dirección, tipo, recursión, lista, hash, complejidad, probabilidad); revisión de `requiere` en los unos 60 conceptos de N0–N2.
- **Criterio de aceptación:** todas las salidas de N0–N2 se pueden alcanzar (ningún paso en borrador); el validador marca las 62 fichas aisladas como pendientes de conectar o archivar.

## F6 · Ingesta y cobertura (1–2 semanas)

- **Objetivo:** aplicar 07.
- **Archivos afectados:** `sistema/recursos.py` → `motor/atlas/ingesta.py`, `sistema/arxiv.py`, `biblioteca/`.
- **Cambios:** bandeja única; deduplicación; Wikidata como identidad; `Cobertura.md` generado y ordenado por la ruta.
- **Criterio de aceptación:** `estudio.py añadir https://arxiv.org/abs/1706.03762` crea una ficha con identificador, licencia y `revisada_por_pares: no`, y no duplica si se repite.

## Qué no se toca

Tus eventos (`progreso.db`), tus apuntes y el contenido escrito a mano: nada se elimina sin una migración con recuento verificado.
