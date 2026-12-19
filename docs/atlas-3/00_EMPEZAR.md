# Atlas 3 · Ciencias e Ingeniería de la Computación

**Para Claude en un chat** · Adjunta únicamente [10_LISTO_PARA_CLAUDE.md](10_LISTO_PARA_CLAUDE.md) y pega el siguiente mensaje.

> Ejecuta el encargo del documento adjunto. Empieza por la experiencia de una persona que nunca programó. Muéstrame una actividad que pueda resolver ahora y construye la secuencia hasta un programa probado. Integra las nueve áreas y los cuatro niveles. Comprueba los enlaces, distingue el contenido desarrollado de los temas pendientes y deja listo el siguiente bloque de trabajo.

**Para Claude Code en tu proyecto** · Descomprime el paquete en una carpeta separada dentro de tu repositorio. Abre Claude Code en la raíz y pídele que siga [01_CLAUDE.md](01_CLAUDE.md) con [ATLAS.json](ATLAS.json). Así podrá comprobar las rutas y los datos reales. No hace falta darle también el documento único. Si el contexto es pequeño, trabaja con un lote a la vez y conserva un registro de avance.

**Para estudiar por tu cuenta** · Descarga y abre [Explorar.html](Explorar.html) en un navegador. Elige «Empezar desde cero». No requiere instalación. Si ya sabes algo, prueba el diagnóstico o busca una meta. Las lecturas externas requieren conexión. El explorador de referencia no guarda tus respuestas ni modifica tu web.

## Contenido de la edición

- [Doce actividades](12_PRIMEROS_PASOS.md) y [programa de ejemplo](primer_programa.py). Incluyen errores frecuentes, pistas, otro ejercicio y soluciones.
- [Nueve áreas y 60 ramas](11_AREAS.md) para explorar por preguntas y [mapa](02_MAPA_COMPACTO.md) para ver los 89 módulos, 1.172 conceptos y 27 rutas.
- [Biblioteca](03_BIBLIOTECA.md) con 311 referencias. [Cruce con CS2023](04_CS2023.csv) para detectar carencias y [enlaces iniciales](08_ORIGINALES.csv) para conservar compatibilidad.
- [Investigación](05_INVESTIGACION.md), [categorías de arXiv](06_ARXIV.csv) y [evaluación](07_EVALUACION.md).
- [Controles y límites](09_CONTROL.md), [validador](verificar.py) y diez archivos en la carpeta lotes. Los lotes se complementan con ATLAS.json para consultar bases externas.

Con Python 3 puedes ejecutar `python3 verificar.py` y `python3 primer_programa.py` desde esta carpeta. El programa de ejemplo usa cantidades enteras no negativas.

Los 1.172 conceptos constituyen el inventario para desarrollar lecciones. Las doce actividades de entrada sí incluyen práctica y corrección. Los demás registros tienen distinto grado de desarrollo. Se propone un orden de bases para revisión pedagógica. La consulta bibliográfica procede de la edición anterior. La acreditación y la evaluación científica independiente quedan fuera del alcance del paquete.
