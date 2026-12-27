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

from playwright.sync_api import sync_playwright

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
        assert page.locator(".logo .nombre").inner_text()=="Enciclopedia del conocimiento computacional"
        assert page.title()=="TCP · Enciclopedia del conocimiento computacional"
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
        wikipedia_ui(page, origen)
        assert not errores, errores
        browser.close()


def wikipedia_ui(page, origen):
    """Solo Wikipedia se abre internamente, sin espacios ni marcos."""
    def wikipedia(route):
        if "action=query" in route.request.url:
            respuesta = {"query": {"search": [{"title": "Aritmética"}]}}
        else:
            titulo = "Entero" if "page=Entero" in route.request.url else "Aritmética"
            respuesta = {"parse": {"title": titulo, "revid": 123, "text": (
                '<p>Contenido de prueba <a href="/wiki/Entero">Entero</a> '
                '<a href="https://example.org/documento.pdf">PDF externo</a></p>'
                '<img src="https://upload.wikimedia.org/atlas-prueba.png" alt="Figura">'
                '<script>window.wiki_inseguro=true</script>'
                '<img src="https://inseguro.invalid/a" onerror="window.wiki_inseguro=true">'
            )}}
        route.fulfill(json=respuesta, headers={"Access-Control-Allow-Origin": "*"})
    page.route("https://es.wikipedia.org/w/api.php?**", wikipedia)
    page.route("https://upload.wikimedia.org/atlas-prueba.png", lambda r:r.fulfill(
        body=base64.b64decode("iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNk+A8AAQUBAScY42YAAAAASUVORK5CYII="),content_type="image/png"))
    page.goto(origen+"/#/aritmetica")
    assert page.locator("#espacios,#gestor-pestanas,#panel-derecho").count()==0
    assert page.locator("#relaciones .cabecera-mapa-local").is_visible()
    page.locator("#relaciones summary").get_by_text("Buscar este tema",exact=True).click()
    page.locator("#relaciones .fuentes").get_by_role("link",name="Wikipedia en español",exact=True).click()
    page.locator(".wiki-resultados").get_by_role("link",name="Aritmética",exact=True).click()
    page.locator(".wiki-articulo").get_by_text("Contenido de prueba",exact=False).wait_for()
    assert page.locator("main iframe").count()==0
    assert page.locator(".wiki-articulo script").count()==0
    assert page.locator(".wiki-articulo img").count()==1
    page.wait_for_function("document.querySelector('.wiki-articulo img')?.naturalWidth === 1")
    assert not page.evaluate("window.wiki_inseguro")
    assert page.locator(".wiki-articulo").get_by_role("link",name="PDF externo").get_attribute("target")=="_blank"
    page.locator(".wiki-articulo").get_by_role("link",name="Entero",exact=True).click()
    page.get_by_role("heading",name="Entero",exact=True).wait_for()
    page.go_back()
    page.get_by_role("heading",name="Aritmética",exact=True).wait_for()
    page.get_by_role("link",name="Volver a la enciclopedia",exact=False).click()
    page.wait_for_url("**/#/aritmetica")
    page.locator("#relaciones .cabecera-mapa-local").wait_for()
    page.goto(origen+"/#/-/visor?url=https%3A%2F%2Fes.wikipedia.org%2Fwiki%2FAritm%C3%A9tica")
    page.locator(".wiki-articulo").wait_for()
    page.goto(origen+"/#/-/visor?url=https%3A%2F%2Fexample.org")
    page.get_by_role("heading",name="Enlace no disponible").wait_for()
    assert page.locator("main iframe").count()==0
    page.unroute("https://es.wikipedia.org/w/api.php?**")
    page.unroute("https://upload.wikimedia.org/atlas-prueba.png")


def tablas_adaptables(page, origen):
    """La matriz sigue el ancho del artículo, incluso con pantallas estrechas."""
    page.goto(origen+"/#/fundamentos-de-la-realidad-fisica")
    seccion=page.locator(".tema-tabla")
    seccion.locator("summary").wait_for()
    tabla=seccion.locator(".tabla")
    assert seccion.get_attribute("open") is None and not tabla.is_visible()
    seccion.locator("summary").click()
    tabla.wait_for()
    assert seccion.get_attribute("open") is not None
    desglose=page.locator(".tema-desglose")
    assert desglose.count()==1 and desglose.get_attribute("open") is None
    assert not desglose.locator(".toc").first.is_visible()
    desglose.locator("summary").click()
    assert desglose.get_attribute("open") is not None
    assert desglose.locator(".toc").first.is_visible()
    desglose.locator("summary").click()
    assert desglose.get_attribute("open") is None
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
                assert dimensiones["visible"]==dimensiones["interior"], dimensiones
                assert abs(seccion.bounding_box()["width"]-800)<1, dimensiones
            elif ancho==390:
                assert dimensiones["interior"]>dimensiones["visible"], dimensiones
                tabla.evaluate("el=>el.scrollLeft=el.scrollWidth")
                assert tabla.evaluate("el=>el.scrollLeft")>0
    finally:
        page.set_viewport_size(viewport)
    seccion.locator("summary").click()
    assert seccion.get_attribute("open") is None and not tabla.is_visible()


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
    page.goto(origen+"/#/enteros-y-signos")
    contenido=page.locator(".tema-contenido")
    assert contenido.count()==1 and contenido.get_attribute("open") is None
    enlace=contenido.locator("a[data-k='sistema-posicional']")
    assert enlace.count()==1 and not enlace.is_visible()
    contenido.locator("summary").click()
    assert contenido.get_attribute("open") is not None and enlace.is_visible()
    contenido.locator("summary").click()
    assert contenido.get_attribute("open") is None and not enlace.is_visible()
    page.goto(origen+"/#/-/aprendizaje")
    page.locator(".react-flow__node").first.wait_for()
    assert page.locator(".react-flow__node").count()==9
    assert page.locator(".react-flow__edge").count()==8
    assert page.locator(".ruta-raiz").inner_text()=="Computación"
    assert page.locator(".ruta-rama-lista").count()==8
    assert page.locator(".ruta-rama-lista li").count()>20
    viewport=page.viewport_size
    for ancho,alto in [(1440,900),(1024,700),(390,844),(844,390)]:
        page.set_viewport_size({"width":ancho,"height":alto})
        page.locator('[data-panel=mapa]').click()
        page.wait_for_function("""() => {
            const r=document.querySelector('.apr-flujo-cuadrado').getBoundingClientRect()
            return document.documentElement.scrollHeight <= innerHeight+1 &&
                r.bottom <= innerHeight+1 && r.height > 100 && innerHeight-r.bottom <= 20
        }""")
    page.set_viewport_size(viewport)
    page.locator('[data-panel=detalle]').click()
    page.locator(".ruta-rama-titulo").filter(has_text="Matemáticas necesarias").click()
    page.locator(".apr-detalle h2").get_by_text("Matemáticas necesarias").wait_for()
    page.locator(".apr-historial-nodos [data-historial=atras]").click()
    page.locator(".apr-detalle h2").filter(has_text="").wait_for()
    assert "Matemáticas necesarias" not in page.locator(".apr-detalle h2").inner_text()
    page.locator(".apr-historial-nodos [data-historial=adelante]").click()
    page.locator(".apr-detalle h2").get_by_text("Matemáticas necesarias").wait_for()
    page.goto(origen+"/#/-/aprendizaje?vista=mapa&tema=atlas-matematicas")
    page.locator(".ruta-raiz").wait_for()
    assert page.locator(".ruta-raiz").inner_text()=="Matemáticas"
    assert page.locator(".ruta-rama-lista a").count()>0
    page.locator("#apr-diagrama").select_option("dependencias")
    page.locator(".ruta-nodo").first.wait_for()
    assert page.locator("#apr-bases").is_visible()
    page.locator("#apr-diagrama").select_option("jerarquia")
    page.locator(".ruta-raiz").wait_for()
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
    page.goto(origen+"/#/atlas-matematicas")
    assert page.locator("main .ramas-portada > li").count()==9
    page.locator("main a[href='#/-/matematicas-libretexts']").click()
    page.locator("main").get_by_role("heading",name="Matemáticas · Índice bibliográfico de LibreTexts Español").wait_for()
    assert page.locator("main a[href^='https://espanol.libretexts.org/Bookshelves/Matematicas/']").count()>=144
    page.goto(origen+"/#/atlas-mat-calculo")
    numeros=page.locator("main .ramas-portada .num").all_inner_texts()
    assert numeros==["01","02","03"], numeros
    page.goto(origen+"/#/-/aprendizaje?vista=recorridos&recorrido=materia-procesador")
    page.locator(".react-flow__node").first.wait_for()
    assert page.locator(".react-flow__node").count()==10
    assert page.locator(".react-flow__edge").count()==9
    page.locator(".react-flow__node").nth(1).click()
    page.locator(".apr-detalle h2").get_by_text("Átomo",exact=True).wait_for()
    page.goto(origen+"/#/-/aprendizaje?vista=campos")
    page.locator(".apr-categoria").first.wait_for()
    assert page.locator(".apr-categoria").count()==6
    page.locator(".apr-categoria").filter(has_text="Fundamentos").click()
    assert page.locator("#apr-eje").input_value()=="atlas-fundamentos"
    assert page.locator(".apr-grupo").first.is_visible()
    page.locator(".apr-campos-volver").click()
    assert page.locator(".apr-categoria").count()==6
    page.locator("#apr-buscar").fill("Matemáticas")
    page.locator(".apr-grupo .apr-grupo a[href$='tema=atlas-matematicas']").wait_for()
    page.locator("#apr-buscar").fill("ciberseguridad")
    assert page.locator(".apr-campo-fila").first.is_visible()
    page.goto(origen+"/#/alfabeto-a01")
    page.locator(".tema-aprendizaje-titulo").get_by_text("Aplicado",exact=False).wait_for()
    # Registro compacto y recursos reales de Base numérica en la columna derecha.
    page.goto(origen+"/#/base-numerica")
    page.select_option("#tema", "oled")
    panel=page.locator("#relaciones")
    tarjeta=panel.locator("#tema-aprendizaje")
    tarjeta.get_by_text("Sin evaluar",exact=True).wait_for()
    assert tarjeta.locator(".tema-aprendizaje-valor").inner_text()=="0%"
    assert page.locator("main #tema-aprendizaje,main .materiales,main .fuentes").count()==0
    assert tarjeta.locator(".tema-dom").get_attribute("open") is None
    materiales=panel.locator(".contexto-seccion").filter(has=page.get_by_text("Materiales del área",exact=True))
    buscadores=panel.locator(".contexto-seccion").filter(has=page.get_by_text("Buscar este tema",exact=True))
    for seccion,cantidad,clase in [(materiales,10,"materiales"),(buscadores,8,"fuentes")]:
        assert seccion.get_attribute("open") is None
        seccion.locator("summary").click()
        enlaces=seccion.locator("."+clase+" li > a:first-child")
        assert enlaces.count()==cantidad
        assert all(t.strip() for t in enlaces.all_inner_texts())
        assert all(enlaces.nth(i).get_attribute("href").startswith("https://") for i in range(cantidad))
        assert enlaces.last.is_visible()
        seccion.locator("summary").click()
    tarjeta.locator(".tema-dom > summary").click()
    form=tarjeta.locator(".dominio-form")
    assert form.locator(".dominio-evidencia").get_attribute("open") is None
    form.locator("select[name=estado]").select_option("1")
    form.get_by_role("button",name="Guardar dominio").click()
    tarjeta.locator(".tema-aprendizaje-titulo").get_by_text("Explorado",exact=True).wait_for()
    assert tarjeta.locator(".tema-aprendizaje-valor").inner_text()=="20%"
    assert tarjeta.locator(".tema-dom").get_attribute("open") is None
    tarjeta.locator(".tema-dom > summary").click()
    form.locator("select[name=estado]").select_option("2")
    evidencia=form.locator("input[name=evidencia]")
    assert evidencia.is_visible() and evidencia.get_attribute("required") is not None
    form.get_by_role("button",name="Guardar dominio").click()
    assert tarjeta.locator(".tema-aprendizaje-valor").inner_text()=="20%"
    form.locator("select[name=tipo]").select_option("ejercicio")
    evidencia.fill("Conversión de bases")
    form.get_by_role("button",name="Guardar dominio").click()
    tarjeta.locator(".tema-aprendizaje-titulo").get_by_text("Comprendido",exact=True).wait_for()
    assert tarjeta.locator(".tema-aprendizaje-valor").inner_text()=="40%"
    page.reload()
    tarjeta.locator(".tema-aprendizaje-titulo").get_by_text("Comprendido",exact=True).wait_for()
    tarjeta.locator(".tema-dom > summary").click()
    assert evidencia.input_value()=="Conversión de bases"
    assert form.locator("select[name=tipo]").input_value()=="ejercicio"
    assert page.locator("html").get_attribute("data-tema")=="oled"
    viewport=page.viewport_size
    for ancho,alto in [(1440,900),(1024,700),(390,844)]:
        page.set_viewport_size({"width":ancho,"height":alto})
        assert panel.evaluate("el=>el.scrollWidth<=el.clientWidth+1")
    page.set_viewport_size(viewport)
    page.goto(origen+"/#/alfabeto-a01")
    page.locator(".tema-aprendizaje-titulo").get_by_text("Aplicado",exact=False).wait_for()
    page.goto(origen+"/#/tcp")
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
