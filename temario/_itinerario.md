# Itinerario, proyectos y rutas

**Seis ejes · 69 grupos · 135 áreas · 628 subtemas · 3.140 entradas de nivel · 21.375 temas · 135 proyectos integradores**

Cada subtema contiene cinco niveles. Recorre los tres primeros para adquirir la base general y elige una especialización o pregunta de investigación en los dos últimos.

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
| Ciberseguridad | 02 → 10 → 11 → 20 → 22 → 29 → 67 → 70 → 71 → 72 → 73 | Laboratorio propio con registros sintéticos, control de acceso y revisión de evidencias. Incorpora 68, 69 y 74 según el sistema. |
| Lenguajes | 10 → 11 → 14 → 51 → 15 | Compara tipos, memoria y ejecución de un programa equivalente. |
| Hardware completo | 16 → 18 → 19 → 53 → 54 | Lleva una unidad aritmética de un esquema a una simulación de diseño físico. |
| Modelos de decisión | 04 → 07 → 08 → 52 → 77 | Contrasta incentivos y soluciones factibles con datos sintéticos. |
| Información espacial | 06 → 23 → 32 → 76 → 63 | Construye, transforma y valida una capa de datos geográficos. |

## Proyectos integradores por área

| Área | Evidencia de dominio |
| --- | --- |
| 01 · Filosofía e historia de la computación | Defiende dos definiciones de computación aplicándolas a un reloj, un programa y una neurona. Expón un contraejemplo. |
| 02 · Aritmética, álgebra y funciones | Convierte unidades de memoria y calcula tasas y porcentajes a mano. Verifica el redondeo y el caso de denominador cero. |
| 03 · Lógica, demostración y razonamiento científico | Formaliza tres afirmaciones sobre un bucle, demuestra una por inducción y refuta otra con el menor contraejemplo posible. |
| 04 · Matemática discreta y álgebra abstracta | Cuenta caminos en una cuadrícula por enumeración y por recurrencia. Prueba cuándo dan el mismo resultado. |
| 05 · Cálculo y análisis | Compara una derivada analítica con diferencias finitas para varios pasos. Explica por qué el error vuelve a crecer. |
| 06 · Álgebra lineal y geometría | Reconstruye una imagen en escala de grises con tres rangos de SVD. Compara memoria y error. |
| 07 · Probabilidad, estadística y causalidad | Simula dos poblaciones, calcula intervalos de confianza y muestra un caso en que un factor de confusión invierte una asociación. |
| 08 · Optimización y computación científica | Ajusta una recta por mínimos cuadrados y descenso de gradiente. Compara error, iteraciones y tiempo con distintas escalas. |
| 09 · Información, codificación y compresión | Construye un códec sin pérdidas para texto. Verifica la reconstrucción exacta y cuenta también los bytes del diccionario. |
| 10 · Programación y herramientas | Escribe una utilidad de terminal que lea un archivo, filtre registros y emita un resumen. Pruébala con entrada vacía, corrupta y válida. |
| 11 · C y programación de sistemas | Construye Syswatch con módulos de memoria y CPU. Comprueba unidades, dos muestras, contadores sin cambio y archivos incompletos. |
| 12 · Estructuras de datos y algoritmos | Implementa un índice de palabras con dos estructuras. Justifica la complejidad y mide búsquedas con datos ordenados, aleatorios y repetidos. |
| 13 · Teoría de la computación | Diseña un autómata para un lenguaje regular y prueba que otro requiere memoria sin cota. Explica qué cambia al añadir una pila. |
| 14 · Paradigmas y semántica de lenguajes | Implementa el mismo evaluador con objetos y con funciones puras. Documenta mutabilidad, errores y facilidad de extensión. |
| 15 · Compiladores, intérpretes y entornos de ejecución | Crea un intérprete con variables, funciones y errores con posición. Ejecuta los mismos programas en un intérprete de árbol y una máquina de pila. |
| 16 · Física, electricidad y electrónica | Simula un circuito RC, predice su constante de tiempo y comprueba cuándo alcanza aproximadamente el 63 % de la tensión final. |
| 17 · Señales, audio y comunicaciones | Muestrea una señal sintética a dos frecuencias, identifica aliasing y evalúa un filtro antes de reducir la tasa. |
| 18 · Sistemas digitales y diseño de hardware | Construye en simulación una CPU con registros, ALU y memoria. Traza un programa que sume una secuencia y termine. |
| 19 · Arquitectura y microarquitectura | Traza una carga de memoria desde la instrucción hasta la RAM y mide el efecto del orden de recorrido de una matriz. |
| 20 · Sistemas operativos y Linux | Escribe una shell con tuberías, redirecciones y espera de hijos. Comprueba que no queden descriptores abiertos ni procesos zombis. |
| 21 · Concurrencia, paralelismo y HPC | Paraleliza un histograma. Comprueba igualdad con la salida secuencial y explica la aceleración con uno, dos y cuatro trabajadores. |
| 22 · Redes e Internet | Implementa un servidor HTTP local con respuestas, errores y lectura parcial. Verifica el intercambio con un cliente independiente. |
| 23 · Bases de datos y motores de almacenamiento | Crea un almacén persistente de clave y valor. Añade un índice, interrumpe una escritura de prueba y comprueba qué se recupera. |
| 24 · Sistemas distribuidos | Simula tres réplicas. Introduce retrasos y mensajes duplicados y comprueba qué operaciones son idempotentes. |
| 25 · Ingeniería y arquitectura de software | Separa el lector de métricas de Syswatch de la interfaz. Añade una salida JSON sin tocar el cálculo y registra la decisión de diseño. |
| 26 · Métodos formales y verificación | Especifica una cola acotada, prueba el invariante de tamaño y busca un contraejemplo al retirar una precondición. |
| 27 · Desarrollo web, móvil y de aplicaciones | Crea una interfaz adaptable para consultar métricas guardadas. Pruébala con teclado, pantalla estrecha y pérdida de conexión. |
| 28 · Infraestructura, nube y fiabilidad | Despliega un servicio local, define un objetivo de disponibilidad y restaura una copia en un entorno limpio. |
| 29 · Seguridad, criptografía aplicada y privacidad | Modela quién puede leer y cambiar métricas. Configura permisos mínimos y comprueba con datos sintéticos que los registros omitan identificadores. |
| 30 · Ingeniería y ciencia de datos | Construye una serie histórica de CPU y RAM con unidades explícitas. Detecta duplicados y valida una predicción con separación temporal. |
| 31 · Interacción humano-computador y visualización | Diseña dos vistas de Syswatch y mide cuánto tarda una persona en identificar el recurso saturado. Comprueba teclado, contraste y lectura sin color. |
| 32 · Gráficos, simulación y entornos interactivos | Renderiza una escena 3D con cámara móvil. Compara calidad y coste al variar resolución, iluminación y muestreo. |
| 33 · Inteligencia artificial y razonamiento | Resuelve un laberinto con búsqueda en anchura, coste uniforme y A*. Justifica la heurística y compara nodos expandidos. |
| 34 · Aprendizaje automático | Entrena una referencia simple y dos clasificadores sobre el mismo corte de datos. Informa resultados por clase y detecta posibles fugas. |
| 35 · Aprendizaje profundo y modelos generativos | Implementa una red pequeña y verifica su gradiente por diferencias finitas. Registra qué cambia al retirar la normalización. |
| 36 · Lenguaje, búsqueda y recomendación | Construye un buscador de tus apuntes. Prepara consultas con respuestas relevantes y mide si una búsqueda semántica mejora a BM25. |
| 37 · Transformers y funcionamiento interno de los LLM | Traza un ejemplo de cuatro tokens. Anota las formas de Q, K, V, la máscara, la salida y los logits. Comprueba que un token futuro no cambie una salida anterior. |
| 38 · Entrenamiento, adaptación y sistemas de IA | Entrena un modelo diminuto en texto de uso permitido. Publica configuración, curva de pérdida, memoria máxima y una comparación con n-gramas. |
| 39 · Interpretabilidad, alineación y seguridad de IA | Diseña una evaluación con ejemplos reservados. Compara dos variantes, separa fallos de formato y de contenido y documenta casos ambiguos. |
| 40 · Visión por computador y multimodalidad | Compara un clasificador de imágenes con una referencia simple y mide cómo cambia al variar luz, recorte y fondo. |
| 41 · Aprendizaje por refuerzo y decisiones | Entrena un agente tabular en una cuadrícula y compáralo con una política aleatoria durante varias semillas. Separa recompensa y tasa de éxito. |
| 42 · Sistemas embebidos, tiempo real e IoT | Con un ESP32-S3 o un simulador, registra muestras con marcas de tiempo. Cuenta plazos incumplidos y detecta datos perdidos. |
| 43 · Control, robótica y autonomía | Simula un robot que sigue una trayectoria. Añade ruido a los sensores y mide error de posición y tiempo de recuperación. |
| 44 · Ciencias cognitivas y neurociencia computacional | Simula una neurona de integración y disparo. Modifica una sola variable por ensayo y explica el cambio en frecuencia de disparo. |
| 45 · Bioinformática y datos biológicos | Usa datos educativos ya publicados para comparar dos representaciones de una tabla de anotaciones. Documenta versiones, ausencias y límites de interpretación. |
| 46 · Computación e información cuántica | Simula un par de Bell. Predice las frecuencias de medición en dos bases y compara las predicciones con muestreos repetidos. |
| 47 · Sociedad, ética y economía de la computación | Escribe una ficha de impacto para una aplicación doméstica. Identifica a quién afectan sus errores, qué datos conserva y cómo reclamar una corrección. |
| 48 · Investigación y comunicación científica | Replica una figura de un artículo abierto. Conserva datos, entorno y comandos. Informa tanto las discrepancias como los resultados favorables. |
| 49 · Análisis y estructuras avanzadas | Compara convergencia puntual y uniforme de una sucesión e identifica el supuesto que permite integrar su límite. |
| 50 · Teoría de números y computación simbólica | Construye un cuaderno de álgebra exacta que valide identidades polinómicas y compare precisión y memoria con el cálculo flotante. |
| 51 · Lenguajes de programación | Implementa un contador de frecuencias en tres familias y contrasta representación, tipos, concurrencia, biblioteca y herramientas. |
| 52 · Teoría de juegos algorítmica y economía computacional | Simula una subasta con valoraciones sintéticas y compara eficiencia y pagos bajo dos reglas. |
| 53 · VLSI y automatización del diseño electrónico | Sintetiza una ALU en un flujo abierto y contrasta área, potencia estimada y temporización con dos restricciones de reloj. |
| 54 · Tecnologías de computación emergentes | Modela una operación vectorial en dos arquitecturas emergentes y documenta los supuestos de energía y precisión. |
| 55 · Rendimiento y evaluación de sistemas | Reproduce un ensayo de carga con calentamiento, repeticiones y percentiles y explica qué recurso limita el servicio. |
| 56 · Sistemas confiables y críticos | Construye un árbol de fallos de un controlador simulado y demuestra su transición a un estado seguro ante una lectura imposible. |
| 57 · Gestión, calidad y economía del software | Estima el coste de dos versiones de un proyecto y contrasta el resultado con el historial real de cambios y defectos. |
| 58 · Ingeniería de sistemas y de proyectos | Modela un sistema de sensores y entrega una matriz que una cada necesidad con requisitos, componentes y pruebas de aceptación. |
| 59 · Sistemas y tecnologías de la información | Diseña el proceso de venta de una tienda y comprueba la trazabilidad de un pedido entre CRM, inventario, cobro y contabilidad. |
| 60 · Multimedia, imagen y sonido por computador | Compara dos codificaciones de un clip propio y registra tasa, resolución, sincronía y calidad percibida. |
| 61 · Computación colaborativa, social y ubicua | Simula ediciones concurrentes en una pizarra, reconecta un cliente y comprueba convergencia y visibilidad de los cambios. |
| 62 · Computación evolutiva y bioinspirada | Compara dos métodos de búsqueda sobre funciones de referencia con semillas públicas e igual número de evaluaciones. |
| 63 · Computación aplicada a las ciencias y la ingeniería | Entrega una simulación reproducible con condiciones iniciales, unidades, error de discretización y contraste con una solución conocida. |
| 64 · Ciencia de redes | Compara una red observada con grafos aleatorios del mismo tamaño y estima la incertidumbre de sus medidas de centralidad. |
| 65 · Bibliotecas digitales y gestión documental | Cataloga una colección abierta, conserva sus identificadores al migrar formatos y verifica recuperación por autor y materia. |
| 66 · Computación y derecho, educación y salud | Evalúa un servicio público ficticio con datos sintéticos y documenta accesibilidad, consentimiento, trazabilidad y vías de revisión. |
| 67 · Criptografía teórica | En un laboratorio propio, formaliza un protocolo de mensajería con primitivas estándar, comprueba interoperabilidad con vectores publicados y declara las garantías que no cubre. |
| 68 · Autenticación, autorización y rendición de cuentas | Crea una matriz de accesos en un laboratorio propio y verifica altas, denegaciones y revocaciones con cuentas ficticias. |
| 69 · Seguridad de redes y telecomunicaciones | Verifica con trazas sintéticas de un laboratorio propio qué comunicaciones permite una política de segmentación. |
| 70 · Seguridad de sistemas operativos, virtualización y hardware | Documenta el aislamiento de dos máquinas de laboratorio propias y verifica permisos, integridad de arranque y registros de cambios. |
| 71 · Seguridad del software, web y móvil, y ciclo de vida seguro | Evalúa una aplicación propia de laboratorio con ASVS y MASVS y documenta requisitos comprobados, evidencia y límites. |
| 72 · Malware, comportamientos adversarios y seguridad ofensiva | Clasifica informes públicos y telemetría sintética en un laboratorio propio y registra qué observaciones justifican cada clasificación. |
| 73 · Operaciones de seguridad, respuesta a incidentes y forense | Reconstruye una cronología con registros sintéticos de un laboratorio propio y verifica la integridad de las copias de evidencia. |
| 74 · Riesgo, gobierno, derecho, privacidad y factores humanos | Produce un registro de riesgos para un laboratorio propio y vincula cada riesgo con una decisión y evidencia verificable. |
| 75 · Personas, organizaciones y tecnologías | Documenta la genealogía de una tecnología y verifica personas, instituciones, fechas y atribuciones con fuentes primarias. |
| 76 · Información geográfica y computación espacial | Transforma coordenadas de un mapa abierto y mide el error de distancia al cambiar de proyección. |
| 77 · Investigación de operaciones y planificación | Resuelve una planificación pequeña con restricciones y verifica la factibilidad y la diferencia respecto a una cota inferior. |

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
El temario toma como referencias generales [ACM, IEEE-CS y AAAI · Computer Science Curricula 2023](https://csed.acm.org/), [ACM e IEEE-CS · Computing Curricula 2020](https://www.acm.org/binaries/content/assets/education/curricula-recommendations/cc2020.pdf), [ACM e IEEE-CS · Computer Engineering 2016](https://www.acm.org/binaries/content/assets/education/ce2016-final-report.pdf), [IEEE Computer Society · SWEBOK v4.0a](https://ieeecs-media.computer.org/media/education/swebok/swebok-v4.pdf), [UNAL Bogotá · Ciencias de la Computación](https://ciencias.bogota.unal.edu.co/estudiar_en_la_facultad/pregrados/ciencias_de_la_computacion/plan_de_estudios/), [UBA · Licenciatura en Ciencias de la Computación](https://computacion.dc.uba.ar/plan-de-estudios-2023/), [Carnegie Mellon · Machine Learning PhD Curriculum](https://ml.cmu.edu/current-students/phd-curriculum), [Carnegie Mellon · Software Engineering PhD Curriculum](https://se-phd.s3d.cmu.edu/Student%20Resources/curriculum.html). Los materiales de cada área son puntos de entrada. La bibliografía completa suma 896 fuentes. Los catálogos y ediciones anteriores se incluyen cuando sus materiales continúan consultables.
