"""Genera preguntas y soluciones con paginación idéntica e índice de materias."""
import sys
from pathlib import Path
from math import ceil
from reportlab.lib.pagesizes import A4
from reportlab.lib.utils import simpleSplit
from reportlab.pdfbase import pdfmetrics
from reportlab.pdfbase.ttfonts import TTFont
from reportlab.pdfgen.canvas import Canvas

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
sys.path.insert(0,str(ROOT))
from sistema.motor import roadmap
from sistema.examen import bank

WIDTH, HEIGHT = A4
LEFT, RIGHT = 48, WIDTH - 35
SLOTS = 6


def write(text, y, x=LEFT, font="Regular", size=10, width=None):
    width = width or RIGHT - x
    while pdfmetrics.stringWidth(text, font, size) > width and size > 7:
        size -= .25
    if pdfmetrics.stringWidth(text, font, size) > width:
        raise ValueError(text)
    c.setFont(font,size)
    c.drawString(x,y,text)


def header(page):
    write("MASTER ROADMAP    /    "+title.upper(), HEIGHT-44, font="Bold",size=9)
    write(f"{page:02}  /  {pages:02}", HEIGHT-44, RIGHT-50)
    c.setLineWidth(.85)
    c.line(LEFT,HEIGHT-54,RIGHT,HEIGHT-54)
    write("Volver al índice", 29, size=8)
    c.linkRect("", "index",(LEFT,20,LEFT+110,40),relative=0,thickness=0)
    write("Práctica personal    ·    A4    /    "+title, 29, RIGHT-192, size=8)


def index():
    c.bookmarkPage("index")
    c.addOutlineEntry("Índice", "index")
    header(1)
    write(title, 746, font="Bold",size=24)
    write(f"{len(units)} unidades. Usa la misma página y el mismo número en ambos cuadernos.",720)
    write("Haz una predicción, justifícala y prueba una variante antes de corregir.",701)
    for i,(label,a,b) in enumerate(areas):
        y = 672 - i*11.3
        start, end = a//SLOTS+2,b//SLOTS+2
        write(f"{a+1:03}" if a == b else f"{a+1:03}–{b+1:03}",y,size=8)
        write(label,y,LEFT+68,size=8.5)
        write(str(start) if start==end else f"{start}–{end}", y, RIGHT-40, font="Bold",size=8)
        c.linkRect("", f"p{start}", (LEFT,y-2,RIGHT,y+9),relative=0,thickness=0)
    c.showPage()


def sheet(start):
    page = start//SLOTS+2
    header(page)
    c.bookmarkPage(f"p{page}")
    c.addOutlineEntry(f"{start+1:03} · "+units[start]["titulo"],f"p{page}")
    write("Fecha _____________________          Nombre o folio __________________________",765,size=9)
    for j,unit in enumerate(units[start:start+SLOTS]):
        y = 730-j*115
        label = f"{start+j+1:03}     {unit['codigo']}    /    {unit['titulo']}"
        write(label,y,font="Bold",size=10)
        text = questions[unit["id"]][side]
        rows = simpleSplit(text,"Regular",10,RIGHT-LEFT)
        if len(rows)>4:
            raise ValueError(text)
        for k,line in enumerate(rows):
            write(line,y-19-k*14)
        c.setLineWidth(.3)
        if not side:
            for yy in (y-68,y-85,y-102):
                c.line(LEFT,yy,RIGHT,yy)
        else:
            write("Autonomía      0    /    1    /    2    /    3                 Próximo intento __________________",y-83,size=8)
            c.line(LEFT,y-96,RIGHT,y-96)
    c.showPage()


if __name__=="__main__":
    for name, suffix in (("Regular",""),("Bold","-Bold")):
        pdfmetrics.registerFont(TTFont(name,"DejaVuSans"+suffix+".ttf"))
    nodes,_=roadmap.scan(ROOT)
    questions=bank(nodes)
    units,areas=[],[]
    for n in nodes.values():
        if n["tipo"]=="area" and n["hijos"]:
            start=len(units)
            units.extend(n["hijos"])
            areas.append((n["titulo"],start,len(units)-1))
    pages=1+ceil(len(units)/SLOTS)
    if len(areas)>55:
        raise SystemExit("Amplía el índice antes de añadir más áreas")
    for side,title in enumerate(("Preguntas","Contrastes")):
        c=Canvas(str(HERE/(title+".pdf")),pagesize=A4,invariant=1)
        c.setTitle("Master Roadmap · "+title)
        index()
        for start in range(0,len(units),SLOTS):
            sheet(start)
        c.save()
