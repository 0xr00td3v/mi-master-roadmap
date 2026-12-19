# Mi Master Roadmap · Atlas

Universidad personal de computación, matemáticas, física e ingeniería. Atlas no intenta escribir un libro: dice **qué estudiar, en qué orden, qué leer y cómo demostrar que lo entendiste**. La profundidad está en las lecturas ancla (libros, cursos, artículos) y tu síntesis va en tu cuaderno.

## Empezar

Necesitas Python 3.10+ y, para la web, Node.js 22+ con npm.

```bash
python3 estudio.py web          # lector local en http://127.0.0.1:4321/
python3 estudio.py hoy          # qué toca hoy: repasos vencidos y siguiente paso
python3 estudio.py programa     # la ruta principal, etapa por etapa
python3 estudio.py listo objeto "Cuaderno 1, p. 3: distingo edición y copia"
```

La primera vez empieza por **Objeto**: veinte minutos y dos hojas de papel ([F1](aula/bases/F1%20%C2%B7%20Objeto%20e%20identidad.md)).

## Cómo está organizado

| Carpeta | Qué contiene |
|---|---|
| `conceptos/` | **Una ficha por concepto** (Markdown con propiedades de Obsidian): definición breve, requisitos, lecturas ancla y una prueba |
| `rutas/principal.yml` | Las etapas E0–E7; el orden de cada etapa lo calcula el motor a partir de `requiere` |
| `roadmap/` | El temario de referencia: 7 ramas, 55 áreas y 302 unidades (CS2023, SWEBOK, OpenStax, propias) |
| `aula/` | Bases F1–F7, retos y paneles generados |
| `biblioteca/` | Fichas de fuentes y `biblioteca.json` (CSL) |
| `guia/` | El manual, por capítulos |
| `sistema/`, `estudio.py`, `web/` | El motor y el lector |
| `ATLAS_HOME` (fuera del repo) | Lo tuyo: evidencias, cuaderno de Obsidian, apuntes, PDF y caché. Por defecto `~/.local/share/atlas` |

## Tres reglas

1. **Solo cuenta la evidencia.** Un concepto pasa a *Demostrado* con una prueba superada y a *Consolidado* tras repasos en sus fechas (1, 3, 7, 14 y 30 días). Repasar antes de tiempo es práctica: no adelanta el calendario.
2. **Nada sin verificar se hace pasar por verificado.** Cada ficha dice quién la escribió (`autor_esqueleto`) y si la contrastaste (`estado_redaccion`). Un borrador aparece en la ruta como tarea de verificación.
3. **Tus notas son archivos tuyos.** El cuaderno es una bóveda de Obsidian en `ATLAS_HOME/cuaderno`.

## Comandos útiles

```bash
python3 estudio.py obsidian            # prepara la bóveda y sincroniza Entradas.md
python3 estudio.py importar-apuntes    # pasa los apuntes del navegador al cuaderno
python3 estudio.py respaldo            # copia comprimida de ATLAS_HOME
python3 estudio.py requisitos derivada --niveles 2
python3 estudio.py definir puntero
python3 estudio.py wikipedia derivada  # resumen en caché, con licencia y revisión
python3 estudio.py arxiv buscar "virtual memory" --categoria cs.OS
python3 estudio.py indices             # regenera Glosario, Índice por área y Catálogo
python3 -B sistema/comprobar.py        # pruebas y validaciones antes de integrar
```

## Más

- [Guía completa](guia/00%20%C2%B7%20Gu%C3%ADa%20completa.md) · [Atlas 2: de la pregunta a la evidencia](guia/Atlas%202.md)
- [Auditoría de diciembre de 2026 y estado de su aplicación](docs/auditoria-2026-12/00-indice.md)
- Abre esta carpeta como bóveda de Obsidian para leer las fichas y seguir los enlaces.
