"""Extensiones del aula. Sólo la consulta explícita a Wikipedia usa Internet."""
import json
import re
import shutil
import subprocess
from collections import defaultdict
from datetime import date, timedelta
from pathlib import Path
from urllib.parse import quote, urlencode, urlsplit
from urllib.request import Request, urlopen


def register(commands):
    cmd = commands.add_parser
    wiki = cmd("wiki", help="Enlace Markdown y resumen opcional de Wikipedia")
    wiki.add_argument("termino", nargs="+")
    wiki.add_argument("--idioma", choices=("es", "en"), default="es")
    wiki.add_argument("--leer", action="store_true")
    plan = cmd("semana", help="Distribuye minutos en siete días desde hoy")
    plan.add_argument("minutos", nargs="?", default="60,60,60,60,60,90,0")
    plan.add_argument("--curso", default="")
    cmd("estadisticas")
    ses = cmd("sesion")
    ses.add_argument("tema")
    ses.add_argument("minutos", type=int)
    ses.add_argument("nota", type=int, choices=range(4))
    ses.add_argument("evidencia")
    pdf = cmd("pdf")
    pdf.add_argument("texto")
    pdf.add_argument("directorio", type=Path)
    cmd("zotero").add_argument("archivo", type=Path)
    cmd("proyecto").add_argument("destino", type=Path)


def wikipedia(term, language="es", read=False):
    term = " ".join(term.split())
    if not term:
        raise SystemExit("Escribe un término")
    base = f"https://{language}.wikipedia.org"
    url = base + "/wiki/Special:Search?search=" + quote(term, safe="")
    print(f"[{term.replace('[', '(').replace(']', ')')}]({url})")
    if not read:
        return
    params = dict(action="query", format="json", generator="search",
                  gsrsearch=term, gsrlimit=1, prop="extracts|info",
                  inprop="url", exintro=1, explaintext=1, exchars=650)
    req = Request(base + "/w/api.php?" + urlencode(params),
                  headers={"User-Agent": "MiMasterRoadmap/1.0 (educational CLI)"})
    try:
        with urlopen(req, timeout=8) as response:
            pages = json.load(response).get("query", {}).get("pages", {})
        for page in pages.values():
            print(page["title"], page["fullurl"], page.get("extract", ""), sep="\n")
        if not pages:
            print("Sin extracto. Comprueba el término en la búsqueda.")
    except (OSError, ValueError, KeyError) as exc:
        print(f"Consulta no disponible ({exc}). Usa el enlace anterior.")


def search_pdf(folder, query, normal):
    if not folder.is_dir() or not query.strip():
        raise SystemExit("Indica un texto y una carpeta existente")
    if not shutil.which("pdftotext"):
        raise SystemExit("Instala Poppler (pdftotext) para buscar en PDF")
    hits = 0
    for path in sorted(folder.resolve().rglob("*")):
        if not path.is_file() or path.suffix.lower() != ".pdf":
            continue
        try:
            result = subprocess.run(["pdftotext", "-enc", "UTF-8", str(path), "-"],
                                    capture_output=True, timeout=60, check=True)
        except (subprocess.SubprocessError, OSError) as exc:
            print("Sin procesar", path, exc)
            continue
        text = result.stdout.decode("utf8", errors="replace")
        if not text.strip():
            print("Sin texto extraíble, revisa OCR", path)
        for i, page in enumerate(text.split("\f"), 1):
            line = " ".join(page.split())
            at = normal(line).find(normal(query))
            if at >= 0:
                hits += 1
                print(f"{path.name} · p. {i} · {line[max(0,at-40):at+100]}")
    print(hits, "páginas coincidentes")


def import_zotero(path, sources, add):
    items = json.loads(path.read_text(encoding="utf-8-sig"))
    if not isinstance(items, list):
        raise SystemExit("Exporta una colección en formato CSL JSON")
    seen = {url.rstrip("/") for _, _, url in sources()}
    count = 0
    for item in items:
        if not isinstance(item, dict):
            continue
        title = re.sub(r"[\[\]\r\n#|]", " ", str(item.get("title") or "")).strip()
        url = str(item.get("URL") or "").strip()
        if not url and item.get("DOI"):
            url = "https://doi.org/" + quote(item["DOI"], safe="/")
        if not title or not url.startswith(("http://", "https://")) or re.search(r"[\s<>]", url):
            continue
        if url.rstrip("/") in seen or not urlsplit(url).hostname:
            continue
        add(title, url, "Zotero")
        seen.add(url.rstrip("/"))
        count += 1
    print(f"{count} nuevas, {len(items)-count} repetidas o sin título y enlace válidos")


def stats(log, today):
    out = defaultdict(list)
    for row in log:
        out[row["tema"]].append(row)
    total = sum(row["min"] for row in log)
    week = sum(r["min"] for r in log if 0 <= (today-date.fromisoformat(r["fecha"])).days < 7)
    print(f"Total {total/60:.2f} h · últimos 7 días {week} min · {len(log)} sesiones")
    for topic, entries in out.items():
        ok = sum(e["nota"] >= 2 for e in entries)
        weak = " · revisar base" if entries[-1]["nota"] < 2 else ""
        print(f'{topic} · {sum(e["min"] for e in entries)} min · {ok}/{len(entries)} autónomas{weak}')
    return out


def schedule(budgets, today, state, units, topics, course, exams=None, gaps=()):
    """Plan móvil. Vencimientos, dificultades y práctica nueva comparten el presupuesto."""
    new = [k for k in units if k not in state]
    due = [(v["repaso"], 15, "Repaso sin mirar · " + units[k]) for k,v in state.items()]
    due.extend((v["vence"], 10, "Prueba · python3 estudio.py examen --tema " + k + " --cantidad 1")
               for k,v in (exams or {}).items())
    due.sort()
    questions = list(gaps)
    weak = sorted((rows[-1]["nota"], topic) for topic,rows in topics.items()
                  if rows[-1]["nota"] < 2)
    for i, budget in enumerate(budgets):
        day = str(today + timedelta(days=i))
        blocks = []
        remaining = budget
        while due and due[0][0] <= day and remaining:
            _, length, label = due.pop(0)
            minutes = min(length, remaining)
            blocks.append((minutes, label))
            remaining -= minutes
        if questions and remaining >= 10:
            d = questions.pop(0)
            blocks.append((10, f'Duda #{d["id"]} · {d["tema"]}'))
            remaining -= 10
        if remaining and weak:
            _, topic = weak.pop(0)
            minutes = min(25, remaining)
            blocks.append((minutes, "Rehacer caso básico · " + topic))
            remaining -= minutes
        # Un día corto permite hacer una defensa en papel aunque se haya elegido curso.
        if new and new[0].startswith("F") and remaining >= 15:
            minutes = min(25, remaining)
            blocks.append((minutes, "En papel · " + units[new.pop(0)]))
            remaining -= minutes
        elif new:
            available = max(0, remaining - 20) if course else remaining
            if available >= 30:
                minutes = min(45, available)
                blocks.append((minutes, "Intentar · " + units[new.pop(0)]))
                remaining -= minutes
        if remaining:
            blocks.append((remaining, "Práctica y evidencia · " + (course or "Proyecto libre")))
        yield day, blocks


def write_plan(folder, plan, save):
    lines = ["# Próximos siete días", "Propuesta revisable · guarda tus notas en el diario."]
    events = ["BEGIN:VCALENDAR", "VERSION:2.0", "PRODID:-//Master Roadmap//ES"]
    from datetime import datetime, timezone
    stamp = datetime.now(timezone.utc).strftime("%Y%m%dT%H%M%SZ")
    for day, blocks in plan:
        lines.append(f"\n## {day} · {sum(n for n,_ in blocks)} min")
        if not blocks:
            lines.append("Descanso")
            continue
        lines.extend(f"- [ ] {minutes} min · {label}" for minutes,label in blocks)
        compact = day.replace("-", "")
        summary = " / ".join(f"{m} min {title}" for m,title in blocks)
        summary = re.sub(r"([,;\\])", r"\\\1", summary)
        events.extend(["BEGIN:VEVENT", f"UID:estudio-{compact}@local", "DTSTAMP:"+stamp,
                       "DTSTART;VALUE=DATE:"+compact, "SUMMARY:"+summary, "END:VEVENT"])
    events.append("END:VCALENDAR")
    md = "\n".join(lines)+"\n"
    save(folder/"Semana.md", md)
    # Plegar en límites de caracteres UTF-8, incluso con nombres de cursos largos.
    folded = []
    for line in events:
        while len(line.encode()) > 75:
            part = line.encode()[:75].decode(errors="ignore")
            folded.append(part)
            line = " " + line[len(part):]
        folded.append(line)
    save(folder/"Semana.ics", "\r\n".join(folded)+"\r\n")
    print(md, folder/"Semana.ics")


def planner(args, aula, state, units, today, save):
    folder = aula/"privado"
    folder.mkdir(exist_ok=True)
    path = folder/"sesiones.json"
    log = json.loads(path.read_text(encoding="utf8")) if path.exists() else []
    if args.cmd == "sesion":
        if not 1 <= args.minutos <= 1440 or not args.tema.strip() or not args.evidencia.strip():
            raise SystemExit("Usa entre 1 y 1440 minutos, un tema y una evidencia")
        log.append(dict(fecha=str(today), tema=" ".join(args.tema.split()),
                        min=args.minutos, nota=args.nota, evidencia=args.evidencia))
        save(path, json.dumps(log, ensure_ascii=False, indent=2)+"\n")
    topics = stats(log, today)
    from sistema import pausas
    gaps = pausas.opened(pausas.load(aula))
    if args.cmd == "estadisticas":
        print("Dudas abiertas", len(gaps), "· altas", sum(d["prioridad"] == "alta" for d in gaps))
    if args.cmd == "semana":
        if not re.fullmatch(r"\d{1,4}(,\d{1,4}){6}", args.minutos):
            raise SystemExit("Se necesitan siete cantidades de minutos separadas por comas")
        budgets = list(map(int, args.minutos.split(",")))
        if max(budgets) > 1440:
            raise SystemExit("Un día tiene 1440 minutos")
        exam_path = folder/"examen.json"
        exams = json.loads(exam_path.read_text(encoding="utf8")) if exam_path.exists() else {}
        plan = schedule(budgets, today, state, units, topics, " ".join(args.curso.split()), exams,
                        [d for d in gaps if d["prioridad"] != "baja"])
        write_plan(folder, plan, save)


def project(path, root):
    path = path.expanduser().resolve()
    if path.is_relative_to(root.resolve()) or path.exists():
        raise SystemExit("Elige una carpeta nueva fuera de la bóveda")
    if not re.fullmatch(r"[\w.-]+", path.name):
        raise SystemExit("Usa letras, números, puntos o guiones en el nombre")
    if not path.parent.is_dir() or not shutil.which("git"):
        raise SystemExit("Comprueba la carpeta padre y la instalación de Git")
    if subprocess.run(["git","rev-parse","--git-dir"], cwd=path.parent,
                      capture_output=True).returncode == 0:
        raise SystemExit("Elige una ruta fuera de otros repositorios Git")
    path.mkdir()
    subprocess.run(["git","init","-b","main"], cwd=path, check=True)
    for name, content in PROJECT_FILES.items():
        target = path/name
        target.parent.mkdir(exist_ok=True, parents=True)
        target.write_text(content.replace("@NOMBRE@",path.name), encoding="utf8")
    print("Repositorio local listo. Ejecuta make test en", path)


PROJECT_FILES = {
    "README.md": """# @NOMBRE@

Laboratorio de C17. Cuenta bytes de la entrada estándar, incluidos los saltos de línea.
Requiere un compilador de C, make y un shell POSIX.

```sh
make test
printf 'abc' | ./contador
```

La salida esperada es 3. Distingue bytes de caracteres antes de interpretar Unicode.
Consulta [arquitectura](docs/arquitectura.md) y [experimentos](docs/experimentos.md).

## Próxima entrega

Añade recuento de líneas, prueba la última línea sin salto y documenta la convención.
Antes de distribuir, revisa autoría, licencia y permisos sobre los datos.
""",
    "src/main.c": """#include <stdio.h>
#include <stdint.h>
#include <inttypes.h>

int main(void) {
    uintmax_t count = 0;
    while (getchar() != EOF) {
        if (count == UINTMAX_MAX) return 2;
        count++;
    }
    if (ferror(stdin)) return 1;
    return printf("%" PRIuMAX "\\n", count) < 0 || fflush(stdout) == EOF;
}
""",
    "Makefile": """CFLAGS ?= -std=c17 -Wall -Wextra -Werror -O2
contador: src/main.c
	$(CC) $(CFLAGS) $< -o $@

.PHONY: test
test: contador
	sh tests/check.sh
""",
    "tests/check.sh": r"""set -eu
test "$(./contador </dev/null)" = 0
test "$(printf 'abc' | ./contador)" = 3
test "$(printf 'a\000b\n' | ./contador)" = 4
echo '3 casos correctos'
""",
    ".gitignore": "/contador\n*.o\n.env\n",
    "docs/arquitectura.md": """# Flujo de datos

```mermaid
flowchart LR
  A[stdin] --> B{getchar}
  B -->|byte| C[Incrementar contador]
  C --> B
  B -->|EOF| D{ferror}
  D -->|sí| E[Salir con error]
  D -->|no| F[Imprimir total]
```

El contador ocupa espacio constante. El coste temporal crece con el número de bytes.
Si se alcanza el máximo representable antes de terminar, la salida es el código 2.
""",
    "docs/experimentos.md": """# Reproducción

Anota el commit, compilador, plataforma y orden de ejecución. Conserva datos sin procesar.

| Entrada | Predicción | Medición | Explicación |
|---|---|---|---|
| abc sin salto | 3 | | |
| ñ en UTF-8 sin salto | 2 | | |

Compara lectura individual y por bloques a igual entrada. Registra varias mediciones y límites.
""",
    "CONTRIBUTING.md": """# Cómo proponer un cambio

Abre una incidencia con el caso mínimo y el resultado esperado. Crea una rama,
añade una prueba que detecte el fallo, ejecuta make test antes y después del arreglo
y revisa git diff. Documenta compatibilidad y limitaciones.
""",
    ".github/pull_request_template.md": """## Problema y causa

## Cambio y alternativas

## Cómo reproducir y verificar

- [ ] Pruebas y documentación actualizadas
- [ ] Sin credenciales ni datos privados
""",
    ".github/workflows/test.yml": """name: Pruebas
on: [push, pull_request]
permissions:
  contents: read
jobs:
  c17:
    runs-on: ubuntu-latest
    steps:
      - uses: actions/checkout@v4
      - run: make test
"""
}
