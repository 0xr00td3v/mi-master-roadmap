"""Genera Capas.pdf en A4. Requiere ReportLab y DejaVu Sans."""
from pathlib import Path
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

SHEETS = [
    ("Punto de retorno", "F1   /   Empieza con dos ejemplares de una misma edición. ¿Qué quieres contar?", [
        ("Pregunta original y punto exacto de lectura", 3),
        ("Último paso que justifico y primer supuesto que me falta", 4),
        ("Duda nº ______      Prioridad     [  ] alta      [  ] media      [  ] baja", 2),
        ("Ejemplo mínimo, fuente consultada y dibujo", 6, "blanco"),
        ("¿Ya puedo continuar? Próxima acción y deuda pendiente", 3)]),
    ("Anatomía de un concepto", "F1–F5   /   Prueba el recorrido con un número, una función, una especie o un archivo.", [
        ("Necesidad original y fuente histórica que la documenta", 3),
        ("Objeto, dominio, identidad y representación", 4),
        ("Definición propia", 5, "doble", "Ejemplo que queda fuera"),
        ("Base necesaria, ayuda opcional y mecanismo inferior", 3),
        ("Lo reconstruyo sin el nombre técnico", 3)]),
    ("Demostración matemática", "F3–F7   /   Escribe la tesis con sus cuantificadores. Marca dónde se usa cada hipótesis.", [
        ("Objetos, definiciones y supuestos", 3),
        ("Tesis y negación exacta", 2),
        ("Paso", 8, "doble", "Justificación"),
        ("Contraejemplo si retiro una hipótesis", 3),
        ("Generalización o variante sin apuntes", 2)]),
    ("Modelo y observación", "Distingue una medición física de una simulación, una deducción y una descripción.", [
        ("Fenómeno y predicciones de dos explicaciones rivales", 3),
        ("Variables, unidades, controles y resolución", 3),
        ("Ejes, escala y modelo ideal", 6, "malla"),
        ("Predicción", 3, "doble", "Observación y discrepancia"),
        ("Qué refutaría el modelo y hasta dónde puedo generalizar", 3)]),
    ("De la interfaz al mecanismo", "Dibuja una flecha por transformación. Etiqueta qué se conserva y qué se pierde.", [
        ("Pregunta observable y herramienta que suelo usar", 2),
        ("Objeto, regla, algoritmo, representación y soporte", 8, "malla"),
        ("Trabajo oculto que reconstruiré a mano", 3),
        ("Antes de ejecutar", 3, "doble", "Tras cambiar una condición"),
        ("Límite de la abstracción y decisión de diseño", 2)]),
    ("Argumento y fuentes", "Usa una afirmación concreta. Separa hechos, valores e interpretación histórica.", [
        ("Afirmación y problema al que responde", 3),
        ("Fuente primaria, autor, fecha, versión y sección", 3),
        ("Evidencia observada", 5, "doble", "Inferencia que hago"),
        ("Objeción más fuerte y personas afectadas", 4),
        ("Revisión de mi postura y razón del cambio", 3)]),
    ("Defensa y transferencia", "Cierra las fuentes. Explica la idea a otra persona y pide que cambie una condición.", [
        ("Pregunta y confianza antes del intento", 2),
        ("Explicación de memoria en tres pasos", 4),
        ("Dibujo, fórmula o traza que sostiene la explicación", 6, "blanco"),
        ("Variante que resolví y supuesto que falló", 4),
        ("Ayuda que utilicé, evidencia y fecha del próximo intento", 2)])]


def render():
    for face, suffix in (("Body", ""), ("Bold", "-Bold")):
        pdfmetrics.registerFont(TTFont(face, "DejaVuSans"+suffix+".ttf"))
    c = Canvas(str(Path(__file__).with_name("Capas.pdf")), pagesize=A4, invariant=1)
    c.setTitle("Aprender por capas · Cuaderno de investigación")
    c.setAuthor("Mi Master Roadmap")
    left, right = 51, A4[0]-35
    mid = (left+right)/2

    def label(y, text, size=10, face="Body", x=left, end=right):
        if x+pdfmetrics.stringWidth(text, face, size) > end:
            raise ValueError(text)
        c.setFont(face, size)
        c.drawString(x, y, text)

    for page, (title, lead, sections) in enumerate(SHEETS, 1):
        c.bookmarkPage(str(page))
        c.addOutlineEntry(title, str(page))
        label(801, "M   /   R      +      ESTUDIAR POR CAPAS", 9, "Bold")
        label(801, f"0{page}    /    0{len(SHEETS)}", 9, "Bold", right-55)
        c.setLineWidth(1.2)
        c.line(left, 789, right, 789)
        label(751, title, 22, "Bold")
        label(726, lead, 9)
        label(694, "FECHA   _______________        ÁREA   ____________________________       FOLIO   ______________", 9)
        y = 651
        for n, (question, count, *options) in enumerate(sections, 1):
            mode = options[0] if options else "lineas"
            label(y, f"0{n}    "+question, 10, "Bold", end=mid if mode == "doble" else right)
            top = y-10
            bottom = top-22*count
            c.setLineWidth(.35)
            if mode in ("malla", "blanco"):
                c.rect(left, bottom, right-left, top-bottom)
                if mode == "malla":
                    step = 72*5/25.4
                    for col in range(1, int((right-left)/step)+1):
                        for row in range(1, int((top-bottom)/step)+1):
                            c.circle(left+col*step, top-row*step, .54, stroke=0, fill=1)
            else:
                for r in range(1, count+1):
                    c.line(left, top-22*r, right, top-22*r)
                if mode == "doble":
                    label(y, options[1], 10, "Bold", mid+10)
                    c.line(mid, top, mid, bottom)
            y = bottom-28
        assert bottom > 60
        c.line(left, 49, right, 49)
        label(32, "MI MASTER ROADMAP      /      A4     +     ARCHIVO PERSONAL", 8)
        c.showPage()
    c.save()


if __name__ == "__main__":
    render()
