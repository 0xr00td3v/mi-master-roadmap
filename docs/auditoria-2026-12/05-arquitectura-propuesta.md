# 05 · Arquitectura propuesta

## Principio

**Un contenido, tres lectores, un motor.** El contenido es Markdown con YAML estándar. Lo leen Obsidian (escribir y estudiar), Quartz (leer, navegar y publicar) y la terminal. El motor Python no tiene interfaz propia: valida, calcula y escribe Markdown.

```mermaid
flowchart TB
  subgraph Repo["Repositorio (público o privado)"]
    CO[conceptos/*.md<br/>esqueleto + lecturas]
    AR[areas/*.md<br/>55 áreas = el árbol]
    PR[programa/principal.yml]
    BI[biblioteca/*.yml + biblioteca.json CSL]
    PRAC[practica/ retos y labs]
  end
  subgraph Home["ATLAS_HOME (privado, fuera de Git)"]
    CU[cuaderno/ bóveda Obsidian]
    EV[(eventos.db)]
    CA[cache/ wikipedia, wikidata, openalex, arxiv]
    DOC[documentos/ PDF]
    IDX[(indice.db FTS5)]
  end
  M[motor/ Python estándar + PyYAML] -->|valida| CO
  M -->|genera Hoy.md, Programa.md, Cobertura.md| CU
  M -->|ingiere| CA
  M -->|indexa| IDX
  CU -->|Entradas.md| M --> EV
  Q[Quartz] -->|lee| CO & AR & CU
  Q --> SITE[sitio estático local / Pages]
  O[Obsidian] -->|edita| CU
  O -->|lee| CO
```

## Estructura de carpetas

```text
mi-master-roadmap/                 contenido + motor
├── README.md                      una puerta: qué es, cómo arrancar
├── conceptos/                     ~200 hoy, plano: <id>.md
├── areas/                         55 notas de área (el árbol: rama → área)
├── temario/                       las 302 unidades como referencia (antes roadmap/)
├── programa/
│   ├── principal.yml              etapas, metas, salida
│   └── especializaciones/*.yml
├── practica/
│   ├── retos/                     antes aula/retos + bases F1–F7
│   └── laboratorios/
├── biblioteca/                    una ficha YAML por fuente + biblioteca.json (CSL)
├── guia/                          un manual numerado
├── motor/                         antes sistema/ + estudio.py
│   ├── atlas/{cli,modelo,grafo,programa,eventos,ingesta,validar}.py
│   └── pruebas/
├── sitio/                         configuración y componentes de Quartz (si pasa la fase 2)
└── .github/workflows/

$ATLAS_HOME (por defecto ~/.local/share/atlas)
├── cuaderno/                      bóveda Obsidian personal
│   ├── Hoy.md                     generado
│   ├── Entradas.md                tus evidencias, una por línea
│   ├── notas/  preguntas/  experimentos/  proyectos/  lecturas/
│   └── adjuntos/                  fotos de folios, capturas
├── eventos.db                     registro de eventos (SQLite)
├── indice.db                      FTS5, derivado y desechable
├── cache/                         respuestas de API con fecha y licencia
└── documentos/                    tus PDF y libros
```

**Se retiran** tras la migración (ver 12): `aula/conceptos/`, `aula/capas/*.tsv`, `campus/` (repartido entre `practica/` y `guia/`), `trabajo/` (pasa a `ATLAS_HOME/cuaderno`), `web/` (si gana Quartz) y la raíz con `Inicio.md`, `Manual de estudio.md` y los `test_*.py`.

## Esquemas de datos

### Concepto (`conceptos/puntero.md`)

YAML estándar, editable desde las Propiedades de Obsidian: listas en bloque y sin objetos anidados.

```yaml
---
id: puntero
titulo: Puntero
aliases: [punteros, pointer]
area: cs-programacion-c            # una sola área (no unidad)
temario: [cs-sdf-fundamentals]     # unidades donde aparece, opcional
requiere: [direccion, tipo, objeto]
recomienda: [array]
se_aplica_en: [cadena-c, lista-enlazada]
contrasta_con: [referencia]
wikidata: Q…                       # lo propone la ingesta, tú confirmas
lecturas:
  - fuente: beej-c
    localizador: "§5 Pointers"
  - fuente: c11
    localizador: "§6.5.6"
prueba: "¿Por qué puedes formar p+3 en un array de tres pero no leer *(p+3)?"
nivel: 1                           # 0 cotidiano … 4 investigación
estado_redaccion: revisado         # borrador | revisado
autor_esqueleto: propio            # propio | ia | importado
---
# Puntero

Dos a cuatro frases propias. Nada más largo: lo largo está en las lecturas.
```

Validación: `requiere` sin ciclos; `area` existe; cada `fuente` existe en `biblioteca/`; para entrar en el programa hacen falta `estado_redaccion: revisado`, al menos una lectura y una prueba.

### Fuente (`biblioteca/beej-c.yml`)

```yaml
id: beej-c
tipo: libro            # libro | articulo | preprint | documentacion | curso | enciclopedia
titulo: Beej's Guide to C Programming
url: https://beej.us/guide/bgc/
licencia: …            # copiada de la fuente, nunca inventada
acceso: abierto        # abierto | registro | pago | privado
identificadores: {}    # doi, arxiv, isbn, openalex
revisada_por_pares: no
verificado: 2026-12-18 # cuándo comprobaste que existe y dice lo que dices
```

### Evento (`eventos.db`)

Se conserva el modelo actual de `atlas.store()` y se añaden dos campos:

```text
id, concepto, fecha, resultado(bool), evidencia(texto),
tipo: prueba | repaso | practica,   ← nuevo
soporte: "Carpeta E1, folio 12" | ruta a foto | commit
```

### Nota del cuaderno (`cuaderno/notas/2026-12-19 punteros y arrays.md`)

```yaml
---
conceptos: ["[[puntero]]", "[[array]]"]
soporte: "Cuaderno 2, p. 14"
tipo: nota            # nota | pregunta | experimento | error | lectura
---
```

## Tecnologías

| Tecnología | Decisión | Motivo |
|---|---|---|
| Python 3.10+ (biblioteca estándar) | **Conservar** | Lo entiendes y ya funciona; sin servidor web propio si gana C |
| PyYAML | **Añadir** (única dependencia) | Frontmatter compatible con Obsidian; el analizador JSON por línea es frágil |
| SQLite | **Conservar** para eventos e índice FTS5 | Un archivo portable y robusto |
| Markdown + YAML | **Conservar** como fuente de verdad | Portable durante décadas |
| Quartz (TypeScript) | **Adoptar** si pasa la fase 2 | Lectura, grafo, búsqueda y publicación mantenidos por otros |
| JavaScript propio (`web/`) | **Retirar** si gana Quartz; si no, reducir (opción D) | Unas 2.500 líneas que mantener |
| FastAPI, Astro, Vite, React, Preact | **No** | No resuelven nada que falte; añaden capas |
| TypeScript propio | **No**, salvo componentes de Quartz | Mantenerlo a mano no compensa |

## Conservar, refactorizar, migrar, eliminar

| Componente | Acción |
|---|---|
| `sistema/motor/validar.py`, `comprobar.py`, CI | Conservar; ampliar con las reglas del esquema nuevo |
| `atlas.order()`, `atlas.store()` | Conservar |
| `atlas.states()` | Refactorizar: corregir A-01 |
| `atlas.concept()` | Reemplazar por YAML real |
| `atlas.integrate()` | Reemplazar: deja de fusionar `ideas.tsv` y las Def |
| `recursos.py` (Wikipedia, FTS5) | Conservar; mover a `motor/atlas/ingesta.py` |
| `sistema/capas.py`, `campus.py`, `talleres.py` | Migrar su contenido útil y eliminarlos |
| `web/` | Eliminar si gana C; si gana D, reducir a lector, grafo y búsqueda |
| `aula/conceptos/`, `ideas.tsv`, `unidades.tsv` | Migrar y luego eliminar, con redirecciones |
| `trabajo/` | Mover a `ATLAS_HOME/cuaderno` |
| `.obsidian/` | Dejar solo la configuración mínima compartible; los plugins personales, fuera del repo |

## Privacidad, copias y fallos

- Todo lo personal vive en `ATLAS_HOME`, fuera de Git.
- Copia de seguridad: `estudio.py respaldo` crea un `.tar.zst` con el cuaderno, `eventos.db` y la caché.
- `eventos.db` se exporta a JSON (ya existe `exportar-eventos`), de modo que siempre se puede reconstruir.
- `indice.db`, la caché y el sitio generado son **desechables**: se regeneran.
- Funciona sin conexión: Quartz local, Obsidian y la caché. La ingesta es la única parte que necesita red.
