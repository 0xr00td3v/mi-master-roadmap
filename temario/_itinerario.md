# Itinerario, proyectos y rutas

**48 áreas · 309 subtemas · 1.545 entradas · 48 proyectos integradores**

Cada fila es un subtema. Lee de izquierda a derecha para profundizar o baja por una columna para recorrer el área. Las tres primeras columnas forman el itinerario general. Elige las dos últimas según el problema que quieras investigar.

El orden numérico sirve de índice. Sigue los prerrequisitos de la rama elegida hasta el nivel que necesites. Las rutas destacan hitos y pueden omitir requisitos laterales. La prueba de cada área es un proyecto integrador, no un examen de todas sus filas.

| Nivel | Evidencia para avanzar |
| --- | --- |
| 1 · Básico | Explica el concepto sin mirar apuntes y predice un ejemplo pequeño. |
| 2 · Intermedio | Resuelve un caso nuevo a mano, con código o mediante un diagrama razonado. |
| 3 · Avanzado | Construye o demuestra una solución y verifica un caso límite. |
| 4 · Especialización | Compara dos alternativas con supuestos y criterios explícitos. Justifica tu elección. |
| 5 · Investigación | Formula una pregunta, contrasta evidencia con una referencia y comunica límites y resultados reproducibles. |

## Ruta práctica en C

Empieza por la lectura de archivos en 10 y la conversión numérica en 11. Resuelve primero una entrada de prueba. Luego lee los contadores del sistema real.

| Proyecto | Áreas | Prueba de salida |
| --- | --- | --- |
| Syswatch | 02 · 10 · 11 · 20 | Separa lectura, conversión y presentación. Guarda dos capturas de /proc/stat, compara contadores y documenta qué llamas tiempo inactivo. Comprueba una muestra incompleta y un intervalo sin cambios. |
| Shell de Unix | 11 · 20 · 21 | Ejecuta dos procesos conectados por una tubería. Prueba una orden inexistente y verifica el cierre de descriptores. |
| Gestor de memoria | 11 · 12 · 19 · 20 | Trabaja sobre un búfer propio. Representa bloques libres y ocupados y prueba reserva, liberación y fusión sin solapamientos. |
| Servidor HTTP | 11 · 21 · 22 · 25 | Atiende peticiones locales, incluidas las que llegan fragmentadas. Comprueba estado, longitud y contenido de la respuesta. |
| Motor de almacenamiento | 12 · 20 · 23 | Guarda y recupera registros después de reiniciar. Contrasta una búsqueda lineal con un índice y simula una escritura incompleta. |
| Intérprete | 12 · 13 · 14 · 15 | Convierte texto en tokens y luego en un árbol. Comprueba precedencia, ámbitos y errores con línea y columna. |

## Rutas de profundización

| Ruta | Hitos | Cómo recorrerla |
| --- | --- | --- |
| Sistemas en C | 02 → 10 → 11 → 20 → 12 → 22 → 23 → 14 → 15 | Empieza por Syswatch y alterna teoría con el proyecto en curso. Añade 03 y 04 cuando analices algoritmos. |
| Teoría y lenguajes | 03 → 04 → 12 → 13 → 14 → 15 → 26 → 48 | Después de programar, demuestra corrección y localiza los límites de cada modelo. |
| Hardware y robótica | 02 → 16 → 18 → 11 → 19 → 17 → 42 → 43 | Alterna el simulador con el ESP32-S3 y usa las matemáticas indicadas en cada área. |
| IA desde dentro | 05 → 06 → 07 → 08 → 34 → 35 → 36 → 37 → 38 → 39 | Sigue una matriz desde la entrada hasta la predicción. Entiende una pasada hacia delante antes de escalar el entrenamiento. |
| Servicios y datos | 10 → 22 → 23 → 25 → 27 → 29 → 24 → 28 → 30 → 31 | Usa un servicio de métricas para conectar persistencia, operaciones, seguridad e interfaz. |
| Investigación interdisciplinaria | 01 → 03 → 07 → 48 → 44 → 45 → 46 → 47 | Elige una especialidad entre 44, 45 y 46. Lleva una pregunta hasta una réplica documentada. |

## Correspondencia con el árbol de partida

Los 18 encabezados de partida suman 971 según los conteos enviados. No se proporcionaron las 971 entradas individuales. La correspondencia se hace por ramas y los contenidos de cada nivel son una propuesta nueva. Los niveles y las pruebas son criterios de estudio propios, sin equivalencia oficial con títulos universitarios.

| Rama original | Conteo recibido | Áreas relacionadas |
| --- | --- | --- |
| Fundamentos matemáticos | 139 | 02, 04, 05, 06, 07, 08, 09 |
| Lógica y demostración | 39 | 03, 26, 48 |
| Física y electrónica | 48 | 16, 17 |
| Sistemas digitales | 79 | 18 |
| Arquitectura de computadores | 134 | 19, 21 |
| Programación | 78 | 10, 11, 14 |
| Algoritmos y estructuras de datos | 76 | 12, 08 |
| Teoría de la computación | 31 | 13 |
| Sistemas operativos | 52 | 20, 21, 28 |
| Compiladores e intérpretes | 27 | 15 |
| Redes de computadores | 44 | 22 |
| Bases de datos | 32 | 23, 30 |
| Computación paralela y distribuida | 24 | 21, 24, 28 |
| Ingeniería de software | 32 | 25, 26, 27, 28 |
| Seguridad y criptografía | 31 | 29 |
| Inteligencia artificial | 48 | 33, 34, 35, 36, 37, 38, 39, 41 |
| Gráficos y visión por computador | 18 | 32, 40 |
| Otras áreas | 39 | 01, 08, 30, 31, 42, 46, 47, 48 |

## Referencias de diseño
El temario toma como referencias generales [ACM, IEEE-CS y AAAI · Computer Science Curricula 2023](https://csed.acm.org/), [ACM e IEEE-CS · Computing Curricula 2020](https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2020.pdf), [ACM e IEEE-CS · Computer Engineering 2016](https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf), [IEEE Computer Society · SWEBOK v4.0a](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf), [UNAL Bogotá · Ciencias de la Computación](https://ciencias.bogota.unal.edu.co/estudiar_en_la_facultad/pregrados/ciencias_de_la_computacion/plan_de_estudios/), [UBA · Licenciatura en Ciencias de la Computación](https://computacion.dc.uba.ar/plan-de-estudios-2023/), [Carnegie Mellon · Machine Learning PhD Curriculum](https://ml.cmu.edu/current-students/phd-curriculum), [Carnegie Mellon · Software Engineering PhD Curriculum](https://se-phd.s3d.cmu.edu/Student%20Resources/curriculum.html). Los materiales de cada área son puntos de entrada. La bibliografía completa suma 221 fuentes. Los catálogos y ediciones anteriores se incluyen cuando sus materiales continúan consultables.
