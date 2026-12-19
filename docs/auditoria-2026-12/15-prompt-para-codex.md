# 15 · Prompt para Codex

Copia el bloque siguiente en Codex. Cubre las fases F0 y F1, que son las que desbloquean todo lo demás. F2–F6 deben pedirse por separado cuando F1 esté integrada, cada una con su sección de `12-plan-de-migracion.md` y `14-criterios-de-aceptacion.md`.

---

```text
Contexto
Repositorio: mi-master-roadmap (Atlas), rama base main @ b874008.
Lee antes de tocar nada: auditoria/01-diagnostico-real.md, 05-arquitectura-propuesta.md,
12-plan-de-migracion.md (F0 y F1) y 14-criterios-de-aceptacion.md.

Reglas generales
- Trabaja en dos ramas y dos PR separados: fix/f0-progreso-y-apuntes y feat/f1-concepto-unico.
- No borres contenido escrito a mano. Mueve con git mv para conservar el historial.
- La única dependencia nueva permitida es PyYAML. Nada de FastAPI, React, Vite, Astro ni TypeScript.
- Cada cambio de comportamiento lleva su prueba en el mismo commit.
- Antes de cada commit: python3 -W error::ResourceWarning -B sistema/comprobar.py y
  python3 estudio.py web validar deben pasar.
- Commits a nombre del autor del repositorio, sin Co-Authored-By ni menciones a asistentes de IA.
- No hagas push a main. Abre los PR para revisión.

FASE F0 · fix/f0-progreso-y-apuntes
1. sistema/atlas.py · states():
   - Guarda la fecha prevista del siguiente repaso por concepto.
   - Un evento con resultado=True avanza la etapa solo si es el primer éxito
     o si fecha >= repaso_previsto. Si llega antes, no cambia etapa ni repaso
     (equivale a práctica). Un fallo sigue reiniciando.
   - "Consolidado": al menos dos repasos válidos (en fecha) y 14 días o más entre el primero y el último.
   - Pruebas en test_atlas.py:
     a) cinco éxitos en días consecutivos -> etapa 1;
     b) éxitos los días 0, 1 y 15 -> no consolidado;
     c) éxitos los días 0, 1, 4 y 11 respetando los intervalos 1, 3 y 7 -> etapa 3.
2. Todas las conexiones sqlite3 en sistema/ y estudio.py: envolver con
   contextlib.closing(sqlite3.connect(...)) además del with de la transacción.
3. Apuntes del navegador:
   - Servidor local (sistema/sitio.py): nuevo POST /api/apuntes, mismas comprobaciones de Host
     que /api/eventos. Guarda el perfil completo en ATLAS_HOME/apuntes-web.json
     (escritura atómica: tmp + replace) y conserva las 10 últimas copias con fecha.
   - web/base.mjs save(): si hay servidor local, envía el perfil con debounce de 2 s.
   - Cuaderno web: sustituir "Solo en este navegador" por un aviso claro con un enlace a Exportar
     cuando no haya servidor local.
   - Prueba Playwright (web/navegador.py): escribir una nota, esperar 3 s y comprobar
     que existe en apuntes-web.json.
4. web/publicacion.txt: excluir todas las rutas roadmap/; añadir una prueba que falle si el
   data.json público contiene alguna página kind=unidad.
5. estudio.py web: cambiar "Markdown procesado con Quartz" por
   "Markdown analizado con remark-obsidian".
6. estudio.py progreso sin eventos: imprimir "Sin evidencias todavía. Siguiente paso: <hoy>".

FASE F1 · feat/f1-concepto-unico (después de integrar F0)
1. Nuevo motor/atlas/modelo.py:
   - load_concept(path) -> dict usando yaml.safe_load sobre el bloque entre --- y ---.
   - Esquema obligatorio: id (== nombre de archivo, [a-z][a-z0-9-]*), titulo, area,
     requiere (lista), prueba, estado_redaccion in {borrador, revisado},
     autor_esqueleto in {propio, ia, importado}.
   - Opcionales: aliases, temario, recomienda, se_aplica_en, contrasta_con, parte_de,
     wikidata, lecturas (lista de {fuente, localizador}), nivel (0–4).
   - Prohibido: objetos anidados fuera de lecturas, y las claves antiguas
     principal, relaciones, revision, origen, pagina.
2. Script motor/migraciones/m001_concepto_unico.py (idempotente, con --dry-run):
   a) Por cada conceptos/*.md: reescribir el frontmatter JSON-por-línea a YAML en bloque.
      relaciones.{k} -> clave k de primer nivel. unidad -> temario: [unidad].
      area = el área (de las 55 de roadmap/) que contiene esa unidad.
      revision heredado|borrador -> estado_redaccion: borrador; origen archivo -> autor_esqueleto: importado.
      principal -> se descarta si es id de unidad (ya queda en temario).
   b) Por cada aula/conceptos/Def · X.md: si existe conceptos/<slug(X)>.md, añadir al
      cuerpo de la ficha las secciones de la Def que no estén ya (comparación por encabezado);
      si no existe, crear la ficha con autor_esqueleto: importado y estado_redaccion: borrador.
      Sustituir el archivo Def por una redirección: frontmatter {redirect: conceptos/<slug>}.
   c) Reescribir en todo el repo [[Def · X]] y [[Def · X|y]] -> [[<slug>]] / [[<slug>|y]],
      y [[Atlas por capas#X]] -> [[<slug>]].
   d) Quitar de los cuerpos los enlaces https://es.wikipedia.org/wiki/Special:Search?... .
   e) Mover aula/capas/ideas.tsv y unidades.tsv a generado/legado/ (fuera de Git; añadir una copia
      en el PR como artefacto) y dejar de leerlos en sistema/capas.py y sistema/atlas.py.
   f) Informe final: conceptos antes y después, redirecciones creadas, enlaces reescritos,
      aislados (sin requiere ni dependientes).
3. sistema/atlas.py · integrate(): leer solo conceptos/ con modelo.load_concept; las páginas
   idea-* y Def dejan de existir como fuentes; las URL antiguas resuelven por redirect.
4. Validador (sistema/motor/validar.py): errores por esquema, por area inexistente, por fuente
   de lecturas inexistente en biblioteca/, y porque un concepto del programa esté en borrador
   o sin lecturas. Aviso (no error) por fichas aisladas.
5. Pruebas nuevas:
   - una ficha con lista YAML en bloque (formato de Obsidian) se carga bien;
   - relaciones anidadas -> error;
   - grep "Def ·" en conceptos/ guia/ practica/ -> 0;
   - el recuento de conceptos tras la migración = fichas previas + Def sin ficha.
6. Actualiza guia/Atlas 2.md con el formato nuevo y un ejemplo de ficha.

Entrega
- Dos PR con descripción, salida de las pruebas y el informe de la migración.
- No empieces F2 (Quartz) ni cambies la interfaz más allá de lo indicado en F0.
```
