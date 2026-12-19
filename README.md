# Mi Master Roadmap

**[Atlas web · guía de lectura, apuntes y publicación](guia/13%20%C2%B7%20Atlas%20web.md)**

Con Python 3.10+ y Node.js 22+ con npm, ejecuta `python3 estudio.py web` desde la raíz y abre [el lector local](http://127.0.0.1:4321/). La primera instalación descarga las dependencias. Desde la portada puedes buscar, retomar o estudiar por rutas. Mi estudio reúne favoritos, listas y dificultad. Prueba la tangente en Derivada, entra en Límite y abre el cuaderno. Para empezar desde cero busca F1.

Usa `python3 estudio.py web construir` para generar un HTML autónomo en `web/dist/index.html` y `python3 estudio.py web validar` para comprobarlo. Revisa `web/publicacion.txt` antes de distribuir la plantilla. Los avances del lector se guardan en ese navegador y puedes exportarlos desde Mis apuntes. GitHub Pages se publica solo mediante el flujo manual tras integrar en main.

**Empieza en papel** con [dos ejemplares de un libro](aula/bases/F1%20%C2%B7%20Objeto%20e%20identidad.md). ¿Qué cambia en tu manera de contarlos si quieres prestarlos o traducirlos? Las [siete sesiones iniciales](aula/Antes%20de%20programar.md) llevan de la identidad y la evidencia a las relaciones, las funciones y la demostración.

[Estudiar por capas](campus/Estudiar%20por%20capas.md) · [Explorador interactivo](campus/Capas.html) · [Siete fichas para imprimir](campus/papel/Capas.pdf) · [Laboratorio de matemáticas](campus/laboratorios/Del%20conteo%20al%20l%C3%ADmite.md)

Abre `campus/Capas.html` en tu navegador desde la copia local. Busca «derivada», entra en «Límite», intenta el ejercicio y vuelve a la pregunta inicial. Puedes empezar por cualquiera de las 302 unidades o buscar entre sus 1.872 temas. Prueba `MEL-01.t04` para investigar la multiplicación. Las consultas externas como Wikipedia requieren conexión.

[Campus](campus/Campus.md) · [Cuaderno imprimible A4](campus/papel/Cuaderno.pdf) · [Calendario y evaluación](campus/Evaluaci%C3%B3n%20y%20calendario.md) · [Proyectos externos](campus/ingenieria/Proyectos%20externos%20y%20Git.md) · [Platzi](campus/cursos/Platzi%20y%20cursos%20universitarios.md)

[Observatorio arXiv](campus/investigacion/Observatorio%20arXiv.md) · [De un PDF a una ecuación en Python](campus/investigacion/Del%20PDF%20a%20la%20ecuaci%C3%B3n.md) · [Hojas para artículos](campus/papel/Articulos.pdf)

[Práctica por unidad](campus/Pr%C3%A1ctica%20por%20unidad.md) · [302 preguntas en PDF](campus/papel/Preguntas.pdf) · [Respuestas en PDF](campus/papel/Contrastes.pdf)

Abre esta carpeta como bóveda de Obsidian para seguir los enlaces internos. El PDF se puede imprimir directamente. Usa Python 3.10+ para el aula. Poppler permite buscar en PDF y ReportLab solo se necesita si regeneras las plantillas. El ejemplo de proyecto independiente requiere Git, make, un shell POSIX y cc.

Empieza por [Inicio](Inicio.md). Consulta el [manual de estudio](Manual%20de%20estudio.md) para organizar la semana, registrar pruebas y ampliar la biblioteca.

Para mantener tu panel diario fuera de Git, ejecuta `python3 estudio.py hoy --privado` y abre `aula/privado/Mi día.md`. El ajuste se conserva. Sin ese ajuste el panel es `aula/Hoy.md`. El [primer laboratorio](aula/retos/01%20·%20Terminal%20y%20primer%20programa.md) requiere un compilador de C.

[Guía completa por capítulos](guia/00%20·%20Guía%20completa.md) · [Primera sesión](guia/01%20·%20Primer%20día.md)

## Prueba una sesión

```bash
python3 estudio.py hoy --privado
python3 estudio.py requisitos derivada --niveles 2
python3 estudio.py explicar límite
python3 estudio.py definir caché
python3 estudio.py examen --tema OS-Memory --cantidad 1
python3 estudio.py semana 45,60,0,60,45,90,15 --curso "Platzi Git"
python3 estudio.py arxiv buscar "virtual memory" --categoria cs.OS
```

Usa `python3 -B sistema/comprobar.py` para verificar en una copia temporal las pruebas, índices, mapas, talleres y enlaces internos. Instala Git, make, cc y Poppler para cubrir las pruebas de proyectos y PDF.
Si GitHub Actions está habilitado, el flujo **Validar campus** ejecuta estas comprobaciones en cada solicitud de cambios hacia main. Revisa el resultado en la pestaña Checks antes de integrar. Las consultas externas a los catálogos y a arXiv quedan fuera del flujo.

## Capítulos de la guía

- [01 · Primer día](guia/01%20%C2%B7%20Primer%20d%C3%ADa.md)
- [02 · Dónde está cada cosa](guia/02%20%C2%B7%20D%C3%B3nde%20est%C3%A1%20cada%20cosa.md)
- [03 · Rutina y semana](guia/03%20%C2%B7%20Rutina%20y%20semana.md)
- [04 · Laboratorio de compilación](guia/04%20%C2%B7%20Laboratorio%20de%20compilaci%C3%B3n.md)
- [05 · Progreso y repasos](guia/05%20%C2%B7%20Progreso%20y%20repasos.md)
- [06 · Cuaderno, hojas y Post-it](guia/06%20%C2%B7%20Cuaderno%2C%20hojas%20y%20Post-it.md)
- [07 · Consultar y ampliar la wiki](guia/07%20%C2%B7%20Consultar%20y%20ampliar%20la%20wiki.md)
- [08 · Libros, PDF y fuentes propias](guia/08%20%C2%B7%20Libros%2C%20PDF%20y%20fuentes%20propias.md)
- [09 · Aprender con IA sin delegar](guia/09%20%C2%B7%20Aprender%20con%20IA%20sin%20delegar.md)
- [10 · De una pregunta a una publicación](guia/10%20%C2%B7%20De%20una%20pregunta%20a%20una%20publicaci%C3%B3n.md)
- [11 · Comandos, mantenimiento y Git](guia/11%20%C2%B7%20Comandos%2C%20mantenimiento%20y%20Git.md)
- [12 · Qué funciona y qué falta](guia/12%20%C2%B7%20Qu%C3%A9%20funciona%20y%20qu%C3%A9%20falta.md)
- [13 · Atlas web](guia/13%20%C2%B7%20Atlas%20web.md)
