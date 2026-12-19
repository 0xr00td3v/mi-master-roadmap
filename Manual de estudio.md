# Manual de estudio

**[[13 · Atlas web|Leer, escribir y explorar en la web]]** · Desde la raíz ejecuta `python3 estudio.py web`.

**[[Campus|Campus y herramientas]]** · [[Cuaderno.pdf|Plantillas en PDF]] · [[Evaluación y calendario|Organizar mi semana]]

**[[00 · Guía completa|Guía completa por capítulos]]** · [[01 · Primer día|Primera sesión]]

[[Inicio]] · [[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Índice por área]]

## Empieza en 20 minutos

Abre la carpeta que contiene Inicio.md como bóveda de Obsidian. El aula utiliza Markdown y enlaces internos. Puedes trabajar con los complementos comunitarios desactivados. Para los comandos abre la terminal en esa misma carpeta. Usa Python 3.10 o posterior, sin paquetes extra. El primer ejercicio requiere dos trozos de papel.

1. **Cinco minutos**. Abre [[F1 · Objeto e identidad]]. Predice qué va a contar una biblioteca y qué va a contar un traductor.
2. **Diez minutos**. Simula un préstamo y cambia una etiqueta. Explica qué información perdiste y construye un contraejemplo.
3. **Cinco minutos**. Cierra la nota. Transfiere el criterio a dos copias de una foto. Contrasta al terminar y deja el folio en tu registro.

Activa `python3 estudio.py hoy --privado`. Si superaste la defensa, usa `python3 estudio.py listo F1 "folio y conclusión real"`. Si necesitas otra prueba usa `reintentar` en lugar de `listo`. Sigue [[Antes de programar]] hasta F7. Para una duda en cualquier disciplina consulta [[Estudiar por capas]] y guarda el paso exacto. [[Capas.pdf]] incluye hojas para demostrar, medir, argumentar y defender.

## Después de F7 · Primer laboratorio de C

Necesitas un compilador de C con el comando cc en Linux, macOS o WSL.

1. Abre [[01 · Terminal y primer programa]]. Tapa el código después de leerlo y predice qué imprime.
2. Crea una carpeta para el experimento en trabajo/proyectos. Allí escribe cuenta.c, compila y cambia el límite. Guarda el diagnóstico del error intencional.
3. En la raíz ejecuta los comandos siguientes, cambiando la evidencia por tu resultado real. Si te bloqueas, sustituye listo por reintentar y describe la dificultad.

```bash
python3 estudio.py hoy
python3 estudio.py listo 1 "Cuaderno p. 4, expliqué por qué quedó el binario antiguo"
python3 estudio.py progreso
```

**Sin terminal para el seguimiento** puedes dejar un enlace al siguiente reto en [[Bitácora de laboratorio]] y llevar las fechas en papel. El panel automático solo conoce los registros hechos por comando.

## Semana de programación tras las bases

¿Puedes compilar en dos etapas, recorrer un array sin salir de sus límites y dibujar la representación de 258? Intenta las pruebas de los retos 1 a 3. Si ya las dominas, registra una evidencia por reto y pasa al primero que te cueste. Si todavía no entiendes un bucle, intercala [[Ruta - Primeros programas]]. Elige por conocimiento previo, sin obligación de leer el atlas.

| Sesión | Trabajo | Evidencia |
|---|---|---|
| 1 | Terminal y compilación | Predicción y salida |
| 2 | Recuperar el bucle y definir longitud acotada | Casos de borde |
| 3 | Probar la función con arrays distintos | Una prueba que detecte un error |
| 4 | Representación en memoria | Dibujo y visor |
| 5 | Volver a implementar sin mirar | Comparación y explicación grabada |

Repite una sesión si hace falta. Tras el visor intercala [[13 · Prueba matemática]]. Después de lógica digital prueba [[14 · Física y simulación]]. Para [[15 · Aprendizaje automático]] conviene manejar vectores, derivadas y medias. Los retos de sistemas pueden necesitar varias semanas y herramientas adicionales como binutils, pthreads, QEMU y una cadena de compilación RISC-V. Sigue las versiones del curso elegido.

## Cómo trabajar en profundidad

**En 90 minutos** dedica 10 a recuperar sin consultar, 15 a leer un ejemplo, 10 a dibujar su mecanismo, 35 a experimentar, 15 a resolver una variante y 5 a decidir el siguiente paso. Ajusta estos tiempos a tu concentración. Si te atascas, vuelve a un ejemplo resuelto y retira una pista en cada intento.

Usa el cuaderno para predicciones y errores, las hojas sueltas para cálculos y las carpetas para pruebas terminadas por materia. Pon en amarillo preguntas, rojo errores, azul proyectos, verde comprobaciones y morado investigaciones. Una vez por semana resuelve o archiva los papeles. En Obsidian guarda la conclusión y la página física, sin transcribirlo todo.

**IA**. Primero escribe el intento. Después pide «Hazme una pregunta que ponga a prueba mi hipótesis. Espera mi respuesta antes de dar una pista. Cita una sección comprobable». Si consultaste una solución, cierra el chat y resuelve una variante al día siguiente. Registra la ayuda. Consulta [[Metodología de aprendizaje con IA]], [[dunlosky-2013]] y [[roediger-karpicke-2006]] para el fundamento. Los intervalos concretos son ajustables.

**Dominio**. Distingue reconocer, explicar, resolver, implementar, diagnosticar, transferir, enseñar e investigar. Anota el nivel demostrado en tu evidencia. Usa listo cuando superes la prueba del reto. La herramienta registra tu autoevaluación, sin calificar automáticamente. Cada éxito programa el siguiente repaso a 1, 3, 7, 14 y luego 30 días. Un fallo reinicia la secuencia y vuelve mañana. Guarda un resultado por intento real. El historial vive en aula/avance.json y es independiente del estado de las rutas originales. Revisa los datos personales antes de compartirlo.

## Guía del repositorio

| Lugar | Función |
|---|---|
| [[Hoy]] | Primer repaso vencido o siguiente reto nuevo. Actualiza al empezar cada día. |
| [[Itinerario]] | Retos y acceso plano a las rutas originales. |
| [[Índice por área]] | Todas las unidades de roadmap/ sin navegar por subcarpetas. |
| [[Atlas original]] | Mapas, ramas, bases y documentación previa. |
| [[Catálogo]] | Combina aula/fuentes y las fichas de biblioteca/. |
| trabajo/ y plantillas/ | Experimentos, errores, diarios, proyectos y evidencias. |
| [[Bitácora de laboratorio]] | Del experimento a un artículo o vídeo. |
| [[Guía de uso]] | Mantenimiento del motor, mapas y unidades originales. |

## Consulta una palabra sin perder el hilo

En Obsidian, coloca el cursor sobre [[puntero|puntero]]. En modo edición mantén Ctrl o Cmd si la vista previa lo requiere. Si no aparece, activa el complemento principal Vista previa de página. Un clic abre la ficha completa. Vuelve con el historial o usa el enlace de práctica de la ficha.

Abre [[Glosario]] para ver definiciones en orden alfabético. También puedes ejecutar `python3 estudio.py definir pointer` o `python3 estudio.py definir pagina`. La búsqueda reconoce alias, ignora acentos y prioriza coincidencias exactas. Si te faltan tres conceptos a la vez, consulta solo el que impide hacer la próxima prueba y anota los demás.

### Añade tus propias definiciones

Cada concepto es un archivo en `conceptos/` con el nombre de su id. Crea `conceptos/linea-de-cache.md` con este formato. Puedes editar las propiedades desde el panel de Obsidian: las listas en bloque son válidas.

```markdown
---
id: linea-de-cache
titulo: Línea de caché
aliases:
  - cache line
area: arquitectura-de-computadores
requiere:
  - cache
  - byte
lecturas:
  - https://pages.cs.wisc.edu/~remzi/OSTEP/ capítulo de cachés
prueba: Al recorrer un array dos veces, ¿en qué condiciones es más rápida la segunda pasada?
estado_redaccion: borrador
autor_esqueleto: propio
---
# Línea de caché

Bloque de datos que se transfiere como unidad entre niveles de memoria.
```

Escribe tres o cuatro frases propias; lo largo va en las lecturas. Cuando hayas contrastado la ficha con su lectura, cambia `estado_redaccion` a `revisado`. Para enlazarla desde otra nota escribe `[[linea-de-cache|línea de caché]]`. Ejecuta `python3 estudio.py indices` para actualizar el glosario y `python3 estudio.py definir "cache line"` para comprobarla.

## Haz crecer la wiki

Para añadir una fuente ejecuta esta orden con tu propio título, dirección y tema, o edita [[Mis fuentes]] directamente.

```bash
python3 estudio.py fuente "Python oficial en español" https://docs.python.org/es/3/ Python
python3 estudio.py buscar memoria
```

El comando rechaza URL repetidas literalmente salvo la barra final. Para editar a mano usa un encabezado como `## Python` y debajo una línea `- [Nombre](https://dominio.org/libro)`. Escribe debajo tus comentarios como párrafos. Crea otras fichas Markdown en aula/fuentes con ese mismo formato. Para apuntes libres crea una nota con nombre único en trabajo/notas y enlázala desde tu ficha. Usa enlaces internos de Obsidian para unir preguntas, fuentes y proyectos. El buscador consulta títulos de notas, temas y direcciones. Para buscar dentro del texto usa la búsqueda global de Obsidian.

Prioriza una lectura principal accesible y otra alternativa por pregunta. Anota autor, institución, edición, fecha, páginas, licencia, qué afirmación apoya y qué queda por comprobar. Guarda PDF autorizados en Zotero y conserva DOI o URL estable aquí. Las fichas originales tienen sus propios criterios de verificación. La selección nueva son referencias propuestas, con posibles solapamientos. Consulta [[Acceso a fuentes]] para ver la comprobación de acceso por URL y [[Biblioteca híbrida]] para importar desde Zotero y buscar en PDF. Una respuesta HTTP tampoco certifica calidad o contenido.

Para crear un reto copia uno de aula/retos, usa un número nuevo de dos cifras seguido de espacio y título único, adapta pregunta, lectura, prueba y contraste, y enlázalo en [[Itinerario]]. Mantén los números existentes para conservar el historial. Ejecuta hoy para reconstruir el panel y los índices. Solo Hoy, Glosario, Catálogo e Índice por área se reemplazan con este comando.

## Comandos de mantenimiento

```bash
python3 estudio.py hoy
python3 estudio.py repasar
python3 estudio.py validar
python3 estudio.py enlaces
python3 -B -m unittest -v test_estudio
python3 -B sistema/motor/roadmap.py --check
python3 -B sistema/motor/validar.py
```

Repasar muestra el panel priorizando lo vencido. Validar comprueba la lectura del catálogo, la numeración y la actualización de índices. Enlaces consulta por HEAD las URL externas incluidas en la biblioteca y tus fichas, solo cuando lo solicitas. Evita incluir direcciones privadas. Un 403 o 405 requiere comprobación manual. Las pruebas necesitan cc. El último comando actualiza informes. Para regenerar mapas usa roadmap.py sin --check después de guardar tus cambios. Duplica los mapas generados antes de personalizarlos.
