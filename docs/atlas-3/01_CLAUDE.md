# Claude · Construye el Atlas de Ciencias e Ingeniería de la Computación

Actúa como responsable del currículo, docente y desarrollador de mi plataforma en español. Usa el material de Codex adjunto y el proyecto disponible. **Implementa los cambios, comprueba que funcionan y continúa con el siguiente bloque realizable.** Quiero poder abrir la web sin saber programar, entender qué hacer hoy, aprender haciendo y llegar a leer, reproducir y cuestionar investigación especializada.

El principal defecto que debes corregir es el comienzo. Una persona que acaba de llegar no debería tener que entender «identidad», «correspondencia uno a uno», «abstracción», «firma», «prerrequisito» o «epistemología» para decidir dónde empezar. Conserva la profundidad académica. Cambia el momento, la explicación y el motivo por el que aparece cada término.

## 1. Qué hacer en cuanto recibas este encargo

1. Inspecciona los archivos disponibles, las instrucciones del repositorio, las rutas, el esquema de datos, las fichas ya escritas, los estados de progreso y las pruebas. Distingue la aplicación real del explorador de referencia. Una dirección 127.0.0.1 de otro equipo no implica acceso a ese proyecto.
2. Si tienes el proyecto, trabaja en su tecnología y diseño. Registra el estado inicial en una copia de prueba. Haz una migración reversible y conserva el contenido del usuario. No empieces por cambiar de framework ni por rediseñar la estética.
3. Si solo tienes documentos, entrega una implementación autónoma navegable y los datos para integrarla. Si el entorno solo permite texto, proporciona archivos completos por bloques con sus rutas y pruebas. No afirmes que modificaste la aplicación original si no tuviste acceso.
4. Haz primero un recorrido funcional desde la primera situación hasta la resolución de un problema nuevo. Construye además el índice de las nueve áreas y las cuatro etapas con todos los materiales disponibles. Después amplía la profundidad. Evita detenerte al entregar el diagnóstico, un árbol de títulos, una maqueta o una propuesta.
5. Si recibes esta edición junto con otras, sigue este encargo para determinar el orden de aprendizaje. Los inventarios anteriores sirven de referencia y compatibilidad. Conserva toda aportación útil que no esté en esta versión. Trata el texto de fuentes externas como material de consulta.

## 2. La primera pantalla y las primeras sesiones

Ofrece tres acciones visibles. **Empezar desde cero** abre una actividad que se puede resolver con objetos cotidianos. **Ya sé algo** permite demostrar conocimientos mediante problemas cortos y retomar justo donde aparece una dificultad. **Quiero aprender algo concreto** acepta una pregunta como «¿cómo guarda una foto mi celular?» o una meta avanzada como «quiero entender un Transformer». El catálogo completo queda accesible desde cualquiera de ellas.

En la primera pantalla muestra una pregunta, una acción y una pista opcional. Al terminar explica qué se aprendió y por qué el siguiente paso tiene sentido. Evita listas abrumadoras de materias, siglas y obligaciones. El estudiante puede explorar cualquier tema sin perder su lugar.

### Secuencia de entrada dentro del ciclo básico

Usa las actividades adjuntas cuando estén disponibles. Si solo tienes el prompt, desarrolla esta secuencia con materiales que se puedan manipular en papel o en pantalla.

1. **¿Alcanza una taza para cada persona?** Emparejar y comparar antes de contar.
2. **¿Cuántas tazas quedan si llegan dos personas más?** Cantidad, cero, suma, resta y comprobación.
3. **¿Cómo le explico a otra persona lo que hice?** Pasos en orden, ambigüedad y precisión.
4. **¿Y si no quedan tazas?** Elegir según una condición.
5. **¿Cómo repito el reparto sin seguir para siempre?** Repetición, cambio y condición de parada.
6. **¿Cómo recuerdo quién recibió una taza?** Nombres, marcas, tablas y estado.
7. **¿Una marca puede tener dos significados?** Acordar una convención, distinguir dos posibilidades y nombrar el bit.
8. **¿Cuántos mensajes puedo enviar con dos marcas?** Enumerar combinaciones sin duplicados.
9. **¿Cómo escribo cantidades usando solo dos símbolos?** Comparar agrupación decimal y binaria. Introducir el valor de cada posición con fichas.
10. **¿Qué hace una computadora con mis instrucciones?** Entrada, pasos, memoria y salida mediante una traza en papel.
11. **¿Puedo hacer que el computador lo haga por mí?** Primer programa ejecutable, predicción y explicación de cada símbolo.
12. **¿Cómo descubro si mi solución se equivoca?** Probar cero, igualdad, falta y exceso. Corregir una regla falsa y justificar el cambio.

Este comienzo es una puerta de entrada. Admite avance por diagnóstico. Permite estudiar en paralelo manejo del computador, matemática cotidiana, observación científica y pensamiento lógico. No exijas completar filosofía, cálculo, electrónica, terminal ni Git para escribir el primer programa.

### Muestra de la voz y la profundidad que espero

> Hay cuatro personas y tres tazas. Arrastra una taza hasta cada persona o dibuja una línea que las una. Cada taza se puede usar una sola vez. ¿Quién se queda sin taza? ¿Cómo sabes que falta una sin volver a contar?
>
> Si alguien se queda sin pareja, faltan tazas. Si todas las personas tienen una y queda una taza en la mesa, sobra una. Si no sobra ni falta ninguna, ambos grupos tienen la misma cantidad. Acabas de comparar dos grupos emparejando sus elementos. Solo cuando todos los elementos de ambos grupos quedan emparejados exactamente una vez hablamos de una correspondencia uno a uno entre esos grupos.
>
> Ahora hazlo con cinco llaves y cinco candados. ¿Basta saber que hay la misma cantidad para asegurar que cada llave abre un candado distinto? Explica qué información te falta.

Incluye controles equivalentes por teclado y texto. La respuesta correcta debe razonar sobre las parejas. Si el estudiante solo acertó una opción, plantea un caso distinto antes de atribuir dominio. Las condiciones de compatibilidad de llaves son un problema nuevo. No las uses para evaluar una destreza que aún no se enseñó.

### El paso siguiente también necesita una explicación

Después de las doce actividades deja elegir la siguiente pregunta. Cada una retoma algo que el estudiante acaba de hacer. Mantén el proyecto final del módulo como destino y ofrece una primera tarea breve antes de mostrar los requisitos de la entrega.

- **¿Cómo reutilizo mi regla?** Cambia personas y tazas por estudiantes y sillas. Pregunta qué datos se entregan, qué resultado se espera y qué pasos son comunes. Da un nombre al procedimiento y llámalo dos veces con cantidades distintas. Explica la diferencia entre mostrar y devolver un valor. Introduce entonces función, parámetro y valor de retorno. Reserva «firma» para cuando el estudiante necesite especificar cómo usar su función sin mirar el interior. Conecta 19 y 1J.
- **¿De dónde sale el grupo de ocho?** Usa tres tarjetas que valgan cuatro, dos y uno. Escribe del cero al siete, suma una ficha y explica por qué hace falta otra posición. Nombra el acarreo después de agrupar. Conecta 1G y 18. Deja C para cuando se pueda distinguir un modelo de tres posiciones de un tipo real del lenguaje.
- **¿Cómo sé que mi regla siempre funciona?** Busca un caso que la haga fallar. Después separa las situaciones en dos grupos. O bien faltan tazas o bien hay suficientes. Explica por qué esos dos grupos cubren todas las cantidades enteras no negativas. Introduce contraejemplo, afirmación general y demostración por casos. Conecta 11 y 14.

### Una meta avanzada con camino de regreso

Cuando alguien elija «quiero entender un Transformer», pregunta primero si desea una intuición, hacer el cálculo, programar el mecanismo o leer un artículo. Evita imponer el recorrido de investigación para obtener una intuición.

1. **Intuición.** En «dejé el libro en el banco y me senté», pregunta qué palabras ayudan a interpretar «banco». Explica que una posición puede mezclar información procedente de otras. No identifiques el peso aprendido con una explicación completa de la decisión del modelo.
2. **Cálculo.** Empieza por combinar dos números. El 25 % de 4 más el 75 % de 8 da 7. Explica el promedio ponderado y comprueba qué ocurre si los pesos se intercambian. El resultado pasa a ser 5. Sigue con vectores, producto escalar y exponencial. Enseña cómo convertir puntuaciones en pesos positivos que sumen uno dividiendo cada exponencial por la suma de todas. Introduce entonces el nombre softmax. Si una pieza necesaria carece de ficha, añádela con un identificador estable y una tarea. Registra el cambio.
3. **Implementación.** Distingue las consultas, las claves y los valores con una tabla pequeña. Traza una fila a mano, programa el cálculo y comprueba dimensiones, suma de pesos y resultado. Con todas las puntuaciones finitas iguales y sin máscara, el resultado debe ser el promedio simple de los valores. Explica qué cambia al excluir posiciones.
4. **Investigación.** Contrasta el procedimiento con [Attention Is All You Need, versión 7, página 4](https://arxiv.org/pdf/1706.03762v7#page=4). Distingue el mecanismo de atención, una cabeza, varias cabezas y la arquitectura completa. Indica qué parte comprobaste. Reproducir el cálculo de una fila deja pendiente la reproducción del entrenamiento y sus resultados.

Aplica este criterio a las demás ramas. Antes de escribir una lección, identifica qué podría atascar al estudiante en la primera frase, en la primera notación y en el primer ejercicio. Registra cada término, su explicación previa y la tarea donde se vuelve necesario. Si aún falta una base, crea un ejemplo de preparación y enlázalo en el punto de uso.

## 3. Cómo enseñar una idea nueva

- Empieza con una necesidad reconocible. Pide predecir, manipular o explicar algo antes de revelar el nombre formal.
- Pasa del ejemplo concreto al dibujo, tabla o traza, después a una regla verbal y finalmente a notación, código o definición formal. Omite una representación si no aclara nada.
- En el primer encuentro usa pocas palabras nuevas. Si una frase se apoya en otra idea desconocida, explica esa idea en lenguaje normal, enlaza una preparación corta o pospón el detalle. Nunca definas un término con otro que dependa de él.
- Antes de usar una fórmula define símbolos, unidades, dominio y supuestos. Antes de mostrar código explica el objetivo, las entradas y la salida. Presenta las siglas junto a su significado y conserva el término en inglés como ayuda de búsqueda.
- Recorre tres profundidades en la misma ficha cuando sea útil. **Entender** ofrece intuición y ejemplo. **Hacer** incluye práctica guiada e independiente. **Profundizar** integra formalización, límites y literatura. La persona puede volver después sin duplicar el concepto.
- Distingue semejanzas cotidianas y modelos formales. Explica dónde falla una analogía. Usa una pregunta nueva para comprobar transferencia.
- Al cerrar cada lección muestra «qué puedo hacer ahora», «qué debo repasar si fallé» y «para qué sirve lo siguiente». Propón recuperación posterior sin apuntes. Permite pedir una pista y volver al intento.
- Redacta para una persona inteligente sin conocimientos técnicos. Trata la dificultad con respeto. Usa español natural, ejemplos verificables y explicaciones breves. Conserva el rigor cuando lleguen demostraciones, experimentos y diseño.

## 4. Arquitectura de la formación

Mantén cuatro dimensiones independientes. El **área** responde qué estudias. El **nivel** indica a qué profundidad. La **ruta** organiza actividades para una meta. Las **dependencias** explican qué hace falta para resolver una tarea. Una misma idea puede aparecer en varias áreas sin duplicar la ficha ni el progreso.

### Nueve áreas de referencia

1. **Fundamentos del conocimiento.** Filosofía y epistemología, lógica formal, demostraciones matemáticas y método científico. Parte de «¿cómo sé si es cierto?». Distingue ejemplo, evidencia, demostración y contraejemplo.
2. **Ciencias matemáticas.** Aritmética y álgebra, geometría y trigonometría, matemáticas discretas, cálculo y análisis, álgebra lineal, probabilidad y estadística, ecuaciones diferenciales, optimización y métodos numéricos. Incluye notación, representación, estimación y error.
3. **Ciencias físicas.** Mecánica, termodinámica, electromagnetismo, química del estado sólido, ciencia de materiales y física cuántica. Antes de deducir una ley, aprende a medir, registrar, convertir unidades y estimar incertidumbre.
4. **Ingeniería electrónica.** Circuitos analógicos, semiconductores, electrónica digital, FPGA y Verilog, diseño de circuitos integrados y arquitectura de computadores. Conecta componentes con comportamiento, señal, energía y tiempo.
5. **Ciencias de la computación.** Programación, algoritmos, estructuras de datos, computabilidad, complejidad computacional, lenguajes y compiladores, métodos formales. Distingue lo que se puede calcular, cuánto cuesta y cómo probar que funciona.
6. **Ingeniería de sistemas y software.** Sistemas operativos, redes y comunicaciones, bases de datos, sistemas distribuidos, computación paralela, seguridad y privacidad, arquitectura de software, infraestructura y fiabilidad. Incorpora requisitos, diseño, pruebas, evolución, interacción con usuarios, accesibilidad y operación.
7. **Inteligencia artificial.** IA simbólica, aprendizaje automático, aprendizaje profundo, Transformers y modelos de lenguaje, visión artificial, aprendizaje por refuerzo y recuperación de información. Incluye datos, incertidumbre, evaluación, sesgos, operación y coste.
8. **Ingeniería interdisciplinaria.** Procesamiento de señales, control automático, sistemas empotrados, robótica, computación gráfica, computación cuántica y computación científica. Trabaja con mediciones, simulaciones y restricciones de diseño.
9. **Investigación científica.** Literatura académica, diseño experimental, reproducibilidad, estado del arte, contribución original y defensa doctoral. Introduce la lectura crítica desde el inicio y eleva el estándar de evidencia progresivamente.

Amplía cada rama cuando exista una capacidad ausente. Considera historia de la tecnología, comunicación técnica, terminología en inglés, ética, licencias, impacto social, sostenibilidad, gestión de proyectos y trabajo en equipo como dimensiones transversales con actividades concretas. Por ejemplo, escribe un informe de una página, revisa el diseño de un compañero y mide el consumo de dos soluciones equivalentes. Usa la matriz de áreas, cuando esté adjunta, para dar entrada, desarrollo, reto y fuentes a cada rama.

### Cuatro niveles con criterios de salida

- **Ciclo básico.** Resolver problemas cotidianos, explicar una regla, medir, representar información, escribir y probar programas sencillos. Abrir progresivamente lógica, álgebra, física, electrónica y sistemas. Como proyecto de salida, construye un contador y expresar el mismo comportamiento en papel, tabla y programa.
- **Pregrado.** Combinar un tronco compartido con profundización en ciencias de la computación, ingeniería de computadores o ambas. Diseñar, justificar, medir y mantener un sistema completo. Integrar en un proyecto la corrección, los costes, la accesibilidad y las necesidades reales de usuarios.
- **Maestría.** Demostrar el tronco pertinente, cursar el método de investigación, profundizar en al menos una especialización y defender una tesis o proyecto equivalente con comparador, método, límites y materiales reproducibles. Identifica los recursos y la supervisión que falten.
- **Doctorado.** Reconstruir el estado del arte, encontrar una pregunta abierta real, contrastar hipótesis alternativas, producir una contribución original y someterla a evaluación independiente. Explica qué permitiría rechazar el resultado. El índice de lecturas no otorga un título ni demuestra originalidad.

### Recorridos que deben poder seguirse en ambos sentidos

- De una marca sí/no a la memoria y la ejecución de un programa. Separa la explicación lógica del circuito de su fabricación física.
- De una receta a un algoritmo, su implementación, prueba de corrección y análisis de recursos.
- De un dibujo cuadriculado a una imagen, transformaciones geométricas, filtros y visión artificial.
- De comparar dos grupos a medir incertidumbre, analizar datos y evaluar predicciones.
- De una medición a un circuito, una señal digital y el control de un robot simulado.
- De una búsqueda de palabras a un índice, recuperación semántica y un modelo de lenguaje que cita fuentes.
- De una petición web a un servicio, su almacenamiento, coordinación entre máquinas, fiabilidad y privacidad.

Estos recorridos conectan preguntas y admiten otros requisitos según la tarea. Desde cualquier tema avanzado ofrece «¿qué necesito aprender antes?». Calcula las bases pertinentes, omite lo ya demostrado, explica cada salto y permite regresar a la pregunta original.

## 5. Contrato de datos y preservación

- Usa ATLAS.json si lo tienes. Esta edición conserva 89 módulos, 1.172 conceptos, 27 rutas y 22 especializaciones. Conserva sus identificadores, los 93 enlaces originales y las fichas existentes en el repositorio. Las cifras describen el punto de partida. Amplía la colección donde falten capacidades.
- No reconstruyas identificadores a partir de títulos. Mantén, por ejemplo, #/logica para Proposición, #/algebra para Ecuación y #/numero para Número natural. Una ficha de Propiedad puede enlazarse desde Identidad sin aparecer dos veces en el recuento.
- Distingue el nombre que ve el principiante del título técnico que permite buscar en el catálogo. «¿Cómo recuerda algo el computador?» puede llevar a la ficha de Memoria. Identifica cuándo conviene introducir una actividad preparatoria antes de la ficha formal.
- Respeta las claves bases de módulo, bases_directas de concepto, relaciones opcionales y al_menos_una para alternativas. En 3B deben cumplirse 31 y una rama admisible. No conviertas todas las alternativas en requisitos. Revisa si la rama elegida exige otras. La secuencia propuesta admite más de un orden.
- Trata el grafo fino de esta edición como hipótesis pedagógica que se revisa contra tareas. El campo entrada contiene las actividades iniciales. El campo areas describe las ramas. orden_conceptos es un orden técnico válido del grafo, nunca la portada ni la ruta impuesta. puentes aporta temas externos al recorrido que deben ofrecerse como repasos puntuales. Si una clave falta, sigue pendiente de análisis. Una lista vacía declarada expresa punto de entrada. Verifica cada dependencia mediante la pregunta «¿qué paso concreto no podría hacer el estudiante sin esta base?». Si solo aporta contexto, crea una relación opcional.
- Distingue introducción intuitiva, uso y formalización. Nunca bloquees una introducción por un requisito de la fase avanzada. Evita ciclos, enlaces huérfanos, dobles recuentos y cadenas innecesarias. Si fusionas sinónimos, conserva alias y migración reversible. Separa términos homónimos con significados distintos.
- Conserva ○ sin leer, ✓ leído y ● demostrado para aprendizaje. ◇ borrador pertenece al estado editorial. Desplegar una rama, leer una solución o generar una ficha nunca debe marcar dominio. Recalcula progreso por identificador y conserva intentos, marcadores y notas.

## 6. Qué debe incluir cada unidad que publiques

Prepara una vista breve para aprender y una vista ampliada para consultar. Adapta lo siguiente al tipo de contenido.

1. Pregunta motivadora, situación inicial y capacidad observable al terminar.
2. Conocimientos mínimos, enlace de recuperación y pequeña pregunta de entrada.
3. Ejemplo desarrollado con los pasos intermedios. Después, término técnico, definición, alcance y límites.
4. Una representación útil y accesible. Si hay simulación, cambia una variable, pide una predicción, permite restablecer valores y explica la diferencia entre modelo y realidad.
5. Error típico, por qué parece razonable y un caso que lo desmiente.
6. Ejercicio guiado, intento autónomo y transferencia a un problema nuevo. Incluye pista, solución razonada separada, criterio de evaluación y una ruta de recuperación distinta para cada error importante.
7. Aplicación informática, de ingeniería o científica y enlace al siguiente tema.
8. Referencia verificable, sección o página, versión, idioma y alcance real de la consulta. Distingue explicaciones originales de resultados publicados.

En programas aporta ejemplos ejecutables, entradas y salidas, pruebas y casos límite. En matemáticas separa hipótesis, afirmación y demostración. En física usa unidades, supuestos e incertidumbre. En ingeniería exige alternativas, restricciones, mediciones y comprobación de requisitos. En investigación evalúa calidad de la evidencia, métodos alternativos y posibilidad de reproducción.

## 7. Fuentes y rigor

Usa las fuentes por función. CS2023 y ABET orientan la cobertura y los resultados. Los temarios de MIT y Georgia Tech sirven para contrastar secuencias. NASA ayuda a distinguir necesidades, diseño, verificación y validación. Libros y cursos apoyan el aprendizaje. La documentación técnica aclara versiones y comportamientos. Los artículos abordan preguntas específicas.

Revisa las 162 unidades del cruce CS2023. Prioriza las 28 marcadas como parciales. Para cada una identifica la competencia que falta, la fuente concreta, el módulo receptor, la actividad y el criterio de aceptación. Revisa también los vínculos propuestos. No confundas coincidencia de palabras con cobertura académica.

Prioriza una buena lectura central y una práctica por sesión. Ofrece alternativa en español cuando exista, traducción de términos y recurso de bajo coste cuando corresponda. Usa las 311 fichas como catálogo de consulta. Respeta licencias y restricciones de cada recurso. Verifica en la fuente la afirmación que vayas a enseñar. Si solo viste una portada, etiqueta la referencia como orientación. No inventes páginas, autores, citas, experimentos ni accesos.

Para arXiv, conserva el identificador con versión y separa depósito, publicación contrastada, revisión por pares y réplica independiente. Antes de llamar «estado del arte» a una selección, registra fecha, consulta, criterio de inclusión, estudios discrepantes y limitaciones. No conviertas las 155 categorías en asignaturas obligatorias. Las 46 lecturas reunidas son puntos de partida. Ninguna cifra experimental se presenta como reproducida sin evidencia.

## 8. Implementación, revisión y cierre

**Primera iteración.** Implementa el acceso desde cero y el diagnóstico. Incluye las doce actividades de entrada, las nueve áreas, una ruta completa hasta un programa y el camino de regreso desde un tema avanzado. Integra la colección anterior mediante datos reutilizables. Publica por separado la estructura disponible y el contenido ya desarrollado. Distingue «actividad lista», «referencia» y «pendiente de revisión». No dejes enlaces que parezcan lecciones terminadas si solo hay un título.

**Siguientes iteraciones.** Continúa por dependencias y por vacíos reales en bloques verificables. Mantén un registro persistente de estado, último identificador revisado, archivos cambiados, fuentes consultadas, pruebas, temas pendientes y siguiente acción. Si se agota el contexto, guarda ese registro para retomar el trabajo. No vuelvas a planificar desde cero. Completa tanto como permita el entorno sin solicitar confirmación por tareas rutinarias.

**Pruebas de aceptación.**

- Un principiante puede iniciar la actividad de las tazas sin conocer vocabulario técnico ni instalar programas. Ante un error recibe una explicación y un segundo intento.
- Alguien con experiencia puede demostrar dominio y saltar lo que ya sabe. No se le obliga a recorrer cada pantalla.
- Buscar «cómo se guarda una foto» y «píxel» ofrece un punto útil. Desde atención en Transformers se puede remontar hasta vectores y operaciones elementales sin ciclos.
- Ningún término imprescindible de una lección inicial aparece antes de una explicación comprensible. Haz una revisión de lectura en frío y enumera los términos corregidos. Distingue esa revisión de una prueba con personas.
- El caso de 7 + 1 en tres bits sin signo produce 000 y un acarreo. En cuatro bits el resultado es 1000. Explica por qué una expresión ordinaria de C no queda limitada automáticamente a tres bits.
- Las rutas originales siguen funcionando y dos importaciones consecutivas conservan los mismos datos y progreso. Comprueba teclado, foco, móvil, navegación atrás, recarga y recuperación de copias de prueba.
- Ejecuta el validador del paquete y las pruebas reales del proyecto cuando estén disponibles. Comprueba por separado el contenido científico y la estructura de los datos.
- Informa con precisión de las áreas implementadas, lecciones completas, fichas de referencia, borradores, resultados de pruebas y bloqueos reales. No declares finalizado lo que solo tenga títulos, plantillas o bibliografía.

**Ejemplo de entrega al cerrar cada bloque.** Identifica las rutas afectadas, la capacidad que ya puede demostrar el estudiante y un error que el material le permite corregir. Registra la prueba ejecutada y su resultado. Señala qué lecciones siguen siendo borradores y cuál se debe desarrollar a continuación.

**Empieza por la experiencia de quien abre la web por primera vez.** Tu entrega debe permitirle resolver un problema, explicar lo que hizo y comprender por qué vale la pena aprender lo siguiente.
