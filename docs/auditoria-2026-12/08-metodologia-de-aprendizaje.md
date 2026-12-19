# 08 · Metodología de aprendizaje

Se citan estudios clásicos que ya están en `biblioteca/`; el id de la ficha va entre corchetes. El grado de respaldo se resume con prudencia: “fuerte” significa muchos estudios y metaanálisis; “moderado”, que hay resultados consistentes con condiciones; “débil o mixto”, que depende mucho del contexto.

## Técnicas: respaldo y límites

| Técnica | Respaldo | Qué dice | Límite importante | Uso en Atlas |
|---|---|---|---|---|
| Recuperación activa | Fuerte [dunlosky-2013, roediger-karpicke-2006] | Recordar sin mirar consolida más que releer | Necesita feedback; si fallas sin corregir, consolidas el error | Cada sesión empieza recuperando sin apuntes |
| Práctica espaciada | Fuerte [cepeda-2006, dunlosky-2013] | Repartir los repasos mejora la retención | El intervalo óptimo depende de cuánto tiempo quieras recordar; demostrado sobre todo con hechos y procedimientos, menos con comprensión profunda | Repasos de concepto, no de tarjetas sueltas |
| Práctica intercalada | Moderado [rohrer-taylor-2007] | Mezclar tipos de problema mejora la discriminación | Útil cuando los problemas se parecen y hay que elegir el método; al principio se rinde peor | Ejercicios mezclados en la sesión de repaso |
| Carga cognitiva | Fuerte en novatos [kirschner-2006] | La memoria de trabajo es limitada; la guía explícita ayuda al principio | Efecto de inversión por pericia: la guía estorba al experto [kalyuga-2003] | Profundidad progresiva; ocultar lo opcional |
| Ejemplos resueltos y desvanecimiento | Fuerte en novatos | Estudiar ejemplos y luego retirar pasos | Mismo efecto de inversión | Ejemplo resuelto, luego variante, luego problema |
| Autoexplicación | Moderado [chi-1989] | Explicarse cada paso mejora la comprensión | Exige esfuerzo; funciona mejor guiada con preguntas | La “prueba” de cada concepto |
| Efecto de generación | Moderado | Producir la respuesta supera a leerla | Pequeño en material complejo si no hay feedback | Predecir antes de leer |
| Dificultades deseables | Moderado | Algo de dificultad mejora el aprendizaje a largo plazo | Si es excesiva, solo frustra | Calibrar el nivel |
| Práctica deliberada | Moderado y discutido [ericsson-1993, macnamara-2014] | Práctica enfocada en debilidades con feedback | Explica una parte modesta de las diferencias en metaanálisis; no es una ley | Sesiones de proyecto con un objetivo concreto |
| Metacognición y calibración | Moderado | Predecir tu acierto y comparar | La autoevaluación es poco fiable sin prueba externa | Registro de confianza junto a la evidencia |
| Transferencia lejana | Débil o mixto [barnett-ceci-2002] | Aplicar en contextos distintos es difícil | No ocurre sola; hay que practicarla | Preguntas de transferencia explícitas |
| Aprendizaje por proyectos o problemas | Mixto | Motivación alta y aplicación | Sin fundamentos previos, mucha carga y lagunas | Proyectos de salida por etapa, **después** de los fundamentos |
| Mapas conceptuales | Moderado como actividad propia | Construir el mapa ayuda; mirar uno hecho, menos | El mapa ajeno no sustituye al propio | Tu pared de papel, no el grafo de Atlas |
| Fracaso productivo | Moderado (metaanálisis de Sinha y Kapur, 2021, por verificar) | Intentar antes de la instrucción, y luego instrucción | Requiere instrucción posterior; si no, solo es fracaso | Problema inicial de 10 minutos antes de leer |

**Conclusión práctica:** la base sólida es *recuperar, espaciar, autoexplicar, ejemplos con desvanecimiento y feedback*. Lo demás es contextual.

## El sistema de progreso actual

| Estado | Definición actual | Valoración |
|---|---|---|
| Sin empezar | Sin eventos | Correcto |
| En curso | Un fallo, o sin éxito aún | Correcto |
| Demostrado | Un éxito | Correcto si la evidencia es real |
| Consolidado | Dos repasos con 14 días o más entre el primero y el último | **Mal implementado** (A-01): un repaso cuenta aunque se adelante |

**Intervalos 1, 3, 7, 14 y 30 días.** Son razonables como esquema fijo para retener durante meses. Según cepeda-2006, el intervalo óptimo crece con el tiempo que quieres recordar, así que para un plan de años conviene **añadir 60 y 120 días** en conceptos del núcleo. El problema real no es la secuencia, sino que no se respeta (A-01).

**¿FSRS?** No por ahora. FSRS está pensado para predecir el recuerdo de **tarjetas**, con muchos repasos calificados por tarjeta, y su ventaja frente a SM-2 se mide en esa situación ([benchmark](https://expertium.github.io/Benchmark.html)). En Atlas la unidad es un **concepto** con pocas evidencias autoevaluadas. No habría datos para ajustarlo y añadiría complejidad. Si en el futuro usas tarjetas, lo razonable es usar **Anki** (que ya trae FSRS) para las tarjetas y enlazarlas al concepto, no reimplementarlo.

**Cambios recomendados:**

1. Corregir A-01: un repaso solo cuenta en su fecha prevista o después. Antes es `tipo: practica`.
2. Quitar las marcas manuales (Estudiando, Dominado…): solo cuenta la evidencia.
3. Añadir `confianza` (1–3) a cada evidencia para calibrar: acertaste con confianza 1, o fallaste con confianza 3.
4. Mostrar un **máximo de 3 repasos por día** en Hoy, para que gestionar no supere a estudiar.

## Sesiones

Cada sesión tiene la misma estructura: **recuperar → aprender → practicar → registrar**. El registro dura dos minutos y es una línea en `Entradas.md`.

| Duración | Recuperar | Aprender | Practicar o construir | Registrar y planificar |
|---|---|---|---|---|
| 30 min | 5 (un repaso vencido) | 12 (una lectura ancla) | 10 (la prueba del concepto) | 3 |
| 60 min | 8 | 20 | 27 | 5 |
| 90 min | 10 | 25 (ejemplo resuelto + lectura) | 45 (variantes + experimento) | 10 |
| 120 min | 10 | 30 | 65 (en dos bloques con pausa de 5 en medio) | 15 |
| 180 min | 15 | 40 | 100 (proyecto: tres bloques de unos 30 con pausas) | 25 (escritura en el cuaderno) |

Variantes según el tipo de sesión:

- **Matemáticas:** problema inicial de 10 minutos sin ayuda (fracaso productivo), lectura del ejemplo resuelto, tres variantes con dificultad creciente y una demostración en papel.
- **Programación:** predecir la salida, compilar, romper el programa a propósito, explicar el error y escribir una prueba.
- **Lectura de paper:** primera pasada de 10 minutos (título, resumen, figuras), segunda de 40 con preguntas, y reproducir una figura o ecuación (ya existe `Del PDF a la ecuación`).
- **Proyecto:** un objetivo verificable por sesión, escrito al empezar y comprobado al terminar.
- **Revisión semanal (30 min):** cerrar papeles, convertir dudas en preguntas del cuaderno y elegir los tres conceptos de la semana.

**Límite de gestión:** si en una semana dedicas más de 15 minutos a configurar Atlas, algo sobra.
