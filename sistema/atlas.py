"""Programa, conceptos públicos y bitácora privada de Atlas."""
import hashlib
import json
import os
import re
import sqlite3
import uuid
from contextlib import closing
from datetime import date, timedelta
from pathlib import Path

ROOT = Path(__file__).resolve().parents[1]
STEPS = (1, 3, 7, 14, 30)
PILOT = ("objeto propiedad identidad conjunto relacion funcion numero operacion algebra "
         "limite derivada diferenciacion-numerica movimiento simulacion implementacion-c").split()


def home():
    folder = Path(os.environ.get("ATLAS_HOME") or Path.home()/".local/share/atlas").expanduser()
    folder.mkdir(mode=0o700, parents=True, exist_ok=True)
    return folder


def read(path):
    return json.loads(path.read_text(encoding="utf8"))


def concept(path):
    """Lee una ficha de conceptos/ y la traduce al registro interno del programa."""
    from sistema import ficha
    fields, body = ficha.parse(path.read_text(encoding="utf8"), str(path))
    key = path.stem
    errors = ficha.validate(fields, body, key)
    if errors:
        raise ValueError(f"Ficha incompleta o privada · {key} · " + "; ".join(errors))
    temario = fields.get("temario", [])
    area = fields.get("area") or ""
    card = dict(id=key, titulo=fields["titulo"], alias=fields.get("aliases", []), area=area,
                modulo=fields.get("modulo") or "", desarrollo=fields.get("desarrollo", "ficha"),
                unidad=temario[0] if temario else area, temario=temario,
                requiere=fields.get("requiere", []),
                relaciones={k: fields[k] for k in ("contrasta_con", "parte_de", "se_aplica_en") if fields.get(k)},
                recomienda=fields.get("recomienda", []), mecanismos=fields.get("mecanismos", []),
                lecturas=fields.get("lecturas", []), nucleo=bool(fields.get("nucleo")),
                principal=temario[0] if temario else area,
                prueba=fields.get("prueba") or "", contraste=fields.get("contraste") or "",
                problema=fields.get("problema") or "", mecanismo=fields.get("mecanismo") or "",
                origen=fields["autor_esqueleto"],
                revision={"sin-revisar": "heredado"}.get(fields["estado_redaccion"], fields["estado_redaccion"]),
                pagina="idea-"+key)
    return card, body.partition("\n")[2].strip()


def order(cards, goals):
    seen, active, result = set(), set(), []

    def visit(key):
        if key in active or key not in cards:
            raise ValueError(f"Ciclo o requisito desconocido · {key}")
        if key in seen:
            return
        active.add(key)
        for dep in cards[key]["requiere"]:
            visit(dep)
        active.remove(key)
        seen.add(key)
        result.append(key)
    for key in goals:
        visit(key)
    return result


def read_roadmap(path=None):
    """Roadmap.md: ## Nivel → ### Rama → líneas '- [[id]]'. Cada rama es una etapa."""
    path = path or ROOT/"Roadmap.md"
    stages, nivel = [], None
    for n, line in enumerate(path.read_text(encoding="utf8").splitlines(), 1):
        if line.startswith("## "):
            nivel = line[3:].strip()
        elif line.startswith("### "):
            if nivel is None:
                raise ValueError(f"Roadmap.md:{n}: rama sin nivel")
            stages.append(dict(nivel=nivel, etapa=line[4:].strip(), metas=[], retos=[], salida=""))
        elif stages and line.startswith("Salida:"):
            stages[-1]["salida"] = line.removeprefix("Salida:").strip()
        elif stages and line.startswith("Práctica:"):
            stages[-1]["retos"] = [x.strip() for x in line.removeprefix("Práctica:").split(",") if x.strip()]
        elif stages and line.startswith("- [["):
            m = re.fullmatch(r"- \[\[([a-z0-9-]+)(?:\|[^\]]*)?\]\]\s*", line)
            if not m:
                raise ValueError(f"Roadmap.md:{n}: usa '- [[id]]'")
            stages[-1]["metas"].append(m.group(1))
    if not stages:
        raise ValueError("Roadmap.md no tiene ramas")
    return stages


def program(cards, stages):
    order(cards, cards)
    scheduled = set()
    for stage in stages:
        stage["pasos"], stage["pendientes"], stage["verificar"], stage["investigar"] = [], [], [], []
        for k in order(cards, stage["metas"]):
            if k in scheduled:
                continue
            if cards[k].get("desarrollo") == "pendiente":
                # Sin lección todavía: es una tarea de investigación, no un paso de estudio.
                # No bloquea a quien la necesita (el estudio de la base se propone aparte).
                scheduled.add(k)
                stage["investigar"].append(k)
                continue
            if not scheduled.issuperset(cards[k]["requiere"]):
                stage["pendientes"].append(k)
                continue
            scheduled.add(k)
            stage["pasos"].append(k)
            if cards[k]["revision"] == "borrador":
                # Un borrador entra en la ruta como tarea de verificación: contrastar la ficha
                # con su lectura antes de estudiarla. Así el programa nunca queda bloqueado.
                stage["verificar"].append(k)
        stage["pasos"].extend("reto-"+r for r in stage["retos"])
    return stages


def integrate(paths, pages, names, ideas):
    cards = {}
    for path in paths:
        if path.parts[0] != "conceptos":
            continue
        c, body = concept(ROOT/path)
        k, page = c["id"], c["pagina"]
        if c["area"] and pages.get(c["area"], {}).get("kind") not in ("area", "unidad"):
            raise ValueError(f"Área inexistente · {k} · {c['area']}")
        for unit in c["temario"]:
            if pages.get(unit, {}).get("kind") != "unidad":
                raise ValueError(f"Unidad inexistente en temario · {k} · {unit}")
        if page not in pages:
            raise ValueError("Ficha sin idea · " + k)
        pages[page].update(text=body, title=c["titulo"], aliases=c["alias"],
                           path=path.as_posix(), ficha=k)
        names[path.as_posix()] = page
        names[path.stem] = page
        names["Def · " + c["titulo"]] = page
        cards[k] = c
    for key, c in cards.items():
        for group, targets in c["relaciones"].items():
            if any(t not in cards or t == key for t in targets):
                raise ValueError("Relación inválida · "+key)
    stages = program(cards, read_roadmap())
    for page, p in pages.items():
        if p["kind"] == "practica":
            key = "reto-"+(p["code"].lstrip("0"))
            p["ficha"] = key
            cards[key] = dict(id=key, titulo=p["title"], pagina=page, principal=page,
                              prueba="Resuelve la variante y registra tu defensa sin apuntes.",
                              revision="heredado", requiere=[], relaciones={})
    sequence = [k for s in stages for k in s["pasos"]]
    if len(set(sequence)) != len(sequence):
        raise ValueError("Hay una actividad repetida")
    series = read(ROOT/"rutas/especializaciones/series.json")
    for _, steps in series:
        order(cards, steps)
    for k in PILOT + [k for stage in stages for k in stage["pasos"]]:
        if k not in cards:
            raise ValueError("Falta la ficha "+k)
    return dict(fichas=cards, etapas=stages, series=series, piloto=PILOT)


def event(key, evidence, passed, day=None, uid=None):
    return dict(id=uid or uuid.uuid4().hex, concepto=key, fecha=str(day or date.today()),
                resultado=passed, evidencia=evidence.strip())


def store(cards, batch=()):
    """Transacción idempotente. La migración nunca altera el JSON de origen."""
    with closing(sqlite3.connect(home()/"progreso.db")) as conn, conn as db:
        db.execute("CREATE TABLE IF NOT EXISTS eventos (id TEXT PRIMARY KEY, dato TEXT NOT NULL)")
        db.execute("CREATE TABLE IF NOT EXISTS migraciones (nombre TEXT PRIMARY KEY)")
        old = ROOT/"aula/avance.json"
        pending = []
        if old.exists() and not db.execute("SELECT 1 FROM migraciones WHERE nombre='v1'").fetchone():
            for code, v in read(old).items():
                for i, (day, passed, proof) in enumerate(v["historial"]):
                    uid = hashlib.sha256(f"{code}/{i}/{day}/{proof}".encode()).hexdigest()
                    pending.append(event("reto-"+code, proof, passed, day, uid))
            db.execute("INSERT OR IGNORE INTO migraciones VALUES ('v1')")
        if not isinstance(batch, (tuple,list)):
            raise ValueError("Formato de eventos incorrecto")
        for e in [*pending, *batch]:
            if (not isinstance(e, dict) or set(e) != {"id","concepto","fecha","resultado","evidencia"}
                    or e["concepto"] not in cards or not re.fullmatch("[a-zA-Z0-9-]{8,80}",e["id"])
                    or type(e["resultado"]) is not bool or not isinstance(e["evidencia"],str)
                    or not 1 <= len(e["evidencia"].strip()) <= 4000
                    or e["fecha"] != date.fromisoformat(e["fecha"]).isoformat()
                    or date.fromisoformat(e["fecha"]) > date.today()):
                raise ValueError("Revisa la fecha, el concepto y la evidencia")
            raw = json.dumps(e, sort_keys=True)
            prior = db.execute("SELECT dato FROM eventos WHERE id=?", (e["id"],)).fetchone()
            if prior and prior[0] != raw:
                raise ValueError("Conflicto de identificador")
            db.execute("INSERT OR IGNORE INTO eventos VALUES (?,?)", (e["id"],raw))
        return [json.loads(r[0]) for r in db.execute("SELECT dato FROM eventos ORDER BY rowid")]


def states(events):
    """Un éxito solo avanza la etapa si llega en la fecha prevista o después.

    Los éxitos anteriores al repaso previsto cuentan como práctica: quedan en el
    historial, pero no adelantan el calendario ni la consolidación.
    """
    result = {}
    for e in sorted(events, key=lambda e:e["fecha"]):
        r = result.setdefault(e["concepto"], dict(historial=[], etapa=-1, repasos=[], practicas=0))
        day, ok = date.fromisoformat(e["fecha"]), e["resultado"]
        r["historial"].append([str(day),ok,e["evidencia"]])
        if not ok:
            r.update(etapa=-1, repasos=[], estado="En curso")
            r["repaso"] = str(day+timedelta(days=STEPS[0]))
        elif r["etapa"] < 0 or str(day) >= r["repaso"]:
            r["etapa"] = min(len(STEPS)-1, r["etapa"]+1)
            if r["etapa"]:
                r["repasos"].append(day)
            r["estado"] = ("Consolidado" if len(r["repasos"])>=2 and
                           (day-r["repasos"][0]).days >= 14 else "Demostrado")
            r["repaso"] = str(day+timedelta(days=STEPS[r["etapa"]]))
        else:
            r["practicas"] += 1
        r["ultimo"] = str(day)
    return result


def next_step(data, progress):
    due = sorted((r["repaso"],k) for k,r in progress.items() if r["repaso"]<=str(date.today()))
    if due:
        return due[0][1]
    return next((k for s in data["etapas"] for k in s["pasos"]
                 if progress.get(k,{}).get("etapa",-1)<0), None)


def active_branches(path=None):
    """Ramas elegidas en la propiedad `activas` de Roadmap.md (vacía: las tres primeras pendientes)."""
    from sistema import ficha
    fields, _ = ficha.parse((path or ROOT/"Roadmap.md").read_text(encoding="utf8"), "Roadmap.md")
    return fields.get("activas") or []


def next_steps(data, progress, ramas=3):
    """Un paso pendiente por rama activa, en el orden del roadmap."""
    steps = []
    active = active_branches()
    for stage in data["etapas"]:
        if active and stage["etapa"] not in active:
            continue
        k = next((k for k in stage["pasos"] if progress.get(k, {}).get("etapa", -1) < 0), None)
        if k:
            steps.append((stage["etapa"], k))
        if len(steps) == ramas:
            break
    return steps


def panel(data, events):
    progress = states(events)
    today = str(date.today())
    due = sorted((r["repaso"], k) for k, r in progress.items() if r["repaso"] <= today)[:3]
    steps = next_steps(data, progress)
    if not due and not steps:
        return "# Hoy\n\nRuta al día. Consulta tu calendario de repaso."

    def link(k):
        c = data["fichas"][k]
        target = data["pages"][c["pagina"]]["path"].removesuffix(".md")
        return f"[[{target}|{c['titulo']}]]"

    out = ["# Hoy", ""]
    if due:
        out += ["## Repasos", ""]
        out += [f"- {link(k)} · responde su prueba sin mirar · `python3 estudio.py listo {k.removeprefix('reto-')} \"…\"`"
                for _, k in due]
        out.append("")
    if steps:
        out += ["## Siguiente en el roadmap", ""]
        for rama, k in steps:
            c = data["fichas"][k]
            out.append(f"### {rama} · {link(k)}")
            if c.get("revision") == "borrador":
                out.append("> [!warning] Borrador sin verificar: contrástalo con sus fuentes antes de estudiarlo.")
            if c.get("problema"):
                out.append(c["problema"])
            out += [f"Prueba · {c['prueba']}",
                    f"`python3 estudio.py listo {k.removeprefix('reto-')} \"tu evidencia\"`", ""]
    return "\n".join(out).rstrip()+"\n"


NOTE_TYPES = {
    "nota": "## Qué entendí\n\n## Qué no entiendo todavía\n\n## Fuente (obra, sección, página)\n",
    "pregunta": "## Pregunta\n\n## Por qué importa\n\n## Qué probaría para responderla\n",
    "experimento": "## Hipótesis\n\n## Predicción\n\n## Montaje\n\n## Resultado\n\n## Límite de la conclusión\n",
    "error": "## Qué esperaba\n\n## Qué ocurrió\n\n## Causa\n\n## Cómo lo detecto la próxima vez\n",
    "lectura": "## Obra y sección\n\n## Idea central en mis palabras\n\n## Una objeción\n",
    "demostracion": "## Enunciado\n\n## Prueba\n\n## Paso más delicado\n",
}


def notebook_folder():
    """Bóveda personal de Obsidian en ATLAS_HOME, con carpetas y plantillas."""
    folder = home()/"cuaderno"
    for sub in ("notas", "preguntas", "experimentos", "errores", "lecturas", "proyectos", "adjuntos", "plantillas"):
        (folder/sub).mkdir(parents=True, exist_ok=True)
    for name, body in NOTE_TYPES.items():
        template = folder/"plantillas"/f"{name}.md"
        if not template.exists():
            template.write_text(f"---\ntipo: {name}\nconceptos: []\nsoporte: \nfecha: {{{{date}}}}\n---\n{body}",
                                encoding="utf8")
    return folder


def import_notes(path, data):
    """Convierte el perfil del navegador en notas Markdown. Nunca sobrescribe una nota distinta."""
    from sistema.sitio import slug
    raw = read(path)
    notes = raw.get("notes", {}) if isinstance(raw, dict) else {}
    if not isinstance(notes, dict):
        raise ValueError("El archivo no contiene apuntes")
    folder = notebook_folder()/"notas"
    created = same = 0
    for key, text in notes.items():
        if not isinstance(text, str) or not text.strip():
            continue
        page = data["pages"].get(key, {})
        title = page.get("title") or key
        card = page.get("ficha")
        concept = f'"[[{card}]]"' if card in data["fichas"] and not card.startswith(("reto-", "proyecto-")) else ""
        content = (f"---\ntipo: nota\nconceptos: [{concept}]\norigen: apuntes-web\n---\n"
                   f"# {title}\n\n{text.strip()}\n")
        target = folder/(slug(title) or "nota")
        candidate, n = target.with_suffix(".md"), 1
        while candidate.exists() and candidate.read_text(encoding="utf8") != content:
            n += 1
            candidate = target.with_name(f"{target.name}-{n}.md")
        if candidate.exists():
            same += 1
            continue
        candidate.write_text(content, encoding="utf8")
        created += 1
    print(f"{created} notas nuevas · {same} ya estaban · {folder}")
    return created


def backup():
    import tarfile
    from datetime import datetime
    base = home()
    target = base/"respaldos"/f"atlas-{datetime.now():%Y%m%d-%H%M%S}.tar.gz"
    target.parent.mkdir(exist_ok=True)
    with tarfile.open(target, "w:gz") as tar:
        for name in ("cuaderno", "progreso.db", "apuntes-web.json", "apuntes-web", "bandeja", "documentos"):
            if (base/name).exists():
                tar.add(base/name, arcname=name)
    print(target)
    return target


def execute(args, data):
    from sistema import recursos
    cards = data["fichas"]
    if args.cmd in ("indexar","consultar","wikipedia","wikidata","openalex"):
        return recursos.run(args,data)
    if args.cmd == "proponer":
        from sistema.sitio import slug
        k = slug(args.titulo)
        if (not re.fullmatch("[a-z][a-z0-9-]*",k) or k in cards or
                data["pages"].get(args.unidad,{}).get("kind") != "unidad" or
                not re.fullmatch(r"https://[^\s]+",args.fuente)):
            raise ValueError("Revisa título único, unidad y fuente HTTPS")
        from sistema import ficha
        page = data["pages"][args.unidad]
        area = page.get("parent") if page.get("kind") == "unidad" else args.unidad
        draft = dict(id=k, titulo=args.titulo, area=area, temario=[args.unidad], requiere=[],
                     lecturas=[args.fuente], prueba="Explica la idea con un caso nuevo y un caso límite.",
                     estado_redaccion="borrador", autor_esqueleto="propio")
        folder = home()/"bandeja"
        folder.mkdir(exist_ok=True)
        path = folder/(k+".md")
        with path.open("x",encoding="utf8") as out:
            out.write(ficha.dump(draft, "# "+args.titulo+"\n\nDos a cuatro frases propias. Lo largo va en las lecturas.\n"))
        return print(path)
    if args.cmd == "importar-apuntes":
        return import_notes(args.archivo or home()/"apuntes-web.json", data)
    if args.cmd == "respaldo":
        return backup()
    if args.cmd == "programa":
        for stage in data["etapas"]:
            print(stage["etapa"], "→", stage["salida"])
            print(" · ".join(stage["pasos"]))
            if stage["verificar"]:
                print("Verifica antes de estudiar (borrador) ·",", ".join(stage["verificar"]))
            if stage["pendientes"]:
                print("Bloqueado por requisitos ·",", ".join(stage["pendientes"]))
        return
    batch = []
    if args.cmd=="importar-eventos":
        batch=read(args.archivo)
    if args.cmd in ("listo","reintentar"):
        k=str(args.numero)
        if k.upper().startswith("F") and k[1:].isdigit():
            k=k.upper()
        if k.isdecimal():
            k=str(int(k))
        if k not in cards:
            k="reto-"+k
        batch.append(event(k,args.evidencia,args.cmd=="listo"))
    notebook=notebook_folder()
    if args.cmd=="obsidian":
        inbox=notebook/"Entradas.md"
        if not inbox.exists():
            inbox.write_text("# Evidencias\n\nFormato en línea nueva · - [x] concepto | AAAA-MM-DD | prueba\n"
                             "Usa la casilla vacía para un intento fallido. Conserva las líneas procesadas.\n",
                             encoding="utf8")
        for line in inbox.read_text(encoding="utf8").splitlines():
            if line.startswith("- ["):
                match=re.fullmatch(r"- \[([ xX])\] ([a-zA-Z0-9-]+) *\| *([0-9-]+) *\| *(.+)",line)
                if not match:
                    raise ValueError("Revisa la entrada de Obsidian · "+line)
                status,k,day,text=match.groups()
                batch.append(event(k,text,status.lower()=="x",day,hashlib.sha256(line.encode()).hexdigest()))
    events=store(cards,batch)
    if args.cmd=="exportar-eventos":
        return print(json.dumps(events,ensure_ascii=False,indent=2))
    progress=states(events)
    if args.cmd=="progreso":
        if not progress:
            k = next_step(data, progress)
            print("Sin evidencias todavía. Siguiente paso:",
                  data["fichas"][k]["titulo"] if k else "ruta al día",
                  f'· python3 estudio.py listo {k} "tu evidencia"' if k else "")
        for k,r in progress.items():
            extra = f' · {r["practicas"]} práctica(s) antes de fecha' if r.get("practicas") else ""
            print(k,r["estado"],"repaso",r["repaso"],"·",r["historial"][-1][2]+extra)
        return
    if args.cmd in ("semana","estadisticas","sesion"):
        from estudio import tasks, save, AULA, campus
        state={k[5:]:v for k,v in progress.items() if k.startswith("reto-")}
        campus.planner(args,AULA,state,tasks(),date.today(),save)
    text=panel(data,events)
    if args.cmd in ("hoy","repasar"):
        from sistema import pausas
        pauses = pausas.load(ROOT/"aula")
        if pauses["hilo"] or pausas.opened(pauses):
            text+="\n\n## Retomar la investigación\n\n"+pausas.context(pauses)
    if getattr(args,"privado",False):
        folder=ROOT/"aula/privado"
        folder.mkdir(exist_ok=True)
        (folder/"Mi día.md").write_text(text+"\n",encoding="utf8")

    if args.cmd=="obsidian":
        text+="\n\n## Registro\n\n"+"\n".join(f"- {k} · {r['estado']} · repasar {r['repaso']}" for k,r in progress.items())
        print(notebook)
    (notebook/"Hoy.md").write_text(text+"\n",encoding="utf8")
    print(text)
