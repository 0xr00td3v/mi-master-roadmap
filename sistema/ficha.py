"""Frontmatter de las fichas: el subconjunto de YAML que escribe Obsidian.

Admite lo que produce el panel de Propiedades: escalares (texto con o sin
comillas, números, true/false, null), listas en línea `[a, b]` y listas en
bloque con guion. No admite objetos anidados (Obsidian tampoco los edita).
Sin dependencias externas.
"""
import json
import re

ORDER = ("id", "titulo", "aliases", "area", "temario", "requiere", "recomienda", "mecanismos",
         "se_aplica_en", "contrasta_con", "parte_de", "lecturas", "problema", "mecanismo",
         "prueba", "contraste", "nucleo", "nivel", "modulo", "desarrollo", "bases_propuestas",
         "leido", "estado_redaccion", "autor_esqueleto")
LISTS = {"aliases", "temario", "requiere", "recomienda", "mecanismos", "se_aplica_en",
         "contrasta_con", "parte_de", "lecturas", "bases_propuestas"}
# Grado de desarrollo editorial (distinto del progreso de aprendizaje ○ ✓ ●):
#   pendiente  solo título, módulo y bases: falta investigar y escribir
#   ficha      ficha de referencia: resumen, fuentes, prueba
#   leccion    lección completa: entender, hacer, profundizar, evaluación y fuentes
DEVELOPMENT = ("pendiente", "ficha", "leccion")
RELATIONS = ("recomienda", "mecanismos", "se_aplica_en", "contrasta_con", "parte_de")
STATES = ("borrador", "sin-revisar", "revisado")
AUTHORS = ("propio", "ia", "importado")


def _scalar(raw, where):
    raw = raw.strip()
    if raw == "" or raw in ("null", "~"):
        return None
    if raw[0] == '"':
        try:
            return json.loads(raw)
        except json.JSONDecodeError:
            raise ValueError(f"{where}: comillas sin cerrar") from None
    if raw[0] == "'":
        if not raw.endswith("'") or len(raw) < 2:
            raise ValueError(f"{where}: comillas sin cerrar")
        return raw[1:-1].replace("''", "'")
    if raw in ("true", "false"):
        return raw == "true"
    if re.fullmatch(r"-?\d+", raw):
        return int(raw)
    if raw[0] in "{&*!|>":
        raise ValueError(f"{where}: valor no admitido ({raw[:20]})")
    return raw


def _inline_list(raw, where):
    inner = raw.strip()[1:-1].strip()
    if not inner:
        return []
    items, current, quote = [], "", None
    for ch in inner:
        if quote:
            current += ch
            if ch == quote and not current.endswith("\\" + quote):
                quote = None
        elif ch in "\"'":
            quote = ch
            current += ch
        elif ch == ",":
            items.append(current)
            current = ""
        else:
            current += ch
    items.append(current)
    return [_scalar(i, where) for i in items]


def parse(text, where="ficha"):
    """Devuelve (campos, cuerpo). El cuerpo empieza tras la segunda línea ---."""
    if not text.startswith("---\n"):
        raise ValueError(f"{where}: falta el frontmatter")
    head, sep, body = text[4:].partition("\n---\n")
    if not sep:
        raise ValueError(f"{where}: frontmatter sin cerrar")
    fields, key = {}, None
    for n, line in enumerate(head.splitlines(), 2):
        if not line.strip() or line.lstrip().startswith("#"):
            continue
        item = re.fullmatch(r"\s+- (.*)|- (.*)", line)
        if item:
            if key is None or not isinstance(fields[key], list):
                raise ValueError(f"{where}:{n}: elemento de lista sin clave")
            fields[key].append(_scalar(item.group(1) or item.group(2) or "", f"{where}:{n}"))
            continue
        if line[0].isspace():
            raise ValueError(f"{where}:{n}: los objetos anidados no se admiten")
        match = re.fullmatch(r"([A-Za-z_][\w-]*):(?: (.*))?", line)
        if not match:
            raise ValueError(f"{where}:{n}: línea no válida")
        key, raw = match.group(1), (match.group(2) or "").strip()
        if key in fields:
            raise ValueError(f"{where}: campo duplicado {key}")
        if raw.startswith("["):
            if not raw.endswith("]"):
                raise ValueError(f"{where}:{n}: lista sin cerrar")
            fields[key] = _inline_list(raw, f"{where}:{n}")
        elif raw == "":
            fields[key] = []
        else:
            fields[key] = _scalar(raw, f"{where}:{n}")
    for name in LISTS & fields.keys():
        if fields[name] is None:
            fields[name] = []
        if not isinstance(fields[name], list):
            fields[name] = [fields[name]]
    return fields, body


def _quote(value):
    if isinstance(value, bool):
        return "true" if value else "false"
    if isinstance(value, int):
        return str(value)
    if value is None:
        return "null"
    text = str(value)
    plain = (re.fullmatch(r"[^\s\"'#:\[\]{},&*!|>%@`-][^#:\[\]{},\"]*", text)
             and not text.endswith(" ") and text not in ("true", "false", "null")
             and not re.fullmatch(r"-?\d+", text))
    return text if plain else json.dumps(text, ensure_ascii=False)


def dump(fields, body):
    """Escribe el frontmatter en el formato de Obsidian: listas en bloque."""
    keys = [k for k in ORDER if k in fields] + sorted(k for k in fields if k not in ORDER)
    lines = ["---"]
    for key in keys:
        value = fields[key]
        if isinstance(value, list):
            if not value:
                lines.append(f"{key}: []")
            else:
                lines.append(f"{key}:")
                lines.extend(f"  - {_quote(v)}" for v in value)
        else:
            lines.append(f"{key}: {_quote(value)}")
    lines.append("---")
    return "\n".join(lines) + "\n" + body.lstrip("\n")


def validate(fields, body, key):
    """Errores de esquema de una ficha de conceptos/."""
    errors = []
    if fields.get("id") != key or not re.fullmatch("[a-z][a-z0-9-]*", key or ""):
        errors.append("id distinto del nombre de archivo")
    stage = fields.get("desarrollo", "ficha")
    if stage not in DEVELOPMENT:
        errors.append("desarrollo debe ser " + " | ".join(DEVELOPMENT))
    required = ("titulo",) if stage == "pendiente" else ("titulo", "prueba")
    for name in required:
        if not isinstance(fields.get(name), str) or not fields[name].strip():
            errors.append(f"falta {name}")
    if not fields.get("area") and not fields.get("modulo"):
        errors.append("falta area o modulo")
    if fields.get("estado_redaccion") not in STATES:
        errors.append("estado_redaccion debe ser " + " | ".join(STATES))
    if fields.get("autor_esqueleto") not in AUTHORS:
        errors.append("autor_esqueleto debe ser " + " | ".join(AUTHORS))
    if fields.get("autor_esqueleto") == "ia" and fields.get("estado_redaccion") == "sin-revisar":
        errors.append("un borrador de IA no puede marcarse sin-revisar: usa borrador o revisado")
    for name in LISTS:
        if not all(isinstance(v, str) and v.strip() for v in fields.get(name, [])):
            errors.append(f"{name} debe ser una lista de textos")
    for old in ("principal", "relaciones", "revision", "origen", "pagina", "unidad", "alias"):
        if old in fields:
            errors.append(f"campo antiguo {old}")
    title = fields.get("titulo") or ""
    if not body.startswith("# " + title + "\n") or not body.partition("\n")[2].strip():
        errors.append("el cuerpo debe empezar por '# titulo' y tener texto")
    if "leido" in fields and not isinstance(fields["leido"], bool):
        errors.append("leido debe ser true o false")
    return errors


def summary(body):
    """Texto del resumen (callout [!abstract]) sin citas ni marcas; vacío si está pendiente."""
    lines, inside = [], False
    for line in body.splitlines():
        if line.startswith("> [!abstract]"):
            inside = True
            continue
        if inside:
            if not line.startswith(">"):
                break
            if not line[1:].strip().startswith("*Resumen redactado con IA"):
                lines.append(line[1:].strip())
    text = " ".join(l for l in lines if l)
    if not text or text.startswith("Pendiente"):
        return ""
    text = re.sub(r"\s*\[\d+(?:[,–-]\s*\d+)*\]", "", text)
    return re.sub(r"\[\[(?:[^\]|]+\|)?([^\]]+)\]\]", r"\1", text)
