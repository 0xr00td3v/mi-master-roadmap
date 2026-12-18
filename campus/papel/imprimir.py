"""Regenera el cuaderno con Python y reportlab."""
from pathlib import Path
from reportlab.pdfgen.canvas import Canvas
from reportlab.lib.pagesizes import A4

DATA = """Archivo|Índice de carpeta|tabla|Materia / responsable / rango de folios|Folio,Fecha,Tema,Prueba,Destino|Faltantes y próxima revisión
Archivo|Portada de separador|blanco|Código / asignatura / semestre / color o símbolo|Mapa de preguntas y conexiones entre bloques|Criterio de cierre / documentos que faltan
Archivo|Página de cuaderno científico|lineas|Pregunta / predicción antes de consultar|Método, observaciones y dibujos con hora|Conclusión propia / evidencia contraria / siguiente página
Archivo|Hoja de bloc dividida|cornell|Objetivo / fuente y página|Palabras clave / explicación, cálculos y ejemplos|Resumen sin mirar / pregunta para mañana
Estudio|Recuperación sin apuntes|doble|Tema / último contacto / confianza de 0 a 3|Lo que recuerdo,Contraste con la fuente|Error concreto / nueva pregunta / próxima fecha
Estudio|Ejercicio resuelto|cuadros|Enunciado / datos, incógnita y restricciones|Intento razonado y operaciones|Comprobación independiente / variante
Estudio|Registro de errores|lineas|Esperaba / obtuve / condiciones mínimas|Hipótesis descartadas y causa demostrada|Corrección / prueba que evita repetir el fallo
Estudio|Concepto bilingüe|doble|Término / alias / definición en una frase|Ejemplo y mecanismo,Contraejemplo y límite|Prerrequisito / términos vecinos / fuente
Matemáticas|Demostración|doble|Hipótesis / tesis / dominio|Paso lógico,Justificación o lema|Caso límite / generalización
Matemáticas|Cuadrícula de cálculo|cuadros|Problema / símbolos / unidades|Desarrollo sobre malla de 5 mm|Estimación / signo / dimensiones / redondeo
Matemáticas|Gráfica cartesiana|ejes|Función / dominio / escala por división|Rotula ejes, unidades y leyenda|Tendencia / residuo / interpretación
Ciencia|Diseño experimental|lineas|Hipótesis falsable / predicción cuantitativa|Control, variables, materiales, protocolo y riesgos|Condición de descarte / repeticiones / incertidumbre
Ciencia|Mediciones|tabla|Instrumento / resolución / calibración / entorno|Ensayo,Entrada,Salida,Error,Unidad|Media o mediana / dispersión / incidencias
Ciencia|Circuito y señales|puntos|Alimentación / referencia / límites de operación|Esquema, nodos y puntos de medida|Valor predicho / lectura real / tolerancia
Ciencia|Datos y modelos|tabla|Conjunto / licencia / partición / semilla|Modelo,Ajuste,Métrica,Tiempo,Notas|Base de comparación / posibles fugas / límites
Ingeniería|Memoria y punteros|cuadros|Tipos / tamaño / orden de bytes|Direcciones, bytes, regiones y tiempo de vida|Acceso válido / caso límite / prueba
Ingeniería|Traza de ejecución|tabla|Programa / entrada / invariante|Paso,Línea,Estado,Salida,Causa|Primer desvío / corrección y prueba
Ingeniería|Arquitectura del repositorio|puntos|Usuario / entrada / límites del sistema|Componentes, datos y flechas con verbos|Dependencia crítica / fallo / prueba
Ingeniería|Secuencia de eventos|carriles|Escenario / precondiciones / participantes|Tiempo hacia abajo. Nombra cada participante|Estado final / alternativa de error
Ingeniería|Diagrama libre|blanco|Pregunta / convención de símbolos|Dibujo a mano, árbol, flujo, mapa o grafo|Leyenda / simplificación / qué omite
Formación|Curso y certificado|lineas|Plataforma / curso / docente / edición|Módulos y entregas con fecha y enlace corto|Evidencia sin ayuda / examen / código de certificado
Formación|Clase o vídeo|cornell|Curso / lección / objetivo / minuto inicial|Minuto y duda / reconstrucción y práctica|Variante sin vídeo / repaso
Formación|Libro, web o artículo|cornell|Autor / título / fecha / DOI o URL corta|Página y cita / inferencia propia y objeciones|Credibilidad / qué respalda / próximo experimento
Investigación|Reproducción de un paper|doble|Figura / hipótesis / versión / datos|Método publicado,Réplica y desviaciones|Métrica / diferencia / limitaciones
Investigación|Proyecto externo|lineas|Repositorio / versión / alcance|Hitos, decisiones y criterios de aceptación|Pruebas / documentación / enlace a entrega
Investigación|Revisión de parche|doble|Incidencia / rama / commit base|Antes y reproducción,Después y regresión|Revisor / dudas / cambios pedidos
Investigación|Guion y publicación|doble|Audiencia / pregunta / tesis|Escena o argumento,Figura o evidencia|Citas / permisos / llamada a experimentar
Organización|Semana mural|semana|Meta comprobable / minutos disponibles|Día,Práctica,Repaso,Evidencia|Balance / prioridad siguiente
Organización|Tablero para Post-it|mural|Objetivo de la semana / máximo dos tareas activas|Pendiente,En práctica,Comprobado|Revisar el domingo / referencia de archivo
Organización|Tarjetas recortables|tarjetas|Una pregunta por tarjeta / respuesta al dorso|Pregunta o diagrama|Al dorso anota fuente, solución y próxima fecha"""
W,H = A4
X,R = 53, W-34
M = (X+R)/2
rows = [line.split('|') for line in DATA.splitlines()]
c = Canvas(str(Path(__file__).with_name("Cuaderno.pdf")), pagesize=A4, invariant=1)
c.setTitle("Cuaderno de laboratorio y estudio")
c.setAuthor("Mi Master Roadmap")


def label(x,y,s,size=10,bold=False,right=False):
    c.setFont("Helvetica-Bold" if bold else "Helvetica",size)
    (c.drawRightString if right else c.drawString)(x,y,s)


def line(x,y,r,b,w=.4):
    c.setLineWidth(w)
    c.line(x,y,r,b)


def frame(page,section,title):
    c.bookmarkPage(str(page))
    c.addOutlineEntry(title,str(page))
    label(X,801,'M   /   R     +     CUADERNO DE CAMPO',9,True)
    label(R,801,section.upper(),9,True,True)
    line(X,789,R,789,1.4)
    label(X,752,title,24,True)
    line(X,49,R,49)
    label(X,32,"MI MASTER ROADMAP     /     A4     /     ESTUDIO E INVESTIGACIÓN",8)
    label(R,32,f"{page:02}   /   {len(rows)+1}",9,True,True)


def ruled(top,bottom,step=20):
    y=top
    while y>=bottom:
        line(X,y,R,y,.25)
        y-=step


frame(1,'Índice','Laboratorio en papel')
label(X,723,'Imprime las hojas necesarias al 100 % en A4. El margen izquierdo admite perforaciones.')
label(X,705,'Numera cada folio y enlázalo con tu diario. Para el mural, pega o recorta las últimas hojas.')
for i,(_,title,*_) in enumerate(rows,2):
    y=669-(i-2)*19
    label(X,y,f'{i:02}',9,True)
    label(X+28,y,title,10)
    label(R,y,rows[i-2][0],8,False,True)
    line(X,y-6,R,y-6,.2)
c.showPage()
for page,(section,title,mode,first,mid,last) in enumerate(rows,2):
    frame(page,section,title)
    for x,t in zip((X,X+192,X+368),('FECHA','CARPETA / CURSO','FOLIO')):
        label(x,724,t,8,True)
        line(x+len(t)*5+14,723,x+136,723)
    label(X,690,'01    '+first,11,True)
    ruled(666,615)
    grid=mode in ('semana','tabla','mural','doble','carriles')
    label(X,598,'02    '+('Registro' if grid and mode!='carriles' else mid),11,True)
    top,bot=582,171
    if mode in ('cuadros','ejes','puntos'):
        step=72*5/25.4
        for i in range(-17,18):
            x=M+i*step
            if mode=='puntos':
                for j in range(-14,15):
                    c.circle(x,376+j*step,.53,stroke=0,fill=1)
            else:
                line(x,376-14*step,x,376+14*step,1 if mode=='ejes' and i==0 else .16)
        if mode!='puntos':
            for i in range(-14,15):
                line(M-17*step,376+i*step,M+17*step,376+i*step,1 if mode=='ejes' and i==0 else .16)
    elif grid:
        labels=mid.split(',') if mode!='carriles' else ['A','B','C','D']
        width=(R-X)/len(labels)
        for i,name in enumerate(labels):
            x=X+i*width
            label(x+6,top-15,name,9,True)
            line(x,top,x,bot)
        line(R,top,R,bot)
        line(X,top,R,top)
        n={'semana':7,'tabla':15,'doble':18}.get(mode,1)
        for i in range(n+1):
            y=top-23-(top-bot-23)*i/n
            line(X,y,R,y,.28)
            if mode=='semana' and i<7:
                label(X+6,y-16,['Lun','Mar','Mié','Jue','Vie','Sáb','Dom'][i],9)
    elif mode=='tarjetas':
        c.setDash(3,3)
        for x in (X,M,R):
            line(x,top,x,bot)
        for i in range(5):
            y=top-(top-bot)*i/4
            line(X,y,R,y)
        c.setDash()
    elif mode=='blanco':
        c.rect(X,bot,R-X,top-bot)
    else:
        ruled(top,bot)
        if mode=='cornell':
            line(X+145,top,X+145,182)
    label(X,145,'03    '+last,11,True)
    ruled(120,59)
    c.showPage()
c.save()
