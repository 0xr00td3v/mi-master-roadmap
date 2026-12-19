# Evaluar competencias, no minutos de lectura

## Diagnóstico de entrada

Elige un ejercicio del nivel que crees dominar. Intenta resolverlo sin apuntes, conserva la primera respuesta y después comprueba el criterio. Para saltarte un módulo resuelve un segundo caso distinto y justifica cada paso. Una equivocación local remite al nodo concreto, no obliga a repetir todo el nivel.

| Punto de control | Pregunta | Pista para corregir después del intento |
|---|---|---|
| Numeración | Agrupa 37 objetos de diez en diez. ¿Qué representa el 3? | Hay tres decenas y siete unidades. Repite con 103 y explica el cero. |
| Razonamiento | ¿Si todo múltiplo de cuatro es par, todo par es múltiplo de cuatro? | 6 refuta la recíproca. Distingue el sentido de las dos implicaciones. |
| Representación | ¿Cuál es el máximo entero sin signo en 8 bits? ¿Qué cambia con un bit más? | 255 y 511. Hay 256 y 512 patrones respectivamente. |
| Programación | Escribe una función que devuelva el primer índice de una clave o indique ausencia. | Comprueba secuencia vacía, repetidos, extremos y ausencia. Explica terminación. |
| Estadística | En 1.000 piezas, 10 tienen defecto. Un sensor detecta 9 defectuosas y señala erróneamente 99 buenas. ¿Qué proporción de alertas es correcta? | 9/108, cerca del 8,33 %. Compara con 9/10 y explica los denominadores. |
| Electrónica | Dos resistencias de 1 kΩ en serie a 6 V en un modelo ideal. ¿Corriente y caída en cada una? | 3 mA y 3 V. Explica el supuesto al añadir una carga en paralelo. |
| Sistemas | Dos procesos tienen la misma dirección virtual. ¿Comparten el contenido? | La dirección por sí sola no lo decide. Dibuja las traducciones y un caso de memoria compartida. |
| Ingeniería | ¿Cómo demostrar que una migración conserva el progreso? | Define identidad estable, datos de ensayo, comparación antes/después, recuperación y validación por alguien distinto del autor. |
| Investigación | Un artículo reduce la latencia media. ¿Qué podría empeorar? | Pide percentiles, errores, carga, hardware, energía y coste. Formula una alternativa falsable y un ensayo que discrimine. |

## Rúbrica propuesta

Califica por separado corrección, justificación, transferencia a un caso nuevo y evidencia verificable. Usa 0 si falta, 1 si depende de ayuda o hay un error material, 2 si resuelve de forma autónoma y 3 si además compara alternativas y explicita límites. Reserva ● para las cuatro dimensiones en 2 o 3. Es un criterio editorial propuesto, ajustable por tema. Conserva fecha, intento, error, recurso consultado, corrección y próxima revisión. Revisa un caso distinto tras un intervalo creciente. Una laguna de seguridad o un resultado irreproducible merece revisión aunque el promedio sea alto.

## Tres proyectos que atraviesan los niveles

### A. ¿Qué ocurre dentro de la máquina al sumar?

1. **Nivel 1.** Con 1G y 18 predice los resultados de las ocho entradas de un sumador completo. En 1A compara el modelo sin signo de ancho fijo y las reglas del tipo utilizado. Adjunta tabla, traza y prueba.
2. **Nivel 2.** En 26 y 2Z compara dos sumadores en simulación por latencia y recursos. En 2X explica cómo se representa físicamente un nivel. Mantén constante el banco de pruebas y la tecnología.
3. **Nivel 3.** En 3G o 34 formula una hipótesis sobre coste de cómputo frente a movimiento de datos. Compara el artículo sobre TPU y el de FlashAttention. Especifica qué cantidades no se comparan directamente.
4. **Nivel 4.** Busca un límite reproducible del trabajo anterior. Una réplica negativa bien documentada es evidencia útil. No la presentes como descubrimiento nuevo sin contrastar la literatura.

### B. ¿Se puede confiar en una recomendación de estudio?

1. **Nivel 1.** Representa cinco conceptos como grafo. Identifica un ciclo, una dependencia innecesaria y dos títulos para una misma entidad.
2. **Nivel 2.** Desarrolla el grafo de progreso con 29, 2B y 2L. En 2F exige migración sin pérdida, control de acceso, accesibilidad con teclado y restauración. Prueba importación doble.
3. **Nivel 3.** Compara en 3I una búsqueda por términos y otra semántica con consultas separadas. Con 3K investiga si el estudiante comprende por qué se recomienda la ficha. Mide errores de recuperación y utilidad por separado.
4. **Nivel 4.** Diseña un estudio que distinga aprendizaje posterior de simple tiempo de pantalla. Antes de involucrar personas, revisa requisitos de ética, consentimiento y privacidad. Un análisis con usuarios sintéticos no aporta evidencia de aprendizaje humano.

### C. ¿Cómo va de una señal física a una decisión un sistema de control?

1. **Nivel 1.** Registra una magnitud con unidades, separa resolución de variabilidad y realiza una tabla de observaciones.
2. **Nivel 2.** En 2W y 2Y simula un filtro, cambia el muestreo y predice el aliasing. Integra una traza con marcas de tiempo y valores ausentes.
3. **Nivel 3.** En 3C, 3D y 3E controla una planta simulada con retardos, ruido y saturación. Informa estabilidad, error estacionario y fallos de plazo. Distingue lo que demostraría un banco físico.
4. **Nivel 4.** Cuantifica cuándo deja de cumplirse un supuesto del modelo. Define una medición externa y una comparación independiente antes de generalizar.

## Ingeniería. Siete resultados y evidencias

Propuesta de correspondencia con el [criterio 3 de ABET EAC 2026–27](https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2026-2027/). Usar también su criterio 5 y los [criterios de computación](https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-computing-programs-2026-2027/). Las siguientes pruebas son propias.

| Resultado resumido | Módulos | Qué observar | Quién lo comprueba |
|---|---|---|---|
| 1. Resolver problemas complejos | 23, 24, 2W | Modelo, hipótesis, unidades, solución y sensibilidad a errores | Revisor técnico |
| 2. Diseñar con restricciones | 2H, 2N, 2Z | Dos alternativas, seguridad, coste, sostenibilidad y justificación | Usuarios y revisor de diseño |
| 3. Comunicar | 1K, 2F, 3B | Resumen para no expertos, memoria técnica y defensa | Dos audiencias |
| 4. Ejercer responsabilidad | 2J, 2P, T6 | Dilema, grupos afectados, jurisdicción y decisión documentada | Revisor de ética |
| 5. Colaborar | 2A, 2N, 2F | Roles, revisión cruzada, acuerdos, conflicto resuelto y retroalimentación | Compañeros reales |
| 6. Experimentar e interpretar | 1E, 22, 2Y, 31 | Protocolo, medición, incertidumbre, réplica independiente y límites | Responsable de laboratorio |
| 7. Aprender de forma autónoma | 10, 41 | Pregunta nueva, estrategia, fuentes contrastadas y aplicación | Tutor o par |

Contrasta necesidades y requisitos con NASA §4, verificación y validación con §5 y gestión de cambios con §6. Un entregable de ingeniería debe incluir una matriz con necesidad, requisito medible, método de prueba, umbral, resultado, evidencia y responsable. Ejemplo para la web: el progreso debe sobrevivir a una importación repetida. Usa las 93 rutas marcadas, asigna estados sintéticos distintos, importa dos veces y comprueba igualdad por identificador y ausencia de duplicados. La validación posterior pide a un estudiante recuperar el tema que estudiaba y explicar el estado que observa.

## Si faltan infraestructura o acompañamiento

Usa simulación con parámetros publicados y declara la hipótesis de cada componente. Para cómputo intensivo reduce el tamaño y compara el método, sin extrapolar velocidad de producción. Para montaje, alta potencia o equipo físico busca un entorno de laboratorio apropiado y supervisión. Deja etiquetadas como pendientes las pruebas que dependan de personas, infraestructura o evaluación externa. La especialización no sustituye una revisión de tesis por personal cualificado.
