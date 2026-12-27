"""Prueba opcional con Playwright y Chromium. Solo usa una bóveda temporal."""
import base64
import shutil
import socket
import subprocess
import sys
import tempfile
import time
import urllib.error
import urllib.request
from pathlib import Path

from playwright.sync_api import sync_playwright, expect

ROOT = Path(__file__).resolve().parents[1]
ID = '382ec476-f32b-418b-b5e6-92deef237118'
MARCA = "control-privado-7482"


def comprobar(raiz, origen):
    with sync_playwright() as pw:
        browser = pw.chromium.launch(executable_path=shutil.which("chromium"), args=["--no-sandbox"])
        page = browser.new_page(reduced_motion="reduce")
        page.set_default_timeout(12000)
        errores, solicitudes = [], []
        page.on('pageerror', lambda exc: errores.append(str(exc)))
        page.on('request', lambda r: solicitudes.append(r.url))
        respuesta = page.goto(origen + '/#/tcp')
        assert MARCA not in respuesta.text() and str(raiz) not in respuesta.text()
        page.locator('.nota').get_by_text("primera línea").wait_for()
        assert [u for u in solicitudes if '/api/notas/' in u] == [origen+'/api/notas/'+ID]
        assert page.locator('article a').first.inner_text() == 'Otro'
        page.wait_for_function('document.querySelector("article img")?.naturalWidth === 1')
        assert not page.locator("#lateral #q").count()
        assert page.locator("#accesos a").count()==5
        page.keyboard.press("Control+k")
        page.locator("#q").fill("tcp")
        page.locator("#op-1").hover()
        assert page.locator("#q").get_attribute("aria-activedescendant")=="op-1"
        page.keyboard.press("ArrowUp")
        assert page.locator("#previa h3").inner_text()=="TCP"
        page.keyboard.press("Escape")
        assert not page.locator("#paleta").is_visible()
        # Varias peticiones canceladas al volver a pintar o cambiar de ruta.
        for modo in ("noche", "oled", "claro"):
            page.select_option("#tema", modo)
        page.locator('article').get_by_text('primera línea').wait_for()
        page.wait_for_function('document.querySelector("article img")?.naturalWidth === 1')
        imagen = page.locator("article img").get_attribute("src")
        page.evaluate("window.lienzo = document.querySelector('canvas'); scrollTo(0,300)")
        f = raiz/'notas'/'prueba.md'
        destino = raiz/'notas'/'carpeta'/'renombrada.md'
        destino.parent.mkdir()
        f.rename(destino)
        destino.write_text(destino.read_text().replace("primera línea", "segunda línea"))
        pic = raiz/'recursos'/'figura.png'
        pic.write_bytes(pic.read_bytes()+b"\x00")
        inicio = time.monotonic()
        page.locator('article').get_by_text('segunda línea').wait_for()
        print(f"Guardado a vista actualizada: {time.monotonic()-inicio:.2f} s")
        assert page.evaluate("window.lienzo === document.querySelector('canvas') && scrollY > 200")
        assert page.locator('article img').get_attribute('src') != imagen
        assert 'renombrada' in page.locator('#lector a.boton').get_attribute('href')
        page.locator('#lector a').first.click()
        page.wait_for_url('**/#/-/nota?id='+ID)
        page.locator('article').get_by_text('segunda línea').wait_for()
        page.locator('article a').first.click()
        page.locator('article').get_by_text(MARCA).wait_for()
        (raiz/'notas'/'otro.md').rename(raiz/'fuera.md')
        page.get_by_text('Apunte no disponible.', exact=False).wait_for()
        assert MARCA not in page.locator("body").inner_text()
        page.goto(origen+'/#/-/apuntes')
        page.locator('#filtrar-notas').wait_for()
        assert page.locator('main li').count() == 1
        assert page.locator('.apunte-fila small').inner_text() == 'carpeta/renombrada.md'
        assert page.locator('.apuntes-estado').inner_text() == '1 apunte'
        page.locator('#filtrar-notas').fill('sin-coincidencia-7482')
        assert page.locator('.apuntes-estado').inner_text() == 'Sin coincidencias.'
        page.locator('#texto-notas').check()
        page.locator('#filtrar-notas').fill("segunda línea")
        page.locator('main li a').wait_for()
        assert not any('segunda' in u for u in solicitudes)
        page.goto(origen+'/#/udp')
        page.locator('article').get_by_text('segunda línea').wait_for()
        page.goto(origen+'/#/-/red')
        page.wait_for_timeout(500)
        page.evaluate("window.red = document.querySelector('canvas')")
        # Cambia la firma editorial en el entorno de prueba, nunca en el repositorio.
        (raiz/"relaciones").mkdir()
        (raiz/"relaciones"/"cambio.json").write_text("{}")
        destino.write_text(destino.read_text()+'\n\nNuevos datos')
        page.get_by_text("Recargar catálogo", exact=False).wait_for()
        assert page.evaluate("window.red && window.red === document.querySelector('canvas')")
        ciencia(raiz, origen, page)
        if "--laboratorio" in sys.argv:
            laboratorio(raiz, origen, page)
        navegacion_mapa(page, origen)
        aprendizaje_ui(page, origen, raiz)
        tablas_adaptables(page, origen)
        espacios_ui(page, origen, raiz)
        assert not errores, errores
        browser.close()


def pdf_prueba():
    """Dos páginas PDF sintéticas, sin dependencias ni acceso externo."""
    streams=[b"BT /F1 20 Tf 40 150 Td (Atlas prueba uno) Tj ET",b"BT /F1 20 Tf 40 150 Td (Atlas prueba dos) Tj ET"]
    objs=[b"<< /Type /Catalog /Pages 2 0 R >>",
          b"<< /Type /Pages /Kids [3 0 R 6 0 R] /Count 2 >>",
          b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 200] /Resources << /Font << /F1 5 0 R >> >> /Contents 4 0 R >>",
          b"<< /Length "+str(len(streams[0])).encode()+b" >>\nstream\n"+streams[0]+b"\nendstream",
          b"<< /Type /Font /Subtype /Type1 /BaseFont /Helvetica >>",
          b"<< /Type /Page /Parent 2 0 R /MediaBox [0 0 300 200] /Resources << /Font << /F1 5 0 R >> >> /Contents 7 0 R >>",
          b"<< /Length "+str(len(streams[1])).encode()+b" >>\nstream\n"+streams[1]+b"\nendstream"]
    pdf=b"%PDF-1.4\n";offsets=[0]
    for i,obj in enumerate(objs,1):
        offsets.append(len(pdf));pdf+=f"{i} 0 obj\n".encode()+obj+b"\nendobj\n"
    xref=len(pdf)
    pdf+=f"xref\n0 {len(offsets)}\n0000000000 65535 f \n".encode()
    pdf+=b"".join(f"{x:010d} 00000 n \n".encode() for x in offsets[1:])
    return pdf+f"trailer\n<< /Size {len(offsets)} /Root 1 0 R >>\nstartxref\n{xref}\n%%EOF\n".encode()


def espacios_ui(page, origen, raiz):
    page.route("https://es.wikipedia.org/wiki/Alfabeto",lambda r:r.fulfill(
        body='<header>Wikipedia original</header><article><h1>Alfabeto</h1><img alt="Imagen original" src="data:image/svg+xml,%3Csvg%20xmlns=%22http://www.w3.org/2000/svg%22%20width=%221%22%20height=%221%22/%3E"></article>',content_type="text/html"))
    page.route("https://es.wikipedia.org/w/api.php?**",lambda r:r.fulfill(
        json={"parse":{"title":"Alfabeto","text":'<p>Artículo de prueba <a href="/wiki/Lógica">Lógica</a></p><script>window.inseguro=true</script><img src="https://no-permitido.invalid/a" onerror="window.inseguro=true">'}},
        headers={"Access-Control-Allow-Origin":"*"}))
    page.route("https://ejemplo.invalid/lectura.pdf",lambda r:r.fulfill(
        body=pdf_prueba(),content_type="application/pdf",headers={"Access-Control-Allow-Origin":"*"}))
    page.route("https://ejemplo.invalid/web",lambda r:r.fulfill(body="<h1>Web de prueba</h1>",content_type="text/html"))
    page.goto(origen+"/#/objeto-de-estudio")
    def abrir_url(url):
        page.get_by_role("button",name="Abrir URL",exact=True).click()
        page.locator(".espacios-dialogo input").fill(url)
        page.locator(".espacios-dialogo button[type=submit]").click()
    page.locator(".espacios-menu summary").click()
    page.get_by_role("button",name="Nuevo espacio",exact=True).click()
    page.locator(".espacios-dialogo input").fill("Investigación PDF")
    page.locator(".espacios-dialogo button[type=submit]").click()
    page.wait_for_url("**/#/")
    abrir_url("https://es.wikipedia.org/wiki/Alfabeto")
    page.frame_locator(".visor iframe").get_by_text("Wikipedia original").wait_for()
    page.frame_locator(".visor iframe").get_by_alt_text("Imagen original").wait_for()
    page.get_by_role("button",name="Modo lector de Wikipedia").click()
    page.locator(".wiki-articulo").get_by_text("Artículo de prueba",exact=False).wait_for()
    assert not page.locator(".wiki-articulo script, .wiki-articulo img").count()
    assert not page.evaluate("window.inseguro")
    abrir_url("https://ejemplo.invalid/lectura.pdf")
    page.locator(".pdf-pagina canvas").wait_for()
    page.get_by_role("button",name="Página siguiente").click()
    expect(page.get_by_role("spinbutton",name="Página")).to_have_value("2")
    abrir_url("https://ejemplo.invalid/web")
    frame=page.locator(".visor iframe")
    frame.wait_for()
    assert frame.get_attribute("sandbox")=="allow-scripts allow-forms"
    assert frame.get_attribute("referrerpolicy")=="no-referrer"
    assert page.locator("#espacios [role=tab]").count()==3
    page.reload()
    page.locator(".visor iframe").wait_for()
    assert page.locator("#espacios [role=tab]").count()==3
    page.locator(".espacios-selector select").select_option("0")
    page.wait_for_url("**/#/objeto-de-estudio")
    page.locator(".espacios-selector select").select_option("1")
    page.locator(".visor iframe").wait_for()
    page.locator("#espacios [role=tab]").get_by_text("Wikipedia",exact=False).click()
    page.locator(".wiki-articulo").wait_for()
    page.locator("#espacios [role=tab]").get_by_text("lectura.pdf",exact=True).click()
    page.locator(".pdf-pagina canvas").wait_for()
    expect(page.get_by_role("spinbutton",name="Página")).to_have_value("2")
    page.route("https://ejemplo.invalid/sin-cors.pdf",lambda r:r.abort())
    page.route("**/api/pdf",lambda r:r.fulfill(body=pdf_prueba(),content_type="application/pdf"))
    abrir_url("https://ejemplo.invalid/sin-cors.pdf")
    page.locator(".pdf-pagina canvas").wait_for()
    assert page.evaluate("document.documentElement.scrollHeight <= innerHeight")
    page.unroute("**/api/pdf")
    page.unroute("https://ejemplo.invalid/sin-cors.pdf")
    page.keyboard.press("Alt+w")
    expect(page.get_by_role("tab",name="sin-cors.pdf")).to_have_count(0)
    page.goto(origen+"/#/aritmetica")
    page.locator(".tema-itinerario summary").click()
    page.locator("#pagina a[data-k='enteros-y-signos']").first.click(modifiers=["Control"])
    page.wait_for_url("**/#/enteros-y-signos")
    page.locator("#pagina a[data-k='numeros-enteros']").first.click(modifiers=["Control"])
    page.wait_for_url("**/#/numeros-enteros")
    estado=page.evaluate("JSON.parse(localStorage.getItem('atlas.espacios.v1'))")
    g=estado["grupos"][estado["activo"]]
    entero=g["pestanas"][g["activo"]]
    nivel=next(p for p in g["pestanas"] if p["id"]==entero["padre"])
    assert nivel["hash"]=="#/enteros-y-signos"
    assert next(p for p in g["pestanas"] if p["id"]==nivel["padre"])["hash"]=="#/aritmetica"
    page.locator("[data-accion=fijar]").click()
    page.locator("[data-accion=favorito]").click()
    page.keyboard.press("Alt+w")
    assert page.url.endswith("#/numeros-enteros")
    page.reload()
    expect(page.locator("[data-accion=fijar]")).to_have_attribute("aria-pressed","true")
    expect(page.locator("[data-accion=favorito]")).to_have_attribute("aria-pressed","true")
    (raiz/"notas"/"pdf-local.md").write_text("# PDF local\n\n[[recursos/lectura.pdf|PDF local]]\n")
    page.goto(origen+"/#/-/apuntes")
    page.locator(".apunte-fila").get_by_text("PDF local",exact=True).click()
    page.locator("#lector a[data-tipo='application/pdf']").click()
    page.locator(".pdf-pagina canvas").wait_for()
    assert page.locator(".visor-url").input_value().startswith("/api/recursos/")
    page.unroute("https://es.wikipedia.org/wiki/Alfabeto")
    page.unroute("https://es.wikipedia.org/w/api.php?**")
    page.unroute("https://ejemplo.invalid/lectura.pdf")
    page.unroute("https://ejemplo.invalid/web")


def tablas_adaptables(page, origen):
    """La matriz sigue el ancho del artículo, incluso con pantallas estrechas."""
    page.goto(origen+"/#/fundamentos-de-la-realidad-fisica")
    tabla=page.locator("#pagina > .tabla")
    tabla.wait_for()
    viewport=page.viewport_size
    try:
        for ancho,alto in [(1920,1080),(1440,900),(1280,800),(1101,800),(1024,768),(390,844)]:
            page.set_viewport_size({"width":ancho,"height":alto})
            dimensiones=tabla.evaluate("""el=>{
                const caja=el.getBoundingClientRect()
                const titulo=document.getElementById('subtemas-por-nivel').getBoundingClientRect()
                return {alineada:Math.abs(caja.left-titulo.left)<1 && Math.abs(caja.width-titulo.width)<1,
                    documento:document.documentElement.scrollWidth, pantalla:innerWidth,
                    interior:el.scrollWidth, visible:el.clientWidth,
                    columnas:el.querySelector('table').rows[0].cells.length,
                    celdas: Array.from(el.querySelectorAll('th,td')).every(c=>c.scrollWidth<=c.clientWidth+1)}
            }""")
            assert dimensiones["alineada"] and dimensiones["documento"]<=dimensiones["pantalla"]+1, dimensiones
            assert dimensiones["columnas"]==6 and dimensiones["celdas"], dimensiones
            if ancho==1920:
                assert dimensiones["visible"]==dimensiones["interior"]==800, dimensiones
            elif ancho==390:
                assert dimensiones["interior"]>dimensiones["visible"], dimensiones
                tabla.evaluate("el=>el.scrollLeft=el.scrollWidth")
                assert tabla.evaluate("el=>el.scrollLeft")>0
    finally:
        page.set_viewport_size(viewport)


def aprendizaje_ui(page, origen, raiz):
    page.goto(origen+"/#/tcp")
    page.locator("#lector article").wait_for()
    assert page.locator("#pagina > :nth-child(2)").get_attribute("id")=="lector"
    assert page.locator(".ruta[aria-label='Ruta del tema']").count()==0
    page.goto(origen+"/#/objeto-de-estudio")
    it=page.locator(".tema-itinerario")
    assert it.count()==1 and it.get_attribute("open") is None
    it.locator("summary").click()
    assert it.get_attribute("open") is not None
    page.goto(origen+"/#/-/aprendizaje")
    page.locator(".react-flow__node").first.wait_for()
    assert page.locator(".react-flow__node").count()==8
    assert page.locator(".react-flow__edge").count()==7
    box=page.locator(".apr-flujo-cuadrado").bounding_box()
    assert abs(box["width"]-box["height"])<2
    page.locator(".react-flow__node").nth(1).click()
    page.locator(".apr-detalle h2").get_by_text("Matemáticas necesarias").wait_for()
    page.locator(".apr-historial-nodos [data-historial=atras]").click()
    page.locator(".apr-detalle h2").filter(has_text="").wait_for()
    assert "Matemáticas necesarias" not in page.locator(".apr-detalle h2").inner_text()
    page.locator(".apr-historial-nodos [data-historial=adelante]").click()
    page.locator(".apr-detalle h2").get_by_text("Matemáticas necesarias").wait_for()
    page.goto(origen+"/#/-/aprendizaje?vista=mapa&tema=alfabeto-a01")
    page.locator(".dominio-form").wait_for()
    page.locator(".dominio-form select[name=estado]").select_option("3")
    page.locator(".dominio-form input[name=evidencia]").fill("ejercicio de prueba")
    page.get_by_role("button",name="Guardar dominio").click()
    page.locator(".apr-metrica .apr-valor").filter(has_text="60%").wait_for()
    assert (raiz/"progreso/aprendizaje.sqlite3").is_file()
    page.goto(origen+"/#/-/aprendizaje?vista=progreso")
    page.locator(".hex-dominio").wait_for()
    page.locator(".apr-historial").get_by_text("Alfabeto",exact=True).wait_for()
    assert page.locator(".hex-eje").count()==6
    page.goto(origen+"/#/-/aprendizaje?vista=repaso")
    page.locator(".apr-repasos").get_by_text("Alfabeto",exact=True).wait_for()
    page.goto(origen+"/#/-/aprendizaje?vista=campos")
    page.locator("#apr-buscar").fill("ciberseguridad")
    assert page.locator(".apr-campo-fila").first.is_visible()
    page.goto(origen+"/#/alfabeto-a01")
    page.locator(".tema-aprendizaje-titulo").get_by_text("Aplicado",exact=False).wait_for()
    page.goto(origen+"/#/tcp")
    page.locator("[data-panel=mapa]").click()
    page.locator("#relaciones [data-historial=atras]").click()
    page.wait_for_url("**/#/alfabeto-a01")
    page.locator("#relaciones [data-historial=adelante]").click()
    page.wait_for_url("**/#/tcp")
    page.goto(origen+"/#/-/mapa")
    page.locator(".mapa-ejes [data-eje=atlas-fundamentos]").click()
    assert page.locator(".mapa-lienzo").get_attribute("data-raiz")=="atlas-fundamentos"
    page.locator(".mapa-botones [data-historial=atras]").click()
    assert page.locator(".mapa-lienzo").get_attribute("data-raiz")=="ciencias-de-la-computacion"
    page.locator(".mapa-botones [data-historial=adelante]").click()
    assert page.locator(".mapa-lienzo").get_attribute("data-raiz")=="atlas-fundamentos"
    page.goto(origen+"/#/-/red?vista=local&tema=tcp")
    page.locator(".red-lista a[href*='tema=']").first.click()
    page.locator(".red-cabecera [data-historial=atras]").click()
    page.wait_for_url("**/#/-/red?vista=local&tema=tcp")



def navegacion_mapa(page, origen):
    page.goto(origen+"/#/")
    assert page.locator("h1").inner_text()=="Computación"
    assert page.locator(".lema-inicio").inner_text().startswith("La inteligencia artificial avanza y seguirá avanzando.")
    assert page.locator(".lema-inicio").inner_text().endswith("Porque la máquina cambia, pero la duda permanece.")
    assert page.locator(".seccion-inicio").count()==6
    assert page.locator(".seccion-inicio").nth(1).locator("li").count()==7
    page.locator(".seccion-inicio a[data-k='atlas-cs']").click()
    page.locator("main").get_by_role("heading",name="Temario",exact=True).wait_for()
    assert page.get_by_role("heading",name="Áreas compartidas").count()==0
    assert page.locator("main a[data-k='teoria-de-la-computacion']").count()==0
    page.goto(origen+"/#/atlas-realidad")
    page.locator("[data-panel=mapa]").click()
    assert page.locator("#relaciones .cabecera-mapa-local h4").inner_text()=="Mapa local"
    assert page.locator("#relaciones h4").first.evaluate("el=>getComputedStyle(el).borderBottomWidth")=="0px"
    assert page.locator("#relaciones .destino-mapa").count()==0
    assert page.locator("#relaciones").get_by_text("Explorar relaciones",exact=True).count()==0
    assert page.locator("#relaciones").get_by_text("Arrastra para mover",exact=False).count()==0
    page.get_by_role("button",name="Encuadrar mapa local").click()
    page.goto(origen+"/#/teoria-de-la-computacion")
    assert page.locator("main").get_by_text("Base recomendada",exact=True).count()==0
    assert page.get_by_role("heading",name="También forma parte de").count()==0
    page.locator("#lector").get_by_text("Crear mi nota en Obsidian").wait_for()
    assert page.locator("#pagina > :last-child").get_attribute("id")=="lector"
    page.goto(origen+"/#/fundamentos-filosoficos-y-matematicos")
    assert page.locator("main .en").inner_text()=="Índice anterior"
    page.goto(origen+"/#/-/mapa")
    page.locator("#mapa-buscar").wait_for()
    # El lienzo llena el espacio restante incluso si los controles cambian de fila.
    viewport=page.viewport_size
    for ancho,alto in [(1280,800),(1024,640),(390,844),(844,390)]:
        page.set_viewport_size({"width":ancho,"height":alto})
        page.wait_for_function("""() => {
            const r=document.querySelector('.mapa-lienzo').getBoundingClientRect()
            return document.documentElement.scrollHeight <= innerHeight &&
                r.bottom <= innerHeight && r.height > 100 &&
                innerHeight-r.bottom <= 16
        }""")
    page.set_viewport_size(viewport)
    assert page.locator(".rama-raiz > .fila svg").count()==6
    panel=page.locator("#panel-temario")
    page.mouse.move(800,200)
    assert panel.bounding_box()["width"]==280
    x=page.locator("#pagina").bounding_box()["x"]
    page.locator("#arbol a").first.hover()
    assert panel.bounding_box()["width"]==280
    assert page.locator("#pagina").bounding_box()["x"]==x
    assert page.locator("#arbol").evaluate("el=>el.scrollWidth <= el.clientWidth")
    page.locator("#fijar").click()
    page.mouse.move(800,200)
    assert panel.bounding_box()["width"]>280
    page.locator("#fijar").click()
    assert panel.bounding_box()["width"]==280
    ayuda=page.get_by_role("button",name="Leyenda de ramas")
    assert not page.locator("#ramas-mapa").is_visible()
    ayuda.hover()
    page.locator("#ramas-mapa").wait_for()
    assert page.locator("#ramas-mapa button").count()==6
    campo=page.get_by_role("combobox",name="Buscar en el mapa")
    campo.fill("tcp")
    assert not page.locator("#ramas-mapa").is_visible()
    campo.press("ArrowDown")
    assert campo.get_attribute("aria-activedescendant")=="ir-1"
    campo.press("ArrowUp")
    campo.press("Enter")
    assert page.locator(".mapa-destino").get_attribute("href")=="#/tcp"
    page.get_by_role("button",name="Vista general").click()
    assert not campo.input_value()
    assert page.locator(".mapa-ejes button").count()==6
    assert page.locator(".mapa-lienzo").get_attribute("data-raiz")=="ciencias-de-la-computacion"
    page.locator("#mapa-profundidad").select_option("1")
    assert page.locator(".mapa-lienzo").get_attribute("data-nodos")=="7"
    page.locator(".mapa-ejes button[data-eje='atlas-disciplinas']").click()
    assert page.locator(".mapa-lienzo").get_attribute("data-raiz")=="atlas-disciplinas"
    assert page.locator(".mapa-lienzo").get_attribute("data-nodos")=="8"
    page.locator(".mapa-ruta button[data-ruta='ciencias-de-la-computacion']").click()
    assert page.locator(".mapa-lienzo").get_attribute("data-nodos")=="7"
    page.locator(".mapa-modos").get_by_text("Relaciones libres").click()
    page.locator(".red-leyenda").wait_for()
    assert page.locator(".red-leyenda li").count()==6
    page.locator("select[data-campo='eje']").select_option("atlas-fundamentos")
    assert page.locator("select[data-campo='eje']").input_value()=="atlas-fundamentos"
    page.locator(".mapa-modos").get_by_text("Jerarquía").click()
    page.locator(".mapa-lienzo").wait_for()
    page.goto(origen+"/#/-/red")
    page.locator(".mapa-lienzo").wait_for()
    assert page.locator(".mapa-ejes button").count()==6
    page.goto(origen+"/#/-/buscar")
    page.locator(".filtros-catalogo").get_by_text("fuente:98",exact=True).click()
    page.get_by_text("1 resultado",exact=True).wait_for()
    assert page.locator(".hallazgos a").first.get_attribute("href")=="#/-/fuentes?ref=98"


def ciencia(raiz, origen, page):
    (raiz/"recursos"/"datos.csv").write_text("t,x\n0,13\n1,20")
    (raiz/"recursos"/"plano.excalidraw").write_text(
        '{"elements":[{"type":"rectangle","x":0,"y":0,"width":60,"height":40}]}')
    (raiz/"notas"/"base.md").write_text("# Base\n\n## Datos\n\nControl de inclusión")
    ejemplo = """---
cobertura: [CS2023/AI-Search confirmada]
---
# Ensayo

$x^2$ y texto

![[base#Datos]]

![[recursos/datos.csv]]

![[recursos/plano.excalidraw]]

~~~atlas-modelo
{"modelo":"lineal-v1","pendiente":2,"intercepto":1,"desde":0,"hasta":10,"pasos":10}
~~~

## Relaciones

- requiere:: [[base]] — formal
"""
    (raiz/"notas"/"ensayo.md").write_text(ejemplo)
    page.goto(origen+"/#/-/apuntes")
    page.get_by_role("link", name="Ensayo", exact=True).click()
    page.locator("article .katex").wait_for()
    page.locator("blockquote").get_by_text("Control de inclusión").wait_for()
    page.locator("article .adjunto + table td").get_by_text("13",exact=True).wait_for()
    page.locator("article canvas[aria-label*=Excalidraw]").wait_for()
    page.locator(".modelo canvas").wait_for()
    page.locator(".modelo input").last.fill("501")
    page.get_by_text("Comprueba el intervalo",exact=False).wait_for()
    page.locator(".modelo input").last.fill("12")
    page.locator(".modelo canvas").wait_for()
    page.get_by_text("Explorar conexiones").click()
    page.locator(".red-lista").get_by_text("requiere",exact=True).wait_for()
    page.locator(".fisica summary").click()
    page.get_by_role("button",name="Pausar").click()
    page.get_by_role("button",name="Reanudar").click()
    page.get_by_role("button",name="Encuadrar").click()
    page.locator(".red-filtros select").first.select_option(label="Pedagógica")
    assert page.locator(".red-lista li").count()==1
    page.goto(origen+"/#/-/cobertura")
    page.get_by_text("1 de 162 en alcance",exact=False).wait_for()
    page.locator("select[data-filtro]").first.select_option(label="CE2016")
    page.get_by_text("0 de 135 en alcance",exact=False).wait_for()


def laboratorio(raiz, origen, page):
    import json
    nota = raiz/"notas"/"tcp.md"
    nota.write_text("# Experimento temporal\n\n$x$\n")
    page.goto(origen+"/#/-/apuntes")
    page.reload()
    page.get_by_role("link",name="Experimento temporal",exact=True).click()
    page.on("dialog", lambda d: d.accept())
    page.get_by_text("Laboratorio", exact=True).first.click()
    assert page.locator(".insertar button").count()==6
    assert not page.locator(".taller").count()
    page.keyboard.press("Escape")
    assert not page.locator(".insertar").is_visible()
    page.get_by_text("Laboratorio", exact=True).first.click()
    page.locator(".insertar button").filter(has_text="Excalidraw").click()
    marco = page.frame_locator(".taller iframe")
    rect = marco.locator('label[title^="Rect"]')
    rect.click()
    caja = marco.locator("canvas.interactive").bounding_box()
    x, y = caja["x"]+350, caja["y"]+200
    page.mouse.move(x,y)
    page.mouse.down()
    page.mouse.move(x+100,y+100,steps=8)
    page.mouse.up()
    marco.locator("#guardar").click()
    page.locator(".taller").wait_for(state="detached")
    archivo = next((raiz/"recursos").glob("dibujo-*.excalidraw"))
    assert json.loads(archivo.read_text())["elements"][0]["type"] == "rectangle"
    assert archivo.name in nota.read_text()
    nota.write_text(nota.read_text()+'\n```atlas-lab\n{"tipo":"geometria","valor":"[[-3,-2],[0,3],[3,-2]]"}\n```\n')
    page.reload()
    page.select_option("#tema","oled")
    page.locator(".recurso-inline.dibujo canvas").wait_for()
    assert archivo.name not in page.locator("article.nota").inner_text()
    assert not page.locator("article.nota pre").count()
    figura = page.frame_locator(".recurso-inline.geometria iframe")
    figura.locator("#vista svg").first.wait_for()
    assert figura.locator("html").get_attribute("data-tema") is None
    page.evaluate("window.print=()=>window.impreso=true")
    page.get_by_role("button",name="Imprimir",exact=True).click()
    page.wait_for_function("window.impreso")
    page.emulate_media(media="print")
    assert not page.locator(".acciones-apunte").is_visible()
    assert page.locator(".recurso-inline.dibujo canvas").is_visible()
    page.emulate_media(media="screen")
    page.locator(".geometria button[aria-label^=Editar]").click()
    marco.locator("#guardar:enabled").wait_for()
    assert marco.locator("#opciones").input_value()=="1"
    assert marco.locator("html").get_attribute("data-tema")=="oled"
    assert page.locator(".taller").bounding_box()["width"]==page.viewport_size["width"]
    marco.locator("#opciones").select_option("0")
    campo = marco.locator("math-field")
    campo.wait_for()
    campo.evaluate('el=>el.value="x^3"')
    marco.locator("#guardar").click()
    page.locator(".taller").wait_for(state="detached")
    assert "$x^3$" in nota.read_text() and archivo.name in nota.read_text()


def main():
    with tempfile.TemporaryDirectory() as tmp:
        root = Path(tmp)
        (root/"notas").mkdir()
        (root/"recursos").mkdir()
        (root/"notas"/"prueba.md").write_text(
            f"---\natlas_id: {ID}\ntema: [tcp, udp]\n---\n# Uno\n\nprimera línea\n\n"
            "[[otro|Otro]]\n\n![[recursos/figura.png]]\n\n" + "texto\n\n"*80)
        (root/"recursos"/"lectura.pdf").write_bytes(pdf_prueba())
        (root/"notas"/"otro.md").write_text("# Otro\n\n"+MARCA)
        (root/"recursos"/"figura.png").write_bytes(base64.b64decode(
            "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="))
        with socket.socket() as s:
            s.bind(('127.0.0.1', 0))
            puerto = s.getsockname()[1]
        origen = f'http://127.0.0.1:{puerto}'
        cmd = ('import atlas,sys; atlas.ROOT=atlas.Path(sys.argv[1]); '
               'atlas.NOTAS=atlas.ROOT/"notas"; '
               'sys.argv=["atlas.py","web","--puerto",sys.argv[2]]; atlas.main()')
        proc = subprocess.Popen([sys.executable,'-c',cmd,tmp,str(puerto)], cwd=ROOT)
        try:
            for _ in range(60):
                try:
                    urllib.request.urlopen(origen+'/api/indice')
                except urllib.error.HTTPError as exc:
                    assert exc.code == 403
                    break
                except OSError:
                    time.sleep(.1)
                else:
                    raise AssertionError("API disponible sin contexto del navegador")
            comprobar(root, origen)
        finally:
            proc.terminate()
            proc.wait()


if __name__ == "__main__":
    main()
