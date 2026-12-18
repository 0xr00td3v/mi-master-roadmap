"""Cuadernillo independiente de lectura matemática. A4 monocromo."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont

for face, suffix in (("Book", ""), ("Bold", "-Bold")):
    pdfmetrics.registerFont(TTFont(face, "DejaVuSans"+suffix+".ttf"))
c = Canvas(str(Path(__file__).with_name("Articulos.pdf")), pagesize=A4, invariant=1)
c.setTitle("Del artículo al experimento · arXiv")
c.setAuthor("Mi Master Roadmap")
L, R = 53, A4[0]-35


def text(y, msg, size=10, face="Book", x=L, limit=R):
    if pdfmetrics.stringWidth(msg, face, size) > limit-x+0.1:
        raise ValueError(msg)
    c.setFont(face, size)
    c.drawString(x, y, msg)


def line(y, x=L, end=R, weight=.35):
    c.setLineWidth(weight)
    c.line(x, y, end, y)


def page(n, title, description):
    c.bookmarkPage(str(n))
    c.addOutlineEntry(title, str(n))
    text(800, "M    /    R       +       LECTURA CIENTÍFICA", 9, "Bold")
    text(800, "arXiv     /     0"+str(n), 9, "Bold", R-85)
    line(788, weight=1.3)
    text(749, title, 22, "Bold")
    text(723, description)
    line(52)
    text(33, "MASTER ROADMAP     /     INVESTIGACIÓN     +     A4", 8)
    text(33, "FOLIO   __________________", 8, "Book", R-130)


def ruled(y, title, count):
    text(y, title, 11, "Bold")
    for i in range(count):
        line(y-28-21*i)


def grid(y, count, cols, step=38):
    width = (R-L)/len(cols)
    for i, col in enumerate(cols):
        x = L+width*i
        text(y, col, 9, "Bold", x+5, x+width-3)
        if i:
            c.setLineWidth(.3)
            c.line(x, y-7, x, y-7-count*step)
    for i in range(count+1):
        line(y-7-i*step)


page(1, "Del artículo a la pregunta", "Registra una versión por ficha. Imprime las páginas 1 a 3 para cada artículo.")
ruled(686, "01    Título, autores, arXiv ID con versión, fecha y DOI", 4)
ruled(558, "02    Categoría, curso o unidad, licencia y estado de revisión", 3)
ruled(448, "03    ¿Qué quiero explicar? Predicción antes de leer", 4)
ruled(316, "04    Afirmación del autor, evidencia exacta y página", 5)
ruled(154, "05    ¿Qué podría refutarla? ¿Qué necesito estudiar antes?", 3)
c.showPage()

page(2, "Anatomía de una fórmula", "Escribe el número de ecuación, la sección y la página junto a la expresión.")
ruled(682, "01    Reconstruye la expresión de memoria y contrasta cada signo", 4)
text(553, "02    Diccionario de símbolos", 11, "Bold")
grid(525, 5, ["Símbolo", "Significado", "Unidad / dimensión", "Dominio"])
ruled(285, "03    Sustitución con datos pequeños y resultado esperado", 5)
ruled(135, "04    Caso límite o hipótesis que puede fallar", 2)
c.showPage()

page(3, "De la figura al experimento", "Distingue una réplica del artículo de una simulación propia o un ejemplo ilustrativo.")
ruled(685, "01    Figura, datos, versión del código, comando y semilla", 3)
ruled(578, "02    Línea base, métrica, tolerancia y control fijados de antemano", 3)
grid(465, 5, ["Condición", "Predicción", "Medición", "Diferencia", "Unidad"])
ruled(230, "03    Desviaciones del protocolo e incertidumbre", 3)
ruled(127, "04    Conclusión que puedo defender y siguiente variante", 2)
c.showPage()

page(4, "Atención en dos posiciones", "Vaswani y colaboradores   /   Attention Is All You Need   /   arXiv 1706.03762v1")
text(687, "01    Una consulta, dos claves y dos valores", 11, "Bold")
text(664, "Busca la ecuación (1) de la sección 3.2.1. Este ejemplo usa datos inventados.")
text(641, "q = (1, 1)        k₁ = (0, 0)        k₂ = (1, 1)        v₁ = 2        v₂ = 8        d = 2", 12)
line(622)
text(586, "sᵢ = (q · kᵢ) / √d       pᵢ = exp(sᵢ) / Σⱼ exp(sⱼ)       y = Σᵢ pᵢ vᵢ", 14, "Book", L+10)
line(564)
ruled(534, "02    Predice qué clave recibirá mayor peso y acota la salida", 2)
text(437, "03    Compara las condiciones", 11, "Bold")
text(417, "En la tercera fila usa dos claves idénticas. Mantén los valores originales.")
grid(382, 3, ["Condición", "s₁", "s₂", "p₁", "p₂", "Salida y"], 47)
for i, label in enumerate(("Con raíz", "Sin raíz", "Iguales")):
    text(347-i*47, label, 9, "Book", L+5)
ruled(194, "04    ¿Qué cambia al intercambiar solo los valores? Justifica", 3)
text(79, "Contrasta tus resultados en la página 5 después de registrar la predicción.", 9)
c.showPage()

page(5, "Contraste y defensa", "Usa esta página solo después de intentar la hoja 4. Las cifras están redondeadas.")
text(677, "01    Resultados", 11, "Bold")
grid(646, 3, ["Condición", "s₁", "s₂", "p₁", "p₂", "Salida y"], 38)
for i, row in enumerate((("Con raíz", "0", "1,4142", "0,1956", "0,8044", "6,8266"),
                         ("Sin raíz", "0", "2", "0,1192", "0,8808", "7,2848"),
                         ("Iguales", "0", "0", "0,5000", "0,5000", "5,0000"))):
    for j, value in enumerate(row):
        text(616-38*i, value, 10, "Book", L+5+j*(R-L)/6)
text(501, "En la última fila ambas claves son (0, 0). Cualquier par de claves idénticas")
text(482, "produce pesos iguales. La salida queda entre 2 y 8 porque los pesos son")
text(463, "positivos y suman uno. Invertir solo los valores conserva los pesos y cambia")
text(444, "la primera salida a 3,1734. Invertir también las claves conserva la mezcla.")
text(403, "02    ¿Por qué dividir por la raíz?", 11, "Bold")
text(378, "Si los productos de componentes son independientes y cada uno tiene")
text(359, "varianza uno, la suma tiene varianza d. Su desviación típica es √d. Dividir")
text(340, "por esa cantidad mantiene la escala de las puntuaciones en ese modelo.")
text(321, "Dos claves inventadas no bastan para validar los supuestos del artículo.")
ruled(277, "03    Dibuja el cálculo sin mirar. ¿Dónde se mezclan los valores?", 5)
text(100, "En la bóveda abre «Del PDF a la ecuación» para comprobar el resultado con Python.", 9)
text(79, "Fuente para contrastar    /    https://arxiv.org/abs/1706.03762v1", 9)
c.linkURL("https://arxiv.org/abs/1706.03762v1", (L, 70, R, 92), relative=0)
c.showPage()
c.save()
