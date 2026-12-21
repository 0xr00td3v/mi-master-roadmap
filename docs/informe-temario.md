# Informe histórico del temario · Revisión de los once grupos

> Esta instantánea corresponde al PR 33. Consulta el [recuento actual](conteos.md) y la [hoja de ruta](plan.md) para la edición vigente.
Se cuentan los nodos del árbol, incluida la raíz. Las ramas y subtemas incluyen su nodo de cabecera. Las fuentes se cuentan por separado. El punto de partida es el commit `baddd98`.

| Indicador | Antes | Ahora |
| --- | ---: | ---: |
| Grupos | 9 | 11 |
| Áreas | 48 | 77 |
| Subtemas | 309 | 491 |
| Niveles | 1545 | 2455 |
| Conceptos | 3589 | 22519 |
| Temas | 5501 | 25554 |
| Profundidad desde la raíz | 10 | 11 |
| Niveles sin hijos | 1537 | 0 |
| Niveles con menos de tres hijos | 1542 | 0 |
| Subtemas con menos de 25 temas | 283 | 0 |
| Nodos con más de doce hijos | 231 | 0 |
| Conceptos directamente bajo subtema | 3038 | 0 |
| Títulos de concepto en varias áreas | 79 | 343 |
| Fuentes | 221 | 550 |

## Distribución por unidad

| Unidad | Mínimo anterior / actual | Mediana anterior / actual | Máximo anterior / actual |
| --- | --- | --- | --- |
| grupo | 183 / 594 | 648 / 2216 | 1118 / 4341 |
| area | 52 / 150 | 111.0 / 319 | 212 / 599 |
| subtema | 8 / 25 | 17 / 35 | 41 / 361 |

[Recuento de la edición actual](conteos.md) · [Matriz de cobertura y criterios de asignación](cobertura.md) · [Lenguajes y formatos](lenguajes.md).

## Comprobaciones y alcance

- Las 77 áreas tienen proyecto y referencias. El grafo de bases es acíclico. Se conservaron los 309 subtemas y los 1.545 niveles de partida.
- 129 subtemas alcanzan 60 temas y 362 quedan entre 25 y 59. El mínimo incluye el encabezado y los cinco niveles. Falta acordar qué ramas se consideran amplias para revisar el umbral superior.
- La [matriz de cobertura](cobertura.md) y sus 15 tablas forman parte del informe. Los 4.981 registros tienen un destino existente. Incluyen códigos, unidades y muestras de programas universitarios. Una asignación por rama o sección es una propuesta editorial.
- El conteo incluye nodos de navegación, agrupaciones de nombres, campos de estándares y elementos de API. Las hojas son títulos de estudio. La correspondencia individual de cada hoja con un capítulo o artículo y la equivalencia exacta con títulos de Wikipedia en inglés siguen pendientes de revisión.
- La clasificación de los conceptos heredados combina afinidad de texto, posición original y revisión manual parcial. Conviene revisar especialmente los conceptos muy cortos que admiten varios significados.
- [Stanford Engineering Everywhere](stanford.md) reúne nueve cursos de archivo y 83 PDF enlazados. El [índice de lenguajes](lenguajes.md) separa 589 lenguajes de programación de otras 280 entradas de marcado, datos y documentación.
- [Comprobación de fuentes](verificacion.md) distingue recuperación directa, lectura por buscador y confirmación por índice.

## Decisiones y revisión pendiente

- 76 separa los sistemas geográficos, las proyecciones y la topología espacial de la generación de gráficos. La referencia técnica es OGC.
- 77 reúne las aplicaciones de MSC 90 sobre asignación, inventarios y rutas. El área 08 conserva los métodos numéricos de optimización.
- El área 51 conserva las once familias y líneas históricas solicitadas. Prima la lista explícita sobre el máximo genérico de diez subtemas.
- En 45, «Cuantificar sesgos en datos educativos» mezcla dominio de aplicación y fuente de datos. Revisar si se desea orientar la pregunta a sesgos de cohortes biológicas. Se mantiene su título.
- En 19, «Ruta crítica» se refiere al camino de mayor retardo de un circuito. Revisar la traducción heredada «Critical path method», habitual en gestión de proyectos.
- El validador actual compara títulos hermanos antes de aplicar un id explícito. Hace falta distinguir esos títulos o revisar el validador por separado si se desean homónimos. No se cambió el formato.

## Renombres e identificadores

Se conservan los identificadores originales de las 48 áreas y sus descendientes. Las tres excepciones de grupo corresponden a los cambios de título solicitados. El repositorio de partida solo incluía el README de notas. Para una bóveda privada, revisar posibles archivos asociados a estos identificadores.

- `ingenieria-infraestructura-y-datos` → `ingenieria-de-software-infraestructura-y-datos`
- `interaccion-y-graficos` → `interaccion-graficos-y-medios`
- `sociedad-e-investigacion` → `sociedad-informacion-e-investigacion`

Los [69 ajustes a títulos nuevos](precisiones.md) conservan sus identificadores. El área 11 reubica Make y la cadena de compilación en las unidades de traducción. En el área 51, Spike corresponde a simulación de RISC-V.

## Coincidencias entre áreas

Al contar cada aparición adicional del mismo título de concepto, incluso dentro de un área, el total pasa de 144 a 549. La cifra absoluta aumentó. La proporción sobre los conceptos pasa de 4.01 % a 2.44 %. La tabla siguiente solo cruza áreas. Las rutas conservan términos consultables desde asignaturas distintas y permiten comprobar el contexto de cada coincidencia. La revisión de sinonimias sigue abierta.

| Concepto | Áreas | Tratamiento |
| --- | --- | --- |
| AAPCS64 | 11, 51 | Hojas locales · 11 · Comparar interfaces binarias / 51 · Comparar convenciones de llamada |
| AC-3 | 33, 77 | Hojas locales · 33 · Consistencia de arcos / 77 · Propagación de dominios |
| ACK | 22, 42 | Hojas locales · 22 · Banderas TCP / 22 · QUIC frames / 42 · Arbitraje y temporización |
| ACT-R | 33, 44 | Hojas locales · 33 · Arquitecturas cognitivas / 44 · Modelos simbólicos y conexionistas |
| ARM | 19, 51 | Desarrollo en 51 y referencias · 19 · Saltos, pila y llamadas / 51 · Ensamblador ARM |
| Abstracción | 01, 25 | Hojas locales · 01 · Dato e instrucción / 25 · Responsabilidad |
| Acceso de emergencia | 66, 68 | Hojas locales · 66 · Gobierno de datos sanitarios / 68 · Acceso privilegiado |
| Acción correctiva | 29, 57 | Hojas locales · 29 · Evaluar un simulacro documentado / 57 · Evaluación de conformidad |
| Acoplamiento bibliográfico | 48, 64 | Hojas locales · 48 · Índices y citas / 64 · Red de citación |
| Active | 20, 22 | Hojas locales · 20 · MemTotal … HighTotal / 22 · Estados BGP |
| Acuerdo uniforme | 24, 70 | Hojas locales · 24 · Acuerdo y líder / 70 · Propiedades de acuerdo |
| Ada Lovelace | 01, 75 | Hojas locales · 01 · Tarjetas y máquinas programables / 75 · Primeros programas |
| AdamW | 35, 38 | Hojas locales · 35 · Adam y programación de tasa / 38 · Objetivo y lote |
| Alan Turing | 01, 75 | Hojas locales · 01 · Programa almacenado y tiempo compartido / 75 · Modelos de cómputo |
| Alfabeto | 01, 13 | Hojas locales · 01 · Dato e instrucción / 13 · Alfabetos y palabras |
| Algoritmo | 01, 10 | Hojas locales · 01 · Algoritmo y proceso / 10 · Expresiones y variables |
| Algoritmo de Euclides | 04, 12 | Hojas locales · 04 · Teoría de números / 12 · Evaluación de polinomios |
| Almacenamiento y reenvío | 42, 66 | Hojas locales · 42 · Conectividad intermitente / 66 · Servicios de bajo ancho de banda |
| Ancla de confianza | 29, 70 | Hojas locales · 29 · Certificados y TLS / 70 · Verificar cadenas de confianza |
| Anisotropía | 37, 76 | Hojas locales · 37 · Espacio de embeddings / 76 · Interpolación por kriging |
| Análisis de alias | 15, 26 | Desarrollo en 15 y referencias · 15 · Vectorización y aliasing / 26 · Dominios abstractos |
| Análisis de causa raíz | 57, 73 | Hojas locales · 57 · Revisión retrospectiva / 73 · Evaluar lecciones aprendidas |
| Análisis de sensibilidad | 30, 48 | Hojas locales · 30 · Replicar un análisis con otra muestra / 48 · Ablaciones y análisis de sensibilidad |
| Análisis dimensional | 02, 16 | Hojas locales · 02 · Unidades y escalas / 16 · Ajustar un modelo a mediciones |
| Aprendizaje por imitación | 39, 41 | Hojas locales · 39 · Demostraciones e instrucciones / 41 · SARSA y Q-learning |
| Archivo de bloqueo | 25, 48 | Hojas locales · 25 · Dependencias y versiones / 48 · Versiones y semillas |
| Argumento complejo | 02, 49 | Hojas locales · 02 · Números complejos y rotación / 49 · Plano complejo |
| Arranque en frío | 36, 48 | Hojas locales · 36 · Popularidad / 48 · Calentamiento y repeticiones |
| Asignación aleatoria | 07, 48 | Hojas locales · 07 · Aleatorización / 48 · Controles y repetición |
| Asociatividad | 04, 19 | Hojas locales · 04 · Operaciones y cierre / 19 · Memoria caché |
| Ataque de canal lateral | 19, 29 | Hojas locales · 19 · Aislamiento de memoria / 29 · Protocolos estándar y bibliotecas |
| Avro | 24, 30 | Hojas locales · 24 · Formatos de mensajes / 30 · Formatos analíticos |
| BF16 | 19, 38 | Hojas locales · 19 · Unidades tensoriales / 38 · Formatos numéricos / 38 · Precisión numérica |
| BLAS | 21, 51 | Hojas locales · 21 · Colectivas y dominios / 51 · Julia y despacho múltiple |
| Banco de pruebas de rendimiento | 19, 48 | Hojas locales · 19 · Validar un cuello de botella / 48 · Tiempo y memoria |
| Barras de error | 31, 48 | Hojas locales · 31 · Evaluar errores de interpretación / 48 · Diagrama y explicación |
| Base de datos vectorial | 23, 38 | Hojas locales · 23 · Almacenamiento poliglota / 38 · Contexto y fuentes |
| Bash | 10, 20, 51 | Desarrollo en 51 y referencias · 10 · Línea de comandos / 20 · Shell de Unix / 51 · Python y Bash |
| Bit | 09, 18 | Hojas locales · 09 · Bits y alternativas / 18 · Binario y hexadecimal |
| Bloqueo de cardán | 32, 43 | Hojas locales · 32 · Estudiar estabilidad de rotaciones / 43 · Marcos de referencia |
| BroadcastChannel | 27, 61 | Hojas locales · 27 · AbortController … MessagePort / 61 · BroadcastChannel … PresentationRequest |
| C | 11, 51 | Desarrollo en 51 y referencias · 11 · Funciones y alcance / 51 · C y sus dialectos |
| CDCL | 03, 33 | Hojas locales · 03 · Satisfacibilidad y resolución / 33 · Satisfacibilidad booleana |
| CMake | 10, 25 | Desarrollo en 10 y referencias · 10 · Compilación automatizada / 25 · Sistema de compilación |
| CONNECT | 22, 42 | Hojas locales · 22 · Métodos HTTP / 42 · Paquetes MQTT |
| CORS | 27, 71 | Hojas locales · 27 · Renderizado y rendimiento / 71 · Política del mismo origen |
| CPython | 10, 15 | Hojas locales · 10 · Comparar modelos de ejecución / 15 · Comparar pausas y rendimiento |
| CUDA | 19, 21 | Hojas locales · 19 · GPU / 21 · Acceso coalescente |
| Canal confidencial | 69, 74 | Hojas locales · 69 · Canal protegido / 74 · Cultura de reporte |
| Canal de comunicación | 09, 67, 72 | Hojas locales · 09 · Ruido y errores / 67 · Principales y mensajes / 72 · Divulgación coordinada |
| Carga cognitiva | 44, 47 | Hojas locales · 44 · Atención y memoria / 47 · Modelos mentales |
| Charles Babbage | 01, 75 | Hojas locales · 01 · Tarjetas y máquinas programables / 75 · Tabulación mecánica |
| Ciclo hamiltoniano | 04, 12 | Hojas locales · 04 · Caminos y ciclos / 12 · Dijkstra y árboles de expansión |
| Cinemática inversa | 32, 43 | Hojas locales · 32 · Animación esquelética y simulación / 43 · Cinemática directa e inversa |
| Circuito integrado | 01, 18 | Desarrollo en 18 y referencias · 01 · Programa almacenado y tiempo compartido / 18 · Síntesis en FPGA |
| Clang | 11, 15 | Hojas locales · 11 · Reproducir fallos entre compiladores / 15 · Bytecode |
| Claude Shannon | 09, 75 | Hojas locales · 09 · Bits y alternativas / 75 · Autómatas y circuitos |
| Cláusula de Horn | 03, 51 | Hojas locales · 03 · Comparar pruebas de insatisfacibilidad / 51 · Hechos y consultas |
| Cociente incremental | 02, 05 | Hojas locales · 02 · Estimar una tasa de crecimiento / 05 · Pendiente |
| Coloreado de grafos | 13, 15 | Hojas locales · 13 · Lista de problemas NP-completos / 15 · Asignación de registros |
| Comparar e intercambiar | 19, 21 | Hojas locales · 19 · Instrucciones atómicas / 21 · Atómicos y orden de memoria |
| Compatibilidad electromagnética | 58, 69 | Hojas locales · 58 · Cualificación ambiental / 69 · Interferencia electromagnética |
| Competencia profesional | 47, 57 | Hojas locales · 47 · Responsabilidad / 57 · Práctica profesional |
| Compilación cruzada | 15, 42 | Hojas locales · 15 · Medir calidad del código emitido / 42 · Actualizaciones con reversión |
| Comunidad de práctica | 47, 59 | Hojas locales · 47 · Comunidades / 59 · Conocimiento tácito |
| Condición de salida | 10, 26 | Hojas locales · 10 · Prueba de escritorio / 26 · Invariantes de bucle |
| Contenedor | 25, 28 | Hojas locales · 25 · Modelo C4 / 28 · Imagen y proceso |
| Contrabalanceo | 31, 47 | Hojas locales · 31 · Experimentos controlados / 47 · Medir aprendizaje diferido |
| Contraejemplo | 03, 48 | Hojas locales · 03 · Prueba directa y contrapositiva / 48 · Conjetura y contraejemplo |
| Contraejemplo mínimo | 12, 48 | Hojas locales · 12 · Demostrar corrección o hallar contraejemplo / 48 · Conjetura y contraejemplo |
| Control de versiones | 10, 25 | Desarrollo en 10 y referencias · 10 · Editor y shell / 25 · Dependencias y versiones |
| Controlabilidad | 43, 56 | Hojas locales · 43 · Espacio de estados / 56 · Severidad |
| Convolución | 35, 40 | Hojas locales · 35 · Red neuronal convolucional / 40 · Intensidad e histograma |
| Cookie de sesión | 27, 68 | Hojas locales · 27 · Sesiones y permisos / 68 · Estado de sesión |
| Coq | 03, 26 | Hojas locales · 03 · Asistentes de demostración / 26 · Tácticas |
| Correspondencia de Curry-Howard | 03, 26 | Hojas locales · 03 · Lógica de Hoare / 26 · Tácticas |
| Coste unitario | 12, 28 | Hojas locales · 12 · Conteo de operaciones / 28 · Consumo y coste |
| Criterio de salida | 58, 71 | Hojas locales · 58 · Criterios de aceptación / 71 · Criterio verificable |
| Cuantización | 17, 38 | Desarrollo en 38 y referencias · 17 · Muestreo y cuantización / 38 · Cuantización y QLoRA |
| CycloneDX | 28, 71 | Hojas locales · 28 · SBOM / 71 · SBOM |
| Cámara de eco | 47, 61 | Hojas locales · 47 · Difusión de información / 61 · Estudiar sesgo de participación |
| Código Gray | 17, 18 | Hojas locales · 17 · Modulación digital / 18 · Cuantificar pérdidas de precisión |
| D* Lite | 33, 43 | Hojas locales · 33 · Replanificar ante un cambio / 43 · Planificación de rutas |
| DPLL | 03, 33 | Hojas locales · 03 · Satisfacibilidad y resolución / 33 · Satisfacibilidad booleana |
| Datalog | 33, 51 | Desarrollo en 51 y referencias · 33 · Ontologías y grafos / 51 · Datalog |
| Decodificación | 18, 19 | Hojas locales · 18 · Ciclo de instrucción / 19 · Ciclo de instrucción |
| Demostración matemática | 03, 48 | Hojas locales · 03 · Contradicción e inducción fuerte / 48 · Lema y demostración |
| Denominador común | 02, 50 | Hojas locales · 02 · Fracciones y decimales / 50 · Racionales exactos |
| Dependencia crítica | 29, 74 | Hojas locales · 29 · Continuidad y recuperación / 74 · Gestión de terceros |
| Dependencia funcional | 23, 58 | Hojas locales · 23 · Dependencias y formas normales / 58 · Subsistemas |
| Dependencia transitiva | 23, 25, 71 | Hojas locales · 23 · Dependencias y formas normales / 25 · Dependencias y versiones / 71 · Inventario de componentes |
| Desbordamiento de búfer | 11, 29 | Hojas locales · 11 · Gestión de memoria / 29 · Validación de entradas |
| Desfase de reloj | 18, 73 | Hojas locales · 18 · Diagramas temporales / 73 · Línea temporal |
| Desigualdad de Hoeffding | 07, 34 | Hojas locales · 07 · Desigualdades de concentración / 34 · Aprendizaje PAC |
| DevOps | 25, 28 | Hojas locales · 25 · Tareas y versiones / 28 · Pruebas automáticas |
| Diagrama de Bode | 16, 43 | Hojas locales · 16 · Realimentación y estabilidad / 43 · Espacio de estados |
| Difusión de innovaciones | 59, 66 | Hojas locales · 59 · Evaluar adopción tecnológica / 66 · Medir brechas de adopción |
| Dilema del prisionero | 41, 52 | Hojas locales · 41 · Juegos matriciales / 52 · Estrategias dominantes |
| Diseño de experimentos | 08, 48 | Hojas locales · 08 · Búsqueda en rejilla / 48 · Controles y repetición |
| Diseño factorial | 08, 48 | Hojas locales · 08 · Búsqueda en rejilla / 48 · Ablaciones y análisis de sensibilidad |
| Distancia euclídea | 02, 06 | Hojas locales · 02 · Puntos y distancias / 06 · Espacios duales |
| Distribución conjunta | 07, 67 | Hojas locales · 07 · Densidades y distribuciones conjuntas / 67 · Distribuciones de probabilidad |
| Distribución uniforme | 07, 67 | Hojas locales · 07 · Densidades y distribuciones conjuntas / 67 · Distribuciones de probabilidad |
| EDSAC | 01, 19 | Hojas locales · 01 · Programa almacenado y tiempo compartido / 19 · Programa almacenado |
| EDVAC | 19, 75 | Hojas locales · 19 · Programa almacenado / 75 · Primeras máquinas electrónicas |
| ENIAC | 01, 75 | Hojas locales · 01 · Programa almacenado y tiempo compartido / 75 · Primeras máquinas electrónicas |
| Enlazador | 11, 15 | Hojas locales · 11 · Compilación y enlazado / 15 · Bytecode |
| Entropía conjunta | 09, 67 | Hojas locales · 09 · Sorpresa y entropía / 67 · Identidades de información |
| Entropía cruzada | 09, 37 | Hojas locales · 09 · Sorpresa y entropía / 37 · Entropía cruzada y perplejidad |
| Erlang | 14, 51 | Desarrollo en 51 y referencias · 14 · Comparar expresividad con un caso común / 51 · Erlang y Elixir |
| Error cuadrático medio | 07, 34 | Hojas locales · 07 · Sesgo y variabilidad / 34 · Cuantificar incertidumbre de una comparación |
| Error de omisión | 24, 36 | Hojas locales · 24 · Mensajes y fallos parciales / 36 · Comparar familias de errores |
| Escalado de Dennard | 16, 19 | Hojas locales · 16 · Contrastar límites físicos de escalado / 19 · Latencia y rendimiento sostenido |
| Escenario de pérdida | 56, 74 | Hojas locales · 56 · Análisis STPA / 74 · Probabilidad e impacto |
| Esquema explícito | 30, 63 | Hojas locales · 30 · Esquemas y tipos / 63 · Discretización temporal |
| Estabilidad de Lyapunov | 05, 43 | Hojas locales · 05 · Estabilidad y rigidez / 43 · Estabilidad |
| Estado de creencia | 33, 41 | Hojas locales · 33 · Observabilidad parcial / 41 · Observabilidad parcial |
| Estado de proceso | 20, 73 | Desarrollo en 20 y referencias · 20 · PID y estados / 73 · Forense de memoria |
| Estado de revocación | 29, 69 | Hojas locales · 29 · Certificados y TLS / 69 · Cadena de certificados |
| Estadística descriptiva | 07, 30 | Hojas locales · 07 · Población y muestra / 30 · Descripción de variables |
| Evidencia negativa | 03, 48 | Hojas locales · 03 · Pregunta y evidencia / 48 · Línea base y evidencia |
| Expresiones regulares | 10, 51 | Desarrollo en 51 y referencias · 10 · Automatización con pruebas / 51 · Expresiones regulares |
| FCFS | 20, 77 | Hojas locales · 20 · Colas de listos / 77 · Secuenciación de tareas |
| FP8 | 19, 38 | Hojas locales · 19 · Unidades tensoriales / 38 · Formatos numéricos / 38 · Precisión numérica |
| FPGA | 18, 19 | Hojas locales · 18 · Síntesis en FPGA / 19 · Bloques y memoria local |
| Factor de conocimiento | 29, 68 | Hojas locales · 29 · Factores de autenticación / 68 · Factores de autenticación |
| Factor de posesión | 29, 68 | Hojas locales · 29 · Factores de autenticación / 68 · Factores de autenticación |
| Falsa aceptación | 39, 68 | Hojas locales · 39 · Evaluar fallos de supervisión en simulación / 68 · Medir errores de vinculación |
| Falso rechazo | 39, 68 | Hojas locales · 39 · Evaluar fallos de supervisión en simulación / 68 · Medir errores de vinculación |
| Forma canónica | 14, 18 | Hojas locales · 14 · Expresión y valor / 18 · Mapas de Karnaugh |
| Fotolitografía | 16, 18 | Hojas locales · 16 · Inversor CMOS / 18 · Circuito integrado |
| Fragmentación | 20, 24 | Hojas locales · 20 · Tablas multinivel y fallos / 24 · Distribución por rango |
| Frecuencia de reporte | 61, 74 | Hojas locales · 61 · Medir autonomía de uso / 74 · Medidas de cultura |
| Fuente primaria | 45, 73 | Hojas locales · 45 · Procedencia de afirmaciones / 73 · Origen de evidencia |
| Funciones recursivas | 13, 75 | Desarrollo en 75 y referencias · 13 · Cálculo lambda / 75 · Fundadores de la computabilidad |
| Función | 02, 10 | Sentidos distintos en matemáticas y programación · 02 · Inversa y funciones por tramos / 10 · Funciones y recursión |
| Función inyectiva | 02, 04 | Hojas locales · 02 · Función / 04 · Inyección y sobreyección |
| Función sobreyectiva | 02, 04 | Hojas locales · 02 · Función / 04 · Inyección y sobreyección |
| Fuzzing | 25, 29 | Hojas locales · 25 · Medir defectos detectados por técnica / 29 · Diseño seguro y revisión |
| GCC | 11, 15 | Hojas locales · 11 · Reproducir fallos entre compiladores / 15 · Medir calidad del código emitido |
| GELU | 35, 37 | Hojas locales · 35 · Funciones rectificadas / 37 · Funciones de activación del MLP |
| GPGPU | 19, 21 | Hojas locales · 19 · CPU y GPU / 21 · Analizar trazas de ejecución |
| Ganancia de información | 34, 41 | Hojas locales · 34 · Árbol de decisión / 41 · Medir el valor de información adicional |
| Gestión de incidentes | 28, 59 | Hojas locales · 28 · Presupuesto de error e incidentes / 59 · Gestión de problemas |
| Go | 14, 51 | Desarrollo en 51 y referencias · 14 · Procedimientos / 51 · Go y Zig |
| Grace Hopper | 01, 75 | Hojas locales · 01 · Programa almacenado y tiempo compartido / 75 · Compilación inicial |
| GraphQL | 27, 51 | Desarrollo en 51 y referencias · 27 · Evolución de esquemas / 51 · GraphQL |
| HNSW | 36, 38 | Hojas locales · 36 · Recuperación densa e híbrida / 38 · Búsqueda aproximada de vecinos |
| Haskell | 14, 51 | Desarrollo en 51 y referencias · 14 · Funciones de orden superior / 51 · Haskell y Clojure |
| Herencia de permisos | 29, 68 | Hojas locales · 29 · Permisos mínimos / 68 · Listas de control de acceso |
| Homofilia | 47, 61 | Hojas locales · 47 · Grafos sociales / 61 · Estudiar sesgo de participación |
| IEEE 754 | 18, 75 | Hojas locales · 18 · Coma flotante / 18 · Punto fijo y flotante IEEE 754 / 75 · IEEE Standards Association |
| IEEE 802.11 | 22, 75 | Hojas locales · 22 · Conmutación, VLAN y Wi-Fi / 75 · IEEE Standards Association |
| IRI | 36, 65 | Hojas locales · 36 · Entidades y enlaces / 65 · URI |
| Idempotencia | 06, 27 | Hojas locales · 06 · Proyectores y regularización / 27 · Evolución de esquemas |
| Identidad declarada | 29, 68 | Hojas locales · 29 · Autenticación y autorización / 68 · Sujeto e identificador |
| Influencia social | 47, 64 | Hojas locales · 47 · Difusión de información / 64 · Vecindad local |
| Interfaz de línea de comandos | 10, 31 | Hojas locales · 10 · Terminal y argumentos / 31 · Medir velocidad y errores |
| Intervalo de predicción | 38, 48 | Hojas locales · 38 · Ajustar curvas a varias escalas pequeñas / 48 · Percentiles y variabilidad |
| Invariante de bucle | 03, 12, 26 | Hojas locales · 03 · Invariantes / 12 · Corrección de algoritmos / 26 · Invariantes de bucle |
| Isabelle | 03, 26 | Hojas locales · 03 · Mecanizar una prueba / 26 · Tácticas |
| JSON | 27, 51 | Desarrollo en 51 y referencias · 27 · Recursos y JSON / 51 · JSON y TOML |
| JavaScript | 14, 27 | Desarrollo en 27 y referencias · 14 · Funciones de orden superior / 27 · DOM y eventos |
| Jerarquía de roles | 29, 68 | Hojas locales · 29 · Roles y atributos / 68 · Control por roles |
| Kotlin | 27, 51 | Desarrollo en 51 y referencias · 27 · Android / 51 · Kotlin y nulabilidad |
| LINPACK | 19, 21 | Hojas locales · 19 · Validar un cuello de botella / 21 · Nodo y clúster |
| LLVM IR | 15, 51 | Hojas locales · 15 · SSA y dominadores / 51 · Julia y despacho múltiple |
| LOINC | 45, 66 | Hojas locales · 45 · Terminologías / 66 · Terminologías clínicas |
| LaTeX | 48, 51 | Desarrollo en 51 y referencias · 48 · Informe técnico / 51 · LaTeX y macros |
| Lean | 03, 26 | Hojas locales · 03 · Asistentes de demostración / 03 · Mecanizar una prueba / 26 · Tácticas |
| Lema | 03, 48 | Hojas locales · 03 · Hipótesis y conclusión / 48 · Lema y demostración |
| Ley de Gustafson | 19, 21 | Hojas locales · 19 · Ley de Amdahl / 21 · Robo de trabajo |
| Ley de Little | 07, 22 | Hojas locales · 07 · Procesos de Poisson y colas / 22 · Evaluar percentiles extremo a extremo |
| Ley de potencias | 47, 64 | Hojas locales · 47 · Grafos sociales / 64 · Distribución de grados |
| Leyes de De Morgan | 03, 18 | Hojas locales · 03 · Tablas y equivalencias / 18 · Tablas y leyes de De Morgan |
| Make | 11, 25 | Hojas locales · 11 · Cabeceras y unidades de traducción / 25 · Sistema de compilación |
| Manchester Baby | 01, 75 | Hojas locales · 01 · Programa almacenado y tiempo compartido / 75 · Primeras máquinas electrónicas |
| Mapa de calor | 31, 45 | Hojas locales · 31 · Visualización multivariable e incertidumbre / 45 · Visualización de matrices |
| Marco muestral | 07, 48 | Hojas locales · 07 · Población y muestra / 48 · Método y supuestos |
| Masa crítica | 47, 64 | Hojas locales · 47 · Efectos de red / 64 · Modelo de umbral |
| Matriz de trazabilidad | 25, 56 | Hojas locales · 25 · Trazabilidad y conflictos / 56 · Trazabilidad de evidencias |
| Matriz fundamental | 05, 40 | Hojas locales · 05 · Sistemas lineales / 40 · Geometría epipolar |
| MeSH | 45, 66 | Hojas locales · 45 · Terminologías / 66 · Terminologías clínicas |
| Memoria de trabajo | 31, 44 | Hojas locales · 31 · Carga cognitiva / 44 · Atención y memoria |
| Memoria flash | 19, 42 | Hojas locales · 19 · Unidad de estado sólido / 42 · Modos de bajo consumo |
| Memoria unificada | 19, 21 | Hojas locales · 19 · Von Neumann y Harvard / 21 · Transferencias |
| MessagePort | 27, 61 | Hojas locales · 27 · AbortController … MessagePort / 61 · BroadcastChannel … PresentationRequest |
| Modelo de difusión | 35, 44 | Desarrollo en 35 y referencias · 35 · Modelos generativos / 35 · Difusión y flujos normalizantes / 44 · Acumulación de evidencia |
| Modo degradado | 56, 70 | Hojas locales · 56 · Evaluar degradación controlada / 70 · Contrastar estados seguros |
| Muestreo de Gibbs | 08, 33 | Hojas locales · 08 · Muestreo por cadenas de Markov / 33 · Inferencia aproximada |
| Multiplicadores de Lagrange | 05, 08 | Hojas locales · 05 · Hessianos y curvatura / 08 · Optimización |
| Mundo pequeño | 47, 64 | Hojas locales · 47 · Difusión de información / 64 · Watts–Strogatz |
| Método de Morris | 48, 58 | Hojas locales · 48 · Ablaciones y análisis de sensibilidad / 58 · Estimar sensibilidad del diseño |
| Módulo complejo | 02, 49 | Hojas locales · 02 · Números complejos y rotación / 49 · Plano complejo |
| NTP | 22, 24 | Hojas locales · 22 · Medir coste de resolución y conexión / 24 · Relojes físicos |
| Navaja de Occam | 03, 34 | Hojas locales · 03 · Pregunta y evidencia / 34 · Contrastar cotas con error observado |
| Núcleo | 06, 20 | Hojas locales · 06 · Rango y núcleo / 20 · Usuario y núcleo |
| OCaml | 14, 51 | Desarrollo en 51 y referencias · 14 · Procedimientos / 51 · OCaml y F# |
| Observabilidad | 25, 28, 43 | Hojas locales · 25 · Refactorización / 28 · Métricas y registros / 43 · Espacio de estados |
| Odometría visual | 40, 43 | Hojas locales · 40 · Estéreo y profundidad / 43 · Odometría |
| PROV-O | 30, 45 | Desarrollo en 45 y referencias · 30 · Trazabilidad de transformaciones / 45 · Procedencia de afirmaciones |
| Paginación | 19, 20 | Hojas locales · 19 · Memoria virtual en hardware / 20 · Páginas y marcos |
| Parada segura | 56, 70 | Hojas locales · 56 · Estado seguro / 70 · Interbloqueo de seguridad |
| Paradoja de Simpson | 07, 30 | Hojas locales · 07 · Asociación y causa / 30 · Cruces y anomalías |
| Paso fijo | 08, 32 | Hojas locales · 08 · Descenso de gradiente / 32 · Bucle de actualización |
| Percepción | 33, 44 | Hojas locales · 33 · Estado y acción / 44 · Percepción y acción |
| Pila de llamadas | 10, 19 | Hojas locales · 10 · Comparar modelos de ejecución / 19 · Saltos, pila y llamadas |
| Planificación de movimiento | 33, 43 | Hojas locales · 33 · Planificación temporal / 43 · Planificación de rutas |
| Prerregistro | 03, 48 | Hojas locales · 03 · Replicar una afirmación publicada / 48 · Prerregistrar y ejecutar una réplica |
| Prioridad científica | 01, 48 | Hojas locales · 01 · Contrastar dos historias con fuentes primarias / 48 · Defender una contribución y sus límites |
| Prioridad de incidente | 29, 73 | Hojas locales · 29 · Clasificación de incidentes / 73 · Priorización por impacto |
| Probabilidad de mejora | 08, 41 | Hojas locales · 08 · Optimización bayesiana / 41 · Evaluar estabilidad entre semillas |
| Problema de la mochila | 12, 13 | Hojas locales · 12 · Fuerza bruta / 13 · Lista de problemas NP-completos |
| Programación dinámica | 12, 41 | Hojas locales · 12 · Voraces y programación dinámica / 41 · Valor de un estado |
| Programación estructurada | 10, 14 | Hojas locales · 10 · Comparar modelos de ejecución / 14 · Objetos y composición |
| Programación orientada a eventos | 14, 27 | Hojas locales · 14 · Procedimientos / 27 · Bucle de eventos |
| Prolog | 33, 51 | Desarrollo en 51 y referencias · 33 · Inferencia simbólica / 51 · Prolog |
| PromQL | 23, 28 | Desarrollo en 28 y referencias · 23 · Grafos y series temporales / 28 · Validar un objetivo con datos |
| Propietario de servicio | 59, 73 | Hojas locales · 59 · Catálogo de servicios / 73 · Activo supervisado |
| Préstamo compartido | 14, 71 | Hojas locales · 14 · Préstamos y tiempos de vida / 71 · Garantías de propiedad |
| Préstamo exclusivo | 14, 71 | Hojas locales · 14 · Préstamos y tiempos de vida / 71 · Garantías de propiedad |
| Puerta NAND | 18, 19 | Desarrollo en 19 y referencias · 18 · XOR, NAND y NOR / 19 · Latch SR |
| Punto de aplicación de políticas | 68, 69 | Hojas locales · 68 · Arquitectura XACML / 69 · Confianza cero |
| Punto de contacto | 43, 74 | Hojas locales · 43 · Poses de agarre / 74 · Contenido de notificación |
| PyPy | 10, 51 | Hojas locales · 10 · Comparar modelos de ejecución / 51 · Medir especialización dinámica |
| Python | 10, 14, 51 | Desarrollo en 51 y referencias · 10 · Python y módulos / 14 · Objetos y composición / 51 · Python y Bash |
| R | 19, 51 | Desarrollo en 51 y referencias · 19 · Formatos base RISC-V / 51 · R y vectores |
| RISC-V | 19, 51 | Desarrollo en 51 y referencias · 19 · Ensamblador RISC-V / 51 · Ensamblador RISC-V |
| Reautenticación | 29, 68 | Hojas locales · 29 · Duración de sesión / 68 · Caducidad de sesión |
| Red de distribución de contenidos | 22, 28 | Hojas locales · 22 · Redes superpuestas / 28 · Comparar coste por solicitud |
| Redondeo doble | 02, 18 | Hojas locales · 02 · Cotas de redondeo / 18 · Cuantificar pérdidas de precisión |
| Registro de cambios | 30, 73 | Hojas locales · 30 · Procesamiento incremental / 73 · Familias de registros |
| Registro de decisiones | 29, 39, 73 | Hojas locales · 29 · Evaluar un simulacro documentado / 39 · Evaluación de riesgos y trazabilidad / 73 · Automatización supervisada |
| Registro de eventos | 10, 59 | Hojas locales · 10 · Reducción de casos fallidos / 59 · Minería de procesos |
| Registro de revisión | 56, 71 | Hojas locales · 56 · Trazabilidad de evidencias / 71 · Artefactos del SSDF |
| Regla de la cadena | 05, 35, 67 | Hojas locales · 05 · Derivada / 05 · Reglas y cadena / 35 · Grafo computacional / 67 · Identidades de información |
| Regla del cociente | 04, 05 | Hojas locales · 04 · Suma y producto / 05 · Reglas y cadena |
| Reordenamiento | 22, 38 | Desarrollo en 38 y referencias · 22 · Comparar flujos con pérdida simulada / 38 · Recuperación y reranking |
| Resolutor recursivo | 22, 69 | Hojas locales · 22 · Sistema de nombres de dominio / 69 · Resolución de nombres |
| Retículo | 04, 26 | Hojas locales · 04 · Anillos y cuerpos / 26 · Flujo de control |
| Revisión humana | 39, 66 | Hojas locales · 39 · Limitaciones y supervisión / 66 · Evaluar mecanismos de reclamación |
| Revisión periódica | 29, 39, 77 | Hojas locales · 29 · Comprobar políticas de acceso / 39 · Auditoría y seguimiento / 77 · Punto de pedido |
| Revisión por pares | 25, 71 | Hojas locales · 25 · Revisión de código / 71 · Revisión de código seguro |
| Riesgo remanente | 39, 74 | Hojas locales · 39 · Comprobar eficacia de controles / 74 · Riesgo residual |
| Rust | 14, 51 | Desarrollo en 51 y referencias · 14 · Objetos y composición / 51 · Rust y propiedad |
| SBOM | 28, 29 | Desarrollo en 28 y referencias · 28 · Artefactos versionados / 29 · Seguridad de la cadena de suministro |
| SELECT | 22, 23, 36 | Hojas locales · 22 · IMAP / 23 · Selección y filtros / 36 · Formas SPARQL |
| SNOMED CT | 45, 66 | Hojas locales · 45 · Terminologías / 66 · Terminologías clínicas |
| SPARQL | 36, 51 | Hojas locales · 36 · Consultas SPARQL / 51 · Comparar semánticas de consulta |
| SPDX | 28, 71 | Hojas locales · 28 · SBOM / 71 · SBOM |
| SPEC CPU | 19, 48 | Hojas locales · 19 · Contrastar diseños para una carga / 48 · Reproducir resultados en otra máquina |
| SPICE | 16, 53 | Hojas locales · 16 · Incertidumbre metrológica / 53 · Simular integridad de señal |
| SQLite | 23, 27 | Hojas locales · 23 · Contrastar consultas equivalentes / 27 · Almacenamiento local |
| STREAM | 19, 22 | Hojas locales · 19 · Validar un cuello de botella / 22 · QUIC frames |
| Scheme | 14, 51 | Desarrollo en 51 y referencias · 14 · Programación lógica y declarativa / 51 · Lisp, Scheme y Racket |
| Seguimiento ocular | 31, 32 | Hojas locales · 31 · Experimentos controlados / 32 · Renderizado foveado |
| Sensibilidad global | 29, 58 | Hojas locales · 29 · Privacidad diferencial / 58 · Estimar sensibilidad del diseño |
| Sensor | 42, 61 | Hojas locales · 42 · Fusión de sensores / 61 · Gyroscope … SVGAnimateMotionElement |
| Separación de dominios | 67, 69 | Hojas locales · 67 · Composición autenticada / 69 · Evaluar separación inalámbrica |
| Serie de Fourier | 05, 17 | Hojas locales · 05 · Serie geométrica / 17 · Transformadas de Fourier |
| Sesgo algorítmico | 39, 47 | Hojas locales · 39 · Preferencias humanas / 47 · Sesgos de representación |
| Sesgo cognitivo | 03, 44 | Hojas locales · 03 · Validez interna y externa / 44 · Inferencia predictiva |
| Sesgo de cobertura | 30, 47 | Hojas locales · 30 · Sesgos de selección / 47 · Sesgos de representación |
| Sesgo de supervivencia | 30, 47 | Hojas locales · 30 · Sesgos de selección / 47 · Sesgos de representación |
| Shell de Unix | 10, 20 | Desarrollo en 20 y referencias · 10 · Línea de comandos / 20 · Jerarquía y shell |
| SiLU | 35, 37 | Hojas locales · 35 · Funciones rectificadas / 37 · Funciones de activación del MLP |
| Signo y magnitud | 18, 50 | Hojas locales · 18 · Punto fijo y flotante IEEE 754 / 50 · Enteros largos |
| Sincronización diferida | 27, 38 | Hojas locales · 27 · Sincronización sin conexión / 38 · Acumulación de gradiente |
| Sintaxis | 01, 14 | Hojas locales · 01 · Sintaxis y semántica / 14 · Expresión y valor |
| Sistema autónomo | 22, 69 | Hojas locales · 22 · OSPF y BGP / 69 · Origen de rutas |
| Smalltalk-72 | 51, 75 | Hojas locales · 51 · Influencia de Smalltalk / 75 · Systems Science Laboratory |
| Smalltalk-80 | 51, 75 | Hojas locales · 51 · Influencia de Smalltalk / 75 · Systems Science Laboratory |
| Suavizado exponencial | 30, 42 | Hojas locales · 30 · Promedios móviles / 42 · Calibración y filtrado |
| Subasta de Vickrey | 47, 52 | Hojas locales · 47 · Diseño de mecanismos / 52 · Mecanismo VCG |
| Suma geométrica finita | 02, 05 | Hojas locales · 02 · Sucesiones y sumatorias / 05 · Serie geométrica |
| Superposición | 39, 46 | Hojas locales · 39 · Circuitos y superposición / 46 · Amplitud y fase |
| SystemVerilog | 18, 51 | Hojas locales · 18 · Síntesis en FPGA / 51 · Verilog |
| TF32 | 19, 38 | Hojas locales · 19 · Unidades tensoriales / 38 · Precisión numérica |
| TLS | 22, 29 | Hojas locales · 22 · URL y DNS / 29 · Certificados y TLS |
| Tabla de páginas | 19, 20 | Hojas locales · 19 · Memoria virtual en hardware / 20 · Páginas y marcos |
| Tamaño de lote | 37, 38 | Desarrollo en 38 y referencias · 37 · Ejes del lote / 38 · Objetivo y lote |
| Tecnología de asistencia | 31, 47 | Hojas locales · 31 · Documentar barreras con usuarios / 47 · Barreras de acceso |
| Temporizador de vigilancia | 42, 56 | Hojas locales · 42 · Interrupciones y DMA / 56 · Detección de fallos |
| Teorema CAP | 23, 24 | Hojas locales · 23 · Claves de distribución / 24 · Recuperación y límites de CAP |
| Teorema chino del resto | 04, 12 | Hojas locales · 04 · Teoría de números / 12 · Convolución y FFT |
| Teorema maestro | 04, 12 | Hojas locales · 04 · Recurrencias de división / 12 · O, Ω y Θ |
| Teoría de colas | 07, 22 | Hojas locales · 07 · Procesos de Poisson y colas / 22 · Colas y variación del retardo |
| ThreadSanitizer | 11, 21 | Hojas locales · 11 · Depurador y sanitizadores / 21 · Procesos e hilos |
| Tiempo de inactividad | 21, 68 | Hojas locales · 21 · Medir equilibrio de carga / 68 · Caducidad de sesión |
| Tiempo de proceso | 30, 77 | Hojas locales · 30 · Evento y marca temporal / 77 · Tarea y duración |
| Tiempo de subida | 18, 42 | Hojas locales · 18 · Retardos de propagación / 42 · Comparar latencia local y remota |
| Tiempo máximo tolerable | 59, 73 | Hojas locales · 59 · Medir continuidad del servicio / 73 · Objetivos de recuperación |
| Tipo primitivo | 10, 14 | Hojas locales · 10 · Valores y tipos / 14 · Tipos básicos |
| Transformada rápida de Fourier | 12, 17 | Hojas locales · 12 · Convolución y FFT / 17 · Transformadas de Fourier |
| TrueTime | 23, 24 | Hojas locales · 23 · Transacciones geodistribuidas / 24 · Instantáneas distribuidas |
| TypeScript | 27, 51 | Desarrollo en 51 y referencias · 27 · HTML semántico / 51 · JavaScript y TypeScript |
| U-Net | 35, 40 | Hojas locales · 35 · Red neuronal convolucional / 40 · Segmentadores |
| UMLS | 45, 66 | Hojas locales · 45 · Terminologías / 66 · Terminologías clínicas |
| UTF-8 | 11, 37 | Hojas locales · 11 · Codificación de caracteres / 37 · Unicode |
| Unicode | 11, 37 | Desarrollo en 37 y referencias · 11 · Codificación de caracteres / 37 · Texto y bytes |
| Uniones | 11, 23 | Hojas locales · 11 · Enlace y símbolos / 23 · Uniones y agregación |
| VHDL | 18, 51 | Desarrollo en 51 y referencias · 18 · Lenguaje de descripción de hardware / 18 · HDL y banco de pruebas / 51 · VHDL |
| Validez de consenso | 24, 70 | Hojas locales · 24 · Acuerdo y líder / 70 · Propiedades de acuerdo |
| Validez de constructo | 03, 48 | Hojas locales · 03 · Validez interna y externa / 48 · Amenazas a la validez |
| Ventana deslizante | 12, 22, 30 | Hojas locales · 12 · Ramificación y poda / 22 · Protocolo de control de transmisión / 30 · Ventanas |
| Verilator | 18, 51 | Hojas locales · 18 · Evaluar área, potencia y frecuencia / 51 · Verilog |
| Verilog | 18, 51 | Desarrollo en 51 y referencias · 18 · Lenguaje de descripción de hardware / 18 · Diagramas temporales / 51 · Verilog |
| Visualización de datos | 30, 31 | Hojas locales · 30 · Almacenes y lagos de datos / 31 · Visualización multivariable e incertidumbre |
| Warp | 19, 21 | Hojas locales · 19 · SIMD y SIMT / 21 · Hilos y bloques |
| WebRTC | 22, 61 | Desarrollo en 61 y referencias · 22 · HTTP/2, HTTP/3 y CDN / 61 · Coordinación distribuida |
| World Wide Web | 01, 27 | Hojas locales · 01 · Internet, software libre y nube / 27 · HTML semántico |
| Yosys | 18, 51 | Hojas locales · 18 · Evaluar área, potencia y frecuencia / 51 · Contrastar síntesis de circuitos |
| Zig | 14, 51 | Desarrollo en 51 y referencias · 14 · Comparar expresividad con un caso común / 51 · Go y Zig |
| cgroups | 20, 28 | Hojas locales · 20 · Jerarquía y shell / 28 · Espacios de nombres y cgroups |
| display | 10, 27 | Hojas locales · 10 · Inspección de GDB / 27 · align-content … flex-direction |
| eBPF | 20, 22 | Hojas locales · 20 · Reproducir una regresión de rendimiento / 22 · Redes programables |
| epoll | 11, 20 | Desarrollo en 11 y referencias · 11 · E/S multiplexada / 20 · E/S asíncrona y colas |
| fsync | 11, 20 | Hojas locales · 11 · Descriptores POSIX / 20 · Diario y consistencia |
| gRPC | 24, 27 | Desarrollo en 24 y referencias · 24 · RPC y serialización / 27 · Versionado e idempotencia |
| prov:Activity | 45, 65 | Hojas locales · 45 · PROV-O / 65 · prov:Activity … prov:EmptyCollection |
| prov:Agent | 45, 65 | Hojas locales · 45 · PROV-O / 65 · prov:Activity … prov:EmptyCollection |
| prov:Entity | 45, 65 | Hojas locales · 45 · PROV-O / 65 · prov:End … prov:PrimarySource |
| prov:wasAttributedTo | 45, 65 | Hojas locales · 45 · PROV-O / 65 · prov:wasAttributedTo … prov:wasStartedBy |
| prov:wasDerivedFrom | 45, 65 | Hojas locales · 45 · PROV-O / 65 · prov:wasAttributedTo … prov:wasStartedBy |
| pyperf | 48, 55 | Hojas locales · 48 · Reproducir resultados en otra máquina / 55 · Microbenchmarks |
| pytest | 10, 25 | Desarrollo en 10 y referencias · 10 · Automatización con pruebas / 25 · Marcos de pruebas |
| seL4 | 20, 26 | Hojas locales · 20 · Micronúcleo y núcleo monolítico / 26 · Inducción mecanizada |
| seccomp | 28, 29 | Hojas locales · 28 · Aislamiento y cuotas / 29 · Aislamiento y supervisión |
| select | 11, 27 | Hojas locales · 11 · E/S multiplexada / 27 · Controles HTML |
| skos:closeMatch | 36, 65 | Hojas locales · 36 · Alineación de ontologías / 65 · skos:Collection … skos:definition |
| skos:exactMatch | 36, 65 | Hojas locales · 36 · Alineación de ontologías / 65 · skos:editorialNote … skos:narrowMatch |
| static | 11, 21 | Hojas locales · 11 · Duración de almacenamiento / 21 · OpenMP schedule |
| strace | 11, 20 | Hojas locales · 11 · Medir costes de cruce al núcleo / 20 · procfs y sysfs |
| switch | 15, 32 | Hojas locales · 15 · Terminadores LLVM / 32 · switch … view |
| systemd | 20, 28 | Desarrollo en 20 y referencias · 20 · Arranque y servicios / 28 · Usuarios y permisos |
| transformer_lens.model_bridge.generalized_components.position_embedding_hooks_mixin | 37, 39 | Hojas locales · 37 · transformer_lens.model_bridge.generalized_components.position_embedding_hooks_mixin … transformer_lens.model_bridge.generalized_components.symbolic / 39 · transformer_lens.cache.key_value_cache … transformer_lens.tools.analysis.jacobian_lens_coordinate_patch |
| transformers.AutoModelForVisualQuestionAnswering | 37, 40 | Hojas locales · 37 · transformers.AutoModelForTextEncoding … transformers.AutoModelForVisualQuestionAnswering / 40 · transformers.AutoModelForObjectDetection … transformers.AutoModelForImageTextToText |
| vDSO | 11, 20 | Hojas locales · 11 · Medir costes de cruce al núcleo / 20 · Llamadas al sistema |
| waitpid | 11, 20 | Hojas locales · 11 · Descriptores y llamadas al sistema / 20 · Espera de hijos |
| x86-64 | 19, 51 | Desarrollo en 51 y referencias · 19 · Comparar densidad de instrucciones / 51 · Ensamblador x86-64 |
| Ámbito | 10, 15 | Hojas locales · 10 · Función / 15 · Tabla de símbolos |
| Árbol B | 12, 23 | Hojas locales · 12 · Recorridos / 23 · Árboles B+ y LSM |
| Épsilon de máquina | 08, 18 | Hojas locales · 08 · Diseñar un ensayo de precisión / 18 · Coma flotante |

## Repeticiones dentro de una sola área

Se conservan como entradas de consulta en contextos distintos. La tabla permite revisar si las dos rutas siguen justificadas.

| Título | Ubicaciones |
| --- | --- |
| #include | 11 · Preprocesador de C / 11 · Directivas del preprocesador |
| /proc/PID/stat | 20 · Reconstruir el ciclo de un proceso / 20 · /proc/PID/stat … /proc/PID/numa_maps |
| /proc/PID/status | 20 · PID y estados / 20 · /proc/PID/stat … /proc/PID/numa_maps |
| 1F1B | 38 · Paralelismo de canalización / 38 · Partición tensorial, de etapas y de estados |
| A2C | 41 · Actor-crítico y PPO / 41 · Actor-crítico |
| AES | 29 · Cifrado simétrico / 29 · Claves simétricas y públicas |
| ALiBi | 37 · Codificación posicional / 37 · RoPE y posiciones relativas |
| AWQ | 38 · Cuantización / 38 · Cuantización de pesos |
| Acelerómetro | 42 · IMU / 42 · Unidad de medición inercial |
| Algoritmo de Kruskal | 12 · Árbol de expansión mínima / 12 · Comparar algoritmos en grafos dispersos |
| Algoritmo de Prim | 12 · Árbol de expansión mínima / 12 · Comparar algoritmos en grafos dispersos |
| Alloy | 26 · Sistemas de especificación / 26 · Comparar dos especificaciones |
| Ansible | 28 · Automatización declarativa / 28 · Gestión de configuración |
| Análisis de componentes principales | 34 · Aprendizaje no supervisado / 34 · Reducción de dimensionalidad |
| Archivo objeto | 11 · Compilación y enlazado / 11 · Proceso de compilación |
| Aritmética de punteros | 11 · Punteros y arreglos / 11 · Punteros |
| Asignación de registros | 15 · Código muerto / 15 · Asignación de registros y ABI |
| Autenticación | 29 · Autenticación y autorización / 29 · Permisos mínimos |
| BBR | 22 · Protocolo de control de transmisión / 22 · Control de congestión |
| BGP | 22 · Enrutamiento / 22 · OSPF y BGP |
| BLEU | 36 · Traducción y resumen / 36 · Traducción automática |
| Bazel | 25 · Compilaciones reproducibles / 25 · Sistema de compilación |
| Bit de paridad | 09 · Detección y corrección de errores / 09 · Paridad y distancia |
| Búsqueda en haz | 37 · Temperatura, top-k y top-p / 37 · Estrategias de decodificación |
| CIELAB | 32 · Espacios de color / 32 · Espacio de color |
| CQRS | 25 · Patrones de integración / 25 · Evaluar escenarios de calidad |
| CSL · event | 48 · CSL · entry … CSL · map / 48 · CSL · container-title … CSL · ISSN |
| CUBIC | 22 · Protocolo de control de transmisión / 22 · Control de congestión |
| Campo receptivo | 35 · Convoluciones / 35 · Red neuronal convolucional |
| Canal cuántico | 46 · Teleportación y canales / 46 · Descoherencia |
| Cassandra | 23 · Documentos y columnas / 23 · Medir conflictos y disponibilidad |
| Clausura transitiva | 04 · Relaciones de equivalencia / 04 · Relaciones |
| Completitud funcional | 18 · Minimización lógica / 18 · Universalidad |
| Composición de funciones | 02 · Gráficas y composición / 02 · Función |
| Compromiso sesgo-varianza | 34 · Sesgo, varianza y regularización / 34 · Generalización |
| Condición de carrera | 21 · Intercalado y carreras / 21 · Sección crítica |
| Conjunto numerable | 04 · Teoría de conjuntos / 04 · Cardinalidad y diagonalización |
| Conjunto potencia | 04 · Teoría de conjuntos / 04 · Pertenencia y subconjuntos |
| Control de congestión | 22 · TCP / 22 · Protocolo de control de transmisión / 22 · Congestión y QUIC |
| Criptografía de curva elíptica | 29 · Criptografía de clave pública / 29 · Protocolos estándar y bibliotecas |
| Cypher | 23 · Grafos y series temporales / 23 · Base de datos orientada a grafos |
| Cálculo lambda | 14 · Programación funcional / 14 · Alcance y clausuras |
| D3 · force | 32 · Bucle de actualización / 32 · D3 · simulation.randomSource … D3 · collide.iterations |
| DDPM | 35 · Difusión y flujos normalizantes / 35 · Modelo de difusión |
| Decaimiento coseno | 38 · Programación de la tasa de aprendizaje / 38 · Calentamiento y checkpoints |
| Derivada parcial | 05 · Derivada / 05 · Derivadas parciales |
| Detección de objetos | 40 · Filtros y bordes / 40 · Detección y segmentación |
| Deuda técnica | 25 · Convenciones / 25 · Deuda técnica y sistemas heredados |
| Diseño centrado en el usuario | 31 · Tareas y contexto / 31 · Modelos mentales |
| Distancia de edición | 12 · Divide y vencerás / 12 · Tries y prefijos |
| Distribución binomial | 07 · Distribuciones / 07 · Densidades y distribuciones conjuntas |
| Distribución de Poisson | 07 · Distribuciones / 07 · Densidades y distribuciones conjuntas |
| Distribución exponencial | 07 · Distribuciones / 07 · Densidades y distribuciones conjuntas |
| Distribución normal | 07 · Distribuciones / 07 · Distribuciones discretas |
| Docker | 28 · Motor de contenedor / 28 · Volúmenes y redes |
| Efector final | 43 · Cinemática directa e inversa / 43 · Pinzas y objetos |
| FFmpeg blurdetect | 60 · FFmpeg atadenoise … FFmpeg deconvolve / 60 · FFmpeg blackdetect … FFmpeg identity |
| FFmpeg colorcorrect | 60 · FFmpeg chromahold … FFmpeg colorkey / 60 · FFmpeg blackdetect … FFmpeg identity |
| FP16 | 38 · Precisión numérica / 38 · Formatos numéricos |
| FP32 | 38 · Precisión numérica / 38 · Formatos numéricos |
| FinFET | 16 · Familias de transistor / 16 · Inversor CMOS |
| Formato ELF | 15 · Asignación de registros y ABI / 15 · Clausuras |
| Frama-C | 26 · Lógica de separación / 26 · Medir precisión frente a coste |
| Fuga de memoria | 11 · Gestión de memoria / 11 · Reserva y liberación |
| Función hash | 12 · Tabla hash / 12 · Tablas de dispersión |
| Función inversa | 02 · Inversa y funciones por tramos / 02 · Función |
| Función phi | 15 · Forma SSA / 15 · SSA y dominadores |
| GPTQ | 38 · Cuantización / 38 · Cuantización de pesos |
| GPipe | 38 · Paralelismo de canalización / 38 · Partición tensorial, de etapas y de estados |
| GROUP BY | 23 · Agrupación SQL / 23 · Uniones y agregación |
| GSM8K | 39 · Banco de pruebas / 39 · Evaluaciones de lenguaje |
| GTK | 27 · Ventana y controles / 27 · Toolkit de widgets |
| Gazebo | 43 · Motor de física / 43 · Validar una trayectoria simulada |
| Giróscopo | 42 · IMU / 42 · Unidad de medición inercial |
| Git | 10 · Control de versiones / 10 · Git y diferencias |
| Gradiente | 05 · Derivada / 05 · Derivadas parciales |
| Grafo | 04 · Vértices y aristas / 04 · Teoría de grafos |
| Grafo bipartito | 04 · Planaridad y coloración / 04 · Teoría de grafos |
| Gymnasium | 41 · Acciones y recompensa / 41 · Evaluar estabilidad entre semillas |
| HSV | 32 · Espacios de color / 32 · Espacio de color |
| Herencia de prioridad | 42 · Prioridades e inversión / 42 · Inversión de prioridades |
| Heurística admisible | 33 · Heurísticas y A* / 33 · Búsqueda informada |
| Heurística consistente | 33 · Heurísticas y A* / 33 · Búsqueda informada |
| HumanEval | 39 · Banco de pruebas / 39 · Evaluación de código |
| HyperLogLog | 12 · Estimar falsos positivos / 12 · Flujos de datos y resúmenes |
| IDA* | 33 · Variantes A* / 33 · Búsqueda informada |
| Inicialización de He | 35 · Inicialización y normalización / 35 · Inicialización de pesos |
| Inicialización de Xavier | 35 · Inicialización y normalización / 35 · Inicialización de pesos |
| Inmutabilidad | 14 · Programación funcional / 14 · Modelar propiedad de recursos compartidos |
| Intercambio de claves Diffie-Hellman | 29 · Criptografía de clave pública / 29 · Claves simétricas y públicas |
| Jetpack Compose | 27 · Pantallas y navegación / 27 · Android |
| LED | 16 · Diodos especiales / 16 · Comparar fugas y conmutación |
| LMS | 17 · Filtros adaptativos / 17 · Filtro adaptativo |
| Lectura sucia | 23 · Anomalías de lectura / 23 · Aislamiento y anomalías |
| Lematización | 36 · Palabras y morfología / 36 · Morfología |
| Leyes de Kaplan | 38 · Leyes de escala y presupuesto / 38 · Leyes de escalado |
| Limpieza de datos | 30 · Linaje y contratos de datos / 30 · Almacenes y lagos de datos |
| MMLU | 39 · Banco de pruebas / 39 · Evaluaciones de lenguaje |
| Magnetómetro | 42 · IMU / 42 · Unidad de medición inercial |
| Makefile | 10 · GNU Make / 10 · Medir portabilidad entre entornos |
| Mamba | 37 · Arquitecturas híbridas y de estado / 37 · Modelos de espacio de estados |
| Manipulación directa | 31 · Carga cognitiva / 31 · Patrones de interacción |
| Mecanismo de atención | 37 · Similitud entre vectores / 37 · Transformer |
| Mersenne Twister | 08 · Números pseudoaleatorios / 08 · Generador de números pseudoaleatorios |
| Min-p | 37 · Temperatura, top-k y top-p / 37 · Estrategias de decodificación |
| MinHash | 38 · Limpieza y deduplicación / 38 · Deduplicación |
| Modos de operación | 29 · Cifrado simétrico / 29 · Firmas y cifrado autenticado |
| MongoDB | 23 · Documentos y columnas / 23 · Base de datos documental |
| MuJoCo | 43 · Motor de física / 43 · Validar una trayectoria simulada |
| Máquina de Mealy | 18 · Máquinas de estados / 18 · Máquina de estados finitos |
| Máquina de Moore | 18 · Máquinas de estados / 18 · Máquina de estados finitos |
| Máquina de vectores de soporte | 34 · Aprendizaje supervisado / 34 · Kernels y boosting |
| Métodos HTTP | 22 · HTTP / 22 · HTTP, SMTP e IMAP |
| NS | 22 · ICMPv6 / 22 · Registros DNS |
| Neo4j | 23 · Grafos y series temporales / 23 · Base de datos orientada a grafos |
| ORB | 40 · Descriptores locales / 40 · Correspondencias robustas |
| ORB-SLAM | 43 · Partículas y SLAM / 43 · SLAM |
| Optimización convexa | 08 · Optimización / 08 · Convexidad y suavidad |
| Orquestación de contenedores | 28 · Regiones y zonas / 28 · Réplicas y servicios |
| PCG | 08 · Números pseudoaleatorios / 08 · Generador de números pseudoaleatorios |
| Par trenzado | 22 · Medios físicos / 22 · Medios y tramas |
| Penalización KL | 39 · Aprendizaje por refuerzo con retroalimentación humana / 39 · Modelos de recompensa y RLHF |
| Pequeño teorema de Fermat | 04 · Divisibilidad / 04 · Teoría de números |
| Podman | 28 · Motor de contenedor / 28 · Aislamiento y cuotas |
| Políticas de reemplazo | 19 · Memoria caché / 19 · Asociatividad y reemplazo |
| Prefix tuning | 38 · Ajuste fino eficiente en parámetros / 38 · Adaptadores y LoRA |
| Puntero a función | 11 · Funciones y alcance / 11 · Punteros y arreglos |
| Puntero nulo | 11 · Punteros / 11 · Punteros y arreglos |
| Punto de código | 37 · Texto y bytes / 37 · Unicode |
| Q-learning | 41 · Aprendizaje por refuerzo / 41 · SARSA y Q-learning |
| Qt | 27 · Ventana y controles / 27 · Toolkit de widgets |
| R-CNN | 40 · Detectores de objetos / 40 · Detección de objetos |
| ROUGE | 36 · Traducción y resumen / 36 · Resumen automático |
| RSA | 29 · Criptografía de clave pública / 29 · Claves simétricas y públicas |
| ReLU | 35 · Funciones rectificadas / 35 · Funciones de activación |
| Recursión | 10 · Estructuras de control / 10 · Funciones y recursión |
| Red objetivo | 41 · DQN / 41 · Red Q profunda |
| Registro de escritura anticipada | 23 · Archivo y registro / 23 · Comprobar historias concurrentes |
| Regresión logística | 34 · Aprendizaje supervisado / 34 · Regresión lineal y logística |
| Relación de orden | 04 · Modelar dependencias con órdenes / 04 · Relaciones |
| S4 | 37 · Arquitecturas híbridas y de estado / 37 · Modelos de espacio de estados |
| SIFT | 40 · Descriptores locales / 40 · Correspondencias robustas |
| SORT | 40 · Seguimiento de objetos / 40 · Seguimiento de vídeo |
| SWE-bench | 39 · Banco de pruebas / 39 · Evaluación de código |
| Segmentación de imágenes | 40 · Filtros y bordes / 40 · Detección y segmentación |
| Serie de Taylor | 05 · Taylor y resto / 05 · Serie geométrica |
| Sistema operativo de tiempo real | 42 · GPIO y temporizadores / 42 · Máquinas de estados |
| Sobreajuste | 34 · Generalización y capacidad / 34 · Generalización |
| Softmax | 37 · Producto escalado y softmax / 37 · Transformer |
| StyleGAN | 35 · Red generativa antagónica / 35 · VAE y GAN |
| SwiftUI | 27 · Pantallas y navegación / 27 · iOS |
| TLA+ | 26 · Sistemas de especificación / 26 · Refinamiento |
| Techo de prioridad | 42 · Prioridades e inversión / 42 · Inversión de prioridades |
| Teorema fundamental del cálculo | 05 · Teorema fundamental / 05 · Integral |
| Validación cruzada | 34 · Generalización / 34 · Validación cruzada anidada |
| Vim | 10 · Editor y shell / 10 · Editor de texto |
| WebSocket | 27 · ReadableStream … WebSocket / 27 · Comprobar compatibilidad entre clientes |
| XGBoost | 34 · Kernels y boosting / 34 · Métodos de conjunto |
| YOLO | 40 · Detectores de objetos / 40 · Detección de objetos |
| break | 10 · Control de iteración / 10 · Comandos de parada de GDB |
| free | 11 · Asignación dinámica de memoria / 11 · Reserva en C |
| grep | 10 · Procesamiento de líneas / 10 · Comandos y tuberías |
| initramfs | 20 · Arranque y servicios / 20 · Proceso de arranque de Linux |
| malloc | 11 · Asignación dinámica de memoria / 11 · Reserva en C |
| nice | 20 · cmin_flt … num_threads / 20 · Turnos y prioridades / 20 · /proc/stat |
| pennylane.CSWAP | 46 · pennylane.SWAP … pennylane.FermionicSWAP / 46 · pennylane.CNOT … pennylane.CPhase |
| pennylane.Identity | 46 · pennylane.Identity … pennylane.SX / 46 · pennylane.Identity … pennylane.QuadraticPhase |
| pennylane.PhaseDamping | 46 · pennylane.U3 … pennylane.ResetError / 46 · PennyLane · Noise |
| pennylane.PhaseFlip | 46 · pennylane.U3 … pennylane.ResetError / 46 · PennyLane · Noise |
| pennylane.ResetError | 46 · pennylane.U3 … pennylane.ResetError / 46 · PennyLane · Noise |
| printf | 11 · Conversión numérica, rangos y errores / 11 · Salida formateada |
| scanf | 11 · Probar analizadores con datos generados / 11 · Entrada formateada |
| scipy.signal.StateSpace | 17 · SciPy · lti – bode / 17 · SciPy · dlti – dbode |
| scipy.signal.TransferFunction | 17 · SciPy · lti – bode / 17 · SciPy · dlti – dbode |
| scipy.signal.ZerosPolesGain | 17 · SciPy · lti – bode / 17 · SciPy · dlti – dbode |
| size_t | 11 · Tipos enteros / 11 · Tipos enteros de C |
| stdint.h | 11 · Tipos enteros de C / 11 · Cabeceras de C |
| strtol | 11 · Lectura acotada de líneas / 11 · Conversiones de stdlib |
| sys | 10 · Evaluar representaciones alternativas / 10 · Terminal y argumentos |
| vApplicationGetTimerTaskMemory | 42 · vTimerSetReloadMode … xTimerStop / 42 · ulTaskNotifyValueClearIndexed … vApplicationGetTimerTaskMemory |
| vLLM | 38 · Servidor de inferencia / 38 · Caché paginada y lotes continuos |
| xTimerGetTimerDaemonTaskHandle | 42 · xTimerCreate … pcTimerGetName / 42 · ulTaskNotifyValueClearIndexed … vApplicationGetTimerTaskMemory |
| Árbol | 04 · Árboles y conectividad / 04 · Teoría de grafos |
| Árbol de decisión | 34 · Aprendizaje supervisado / 34 · Árboles y bosques |

## Integración en el repositorio

Al integrar esta revisión se quitaron 6.747 temas que eran listados de API y de campos copiados de documentación técnica (por ejemplo, funciones de scikit-learn, campos de `/proc/meminfo`, funciones de PostGIS o FFmpeg, recursos de Kubernetes o propiedades de ontologías). Cada listado se conserva como una sola hoja con el nombre de la biblioteca o el formato, que sirve para ir a su documentación. El temario integrado tiene 18.806 temas. Las cifras de `conteos.md` y de las tablas anteriores corresponden a la versión de 25.554 temas, antes de esa limpieza.
