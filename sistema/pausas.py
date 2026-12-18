"""Registro privado de preguntas anidadas y dudas retomables."""
import json
from datetime import date

PRIORIDADES = ("alta", "media", "baja")
COMANDOS = {"bloqueo", "gap", "deudas", "resolver", "retomar"}


def register(commands):
    cmd = commands.add_parser
    block = cmd("bloqueo", help="Guardar la pregunta y el punto de retorno")
    block.add_argument("tema")
    block.add_argument("--punto", default="", help="Página, minuto, archivo o paso exacto")
    block.add_argument("--pregunta", default="")
    gap = cmd("gap", help="Anotar una duda dentro o fuera de un bloqueo")
    gap.add_argument("tema")
    gap.add_argument("--prioridad", choices=PRIORIDADES, default="media")
    gap.add_argument("--pregunta", default="")
    cmd("deudas", help="Consultar dudas abiertas").add_argument("--todas", action="store_true")
    done = cmd("resolver", help="Cerrar una duda dejando evidencia")
    done.add_argument("numero", type=int)
    done.add_argument("evidencia")
    cmd("retomar", help="Recuperar el punto exacto de lectura").add_argument(
        "--cerrar", metavar="EVIDENCIA", help="Cerrar solo el último bloqueo y volver al anterior")


def load(aula):
    path = aula/"privado/pausas.json"
    if not path.exists():
        return {"hilo": [], "bloqueos": [], "dudas": []}
    try:
        data = json.loads(path.read_text(encoding="utf8"))
        if all(isinstance(data[k], list) for k in ("hilo", "bloqueos", "dudas")):
            return data
    except (KeyError, TypeError, ValueError):
        pass
    raise SystemExit(f"No se pudo leer {path}. Revisa tu copia privada antes de continuar.")


def opened(data):
    return sorted((d for d in data["dudas"] if not d.get("evidencia")),
                  key=lambda d: PRIORIDADES.index(d["prioridad"]))


def context(data):
    if not data["hilo"]:
        return "Sin bloqueo activo. Revisa las dudas con deudas."
    stack = [data["bloqueos"][i-1] for i in data["hilo"]]
    b = stack[-1]
    lines = [" → ".join(x["tema"] for x in stack),
             "Vuelve a " + (b["punto"] or b["tema"])]
    if b["pregunta"]:
        lines.append("Pregunta · " + b["pregunta"])
    for d in opened(data):
        if d["origen"] == b["id"]:
            lines.append(f'#{d["id"]} · {d["prioridad"]} · {d["tema"]} {d["pregunta"]}'.strip())
    return "\n".join(lines)


def required(text):
    value = " ".join(text.split())
    if not value:
        raise SystemExit("Escribe una pregunta, concepto o evidencia.")
    return value


def run(a, aula, save):
    data = load(aula)
    stack, blocks, debts = data["hilo"], data["bloqueos"], data["dudas"]
    today = date.today().isoformat()
    if a.cmd == "deudas":
        for d in debts if a.todas else opened(data):
            origin = blocks[d["origen"]-1] if d["origen"] else None
            print(f'#{d["id"]} · {d["fecha"]} · {d["prioridad"]} · {d["tema"]}', d["pregunta"])
            if origin:
                print("  Origen ·", origin["tema"], origin["punto"], origin["pregunta"])
            if d.get("evidencia"):
                print("  Resuelta ·", d["cierre"], d["evidencia"])
        print(len(opened(data)), "dudas abiertas")
        return
    if a.cmd in ("bloqueo", "gap"):
        item = dict(tema=required(a.tema), pregunta=" ".join(a.pregunta.split()),
                    fecha=today, origen=stack[-1] if stack else None)
        if a.cmd == "bloqueo":
            item.update(id=len(blocks)+1, punto=" ".join(a.punto.split()))
            blocks.append(item)
            stack.append(item["id"])
        else:
            item.update(id=len(debts)+1, prioridad=a.prioridad)
            debts.append(item)
    elif a.cmd == "resolver":
        if not 1 <= a.numero <= len(debts):
            raise SystemExit("Ese número de duda no existe.")
        item = debts[a.numero-1]
        if item.get("evidencia"):
            raise SystemExit("Duda ya resuelta. Se conserva la evidencia anterior.")
        item.update(evidencia=required(a.evidencia), cierre=today)
    elif a.cerrar is None:
        print(context(data))
        return
    else:
        if not stack:
            raise SystemExit("Sin bloqueo activo.")
        item = blocks[stack[-1]-1]
        item.update(evidencia=required(a.cerrar), cierre=today)
        stack.pop()

    path = aula/"privado/pausas.json"
    path.parent.mkdir(exist_ok=True)
    save(path, json.dumps(data, ensure_ascii=False, indent=2)+"\n")
    if a.cmd == "gap":
        print(f'Duda #{item["id"]} · {item["tema"]} · {item["prioridad"]}')
    elif a.cmd == "resolver":
        print("Duda resuelta ·", item["tema"])
    elif a.cmd == "retomar":
        print("Cerrado ·", item["tema"], "·", item["punto"])
        print("Las dudas no resueltas siguen en deudas.")
    print(context(data))
