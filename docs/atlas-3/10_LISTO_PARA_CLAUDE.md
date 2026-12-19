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


# Anexos del encargo · Edición 3

Este documento se puede usar por sí solo. Incluye las actividades de entrada, las nueve áreas, las rutas, las bases propuestas, las claves de las fuentes, los puntos parciales de CS2023 y las fichas de investigación. Si falta el archivo JSON, toma el inventario siguiente como datos de partida. El paquete separado amplía los registros y contiene el validador y el explorador. La consulta bibliográfica corresponde a la edición anterior. Revisa los originales antes de citar.

# Doce actividades para empezar desde cero

En papel o en pantalla, presenta cada pregunta antes de dar el nombre técnico. Espera una explicación, ofrece una pista y repite con otro caso. Las soluciones y orientaciones son para después del intento. Las fuentes son material complementario.

## 1. ¿Alcanza una taza para cada persona?

Ana, Luis, Sol y Leo están en la mesa. Hay tres tazas. Dibuja una raya por persona y un círculo por taza. Une cada círculo a una sola raya, sin repetir personas. ¿Qué queda sin pareja?

- A. Una taza
- B. Una persona
- C. Nada

**Pista** · Prueba dar una taza a Ana, otra a Luis y otra a Sol. Una taza usada ya no está disponible.

### Después del intento

- A · Una taza sobrante estaría en la mesa después de atender a todo el mundo. Revisa tu dibujo.
- B · Respuesta correcta. Pide que explique por qué.
- C · Mira la cuarta raya. ¿Hay algún círculo libre para unirla?

**Comparar formando parejas** · Hay tres parejas y queda una persona. Falta una taza. El nombre de esa persona cambia si repartes en otro orden, pero siempre queda una fuera. Si todos los elementos de ambos grupos tuvieran exactamente una pareja, habría tantos de un grupo como del otro. A eso se le llama correspondencia uno a uno entre los dos grupos.

**Ahora sin ayuda** · Pon cinco platos y cuatro cucharas. Comprueba qué falta. Cambia de lugar las cucharas y vuelve a intentarlo.

**Comprueba tu razonamiento** · Falta una cuchara. Al moverlas cambian las parejas posibles, pero siguen siendo cuatro parejas y un plato libre.

**Lo que sigue** · Contar nos permitirá saber cuánto falta sin dibujar cada pareja.

**Para repasar** · Repite el dibujo con dos personas y una taza.  
**Índice docente** · correspondencia-uno-a-uno, comparacion-de-cantidades  
**Recurso para ampliar** · [Descartes EDAD · Matemáticas 1.º](https://proyectodescartes.org/EDAD/mat_1eso_cast-LOMLOE.htm)

## 2. ¿Cuántas tazas quedan si llegan dos personas más?

Hay cinco tazas. Tres personas ya tienen una cada una. Llegan dos más y les das una a cada una. ¿Cuántas tazas quedan libres?

- A. Dos
- B. Cinco
- C. Cero

**Pista** · Primero aparta las tres ocupadas. Después mueve una por cada recién llegado.

### Después del intento

- A · Eso quedaba justo antes de llegar las dos personas.
- B · Hay cinco en total. Busca únicamente las que están sin usar.
- C · Respuesta correcta. Pide que explique por qué.

**Contar, sumar y restar** · Juntar tres y dos personas da cinco. Lo escribimos 3 + 2 = 5. Quitar las cinco tazas usadas de las cinco disponibles deja cero libres. Lo escribimos 5 − 5 = 0. El signo = dice que ambos lados valen lo mismo. El cero expresa que no queda ninguna libre.

**Ahora sin ayuda** · Con siete tazas, tres personas sentadas y dos recién llegadas, ¿cuántas tazas quedarán libres? Comprueba tu respuesta al revés.

**Comprueba tu razonamiento** · Quedan dos. Las cinco en uso y las dos libres vuelven a sumar siete.

**Lo que sigue** · Para que el reparto salga igual aunque cambie la persona encargada, hay que aclarar los pasos.

**Para repasar** · Vuelve a la actividad 1.  
**Índice docente** · numero, cero, suma, resta  
**Recurso para ampliar** · [Descartes EDAD · Matemáticas 1.º](https://proyectodescartes.org/EDAD/mat_1eso_cast-LOMLOE.htm)

## 3. ¿Cómo le explico a otra persona lo que hice?

Hay tres personas, tres tazas y un papel en blanco. Quieres saber quién ya recibió una. ¿Qué instrucción deja menos dudas para atender a la primera persona?

- A. Dale una taza a quien está al frente y escribe su nombre en el papel.
- B. Haz el reparto normal.
- C. Apunta algo y reparte.

**Pista** · Imagina que otra persona sigue exactamente tus palabras, sin adivinar qué querías decir.

### Después del intento

- A · Respuesta correcta. Pide que explique por qué.
- B · La otra persona quizá no conozca tu forma habitual de repartir.
- C · No queda claro qué escribir ni a quién le diste la taza.

**Instrucciones en orden** · Las acciones indican a quién atender, qué darle y qué anotar. Un método formado por pasos precisos que termina y resuelve una tarea se llama algoritmo. Este paso solo atiende a una persona, así que aún falta decidir cómo continuar.

**Ahora sin ayuda** · Escribe cómo preparar dos tarjetas con los nombres de Ana y Luis de modo que una compañera pueda hacerlo sin preguntar.

**Comprueba tu razonamiento** · Toma dos tarjetas vacías. Escribe Ana en la primera y Luis en la segunda. Comprueba que cada nombre aparezca en una sola tarjeta. Otras secuencias precisas también sirven.

**Lo que sigue** · Ahora hará falta tomar una decisión cuando quede alguien en la fila y falten tazas.

**Para repasar** · Vuelve a la actividad 1.  
**Índice docente** · descomposicion, algoritmo, pseudocodigo  
**Recurso para ampliar** · [Canterbury · Computer Science Field Guide](https://www.csfieldguide.org.nz/en/chapters/)

## 4. ¿Y si no quedan tazas?

Leo sigue esperando y la mesa está vacía. Nadie devuelve su taza. ¿Qué instrucción puede cumplirse?

- A. Entrega una taza y después revisa la mesa.
- B. Si queda una, entrégala. Si no, anota que falta y para.
- C. Marca que ya atendiste a Leo.

**Pista** · Antes de entregar una taza, mira si hay una disponible.

### Después del intento

- A · En una mesa vacía, la primera acción ya es imposible.
- B · Respuesta correcta. Pide que explique por qué.
- C · Una marca debe corresponder a una entrega real.

**Una condición y dos caminos** · «Queda al menos una taza» es una pregunta que admite sí o no. La respuesta determina el camino. Se llama condición. En el caso de Leo la respuesta es no, así que se registra la falta y se detiene el reparto.

**Ahora sin ayuda** · Escribe una regla para prestar un lápiz cuando puede quedar uno o ninguno. Describe los dos resultados.

**Comprueba tu razonamiento** · Si queda alguno, presta uno y registra el préstamo. Si no queda ninguno, anota a quien espera. Ensaya ambos casos.

**Lo que sigue** · Con esta decisión se puede atender a varias personas sin escribir un paso por cada una.

**Para repasar** · Vuelve a la actividad 3.  
**Índice docente** · condicional, logica  
**Recurso para ampliar** · [Michigan · Python para todos](https://es.py4e.com/lessons)

## 5. ¿Cómo repito el reparto sin seguir para siempre?

La fila tiene cuatro personas y hay seis tazas. Nadie se suma a la fila. Tras cada entrega una persona sale de la fila y hay una taza menos. ¿Cuándo conviene seguir?

- A. Siempre que haya tazas.
- B. Siempre que haya alguien, incluso sin tazas.
- C. Mientras quede alguien y haya una taza libre.

**Pista** · Para cada nueva entrega hacen falta dos cosas. ¿Cuáles son?

### Después del intento

- A · Después de cuatro entregas habrá dos tazas, pero nadie en la fila.
- B · Prueba la regla con dos personas y una taza. La segunda entrega falla.
- C · Respuesta correcta. Pide que explique por qué.

**Repetición con una parada** · Un bucle repite acciones mientras se cumpla una condición. Aquí cada vuelta acorta la fila. Como la fila inicial es finita y nadie llega, al cabo de cuatro entregas como máximo nos detenemos. También paramos si se acaban las tazas.

**Ahora sin ayuda** · Hay cinco personas y dos tazas. Describe la situación al terminar cada entrega. ¿Qué ocurriría si nadie saliera de la fila ni se descontaran las tazas?

**Comprueba tu razonamiento** · Después de la primera quedan cuatro personas y una taza. Después de la segunda, tres y ninguna. Si nada cambiara, la regla podría repetirse sin fin.

**Lo que sigue** · Una tabla permite recordar exactamente lo que cambió en cada vuelta.

**Para repasar** · Vuelve a la actividad 4.  
**Índice docente** · bucle, condicional  
**Recurso para ampliar** · [Michigan · Python para todos](https://es.py4e.com/lessons)

## 6. ¿Cómo recuerdo quién recibió una taza?

En tu hoja dice «Ana sí, Luis no, Sol sí». Le das una taza a Luis. ¿Qué parte de la hoja cambia?

- A. Solo la casilla de Luis cambia a sí.
- B. Borro lo que decía sobre Ana y Sol.
- C. Dejo la hoja como estaba.

**Pista** · Tapa con el dedo los nombres de las personas que no recibieron nada en este paso.

### Después del intento

- A · Respuesta correcta. Pide que explique por qué.
- B · Sus entregas anteriores siguen contando.
- C · Si consultaras la hoja mañana, volverías a darle una taza a Luis.

**Guardar el estado** · El nombre identifica una fila y la respuesta ocupa otra casilla. El conjunto de valores que describe cómo están las cosas en este instante se llama estado. Con la tabla actualizada las tres personas tienen taza.

**Ahora sin ayuda** · Anota el estado después de que Sol devuelva la suya. ¿Se puede deducir de esa tabla quién recibió la primera taza?

**Comprueba tu razonamiento** · Ana sí, Luis sí, Sol no. La tabla guarda el presente. Para reconstruir el orden necesitarías además registrar los cambios.

**Lo que sigue** · Podemos usar una marca breve si acordamos su significado.

**Para repasar** · Vuelve a la actividad 3.  
**Índice docente** · lectura-de-tablas, estado  
**Recurso para ampliar** · [Canterbury · Computer Science Field Guide](https://www.csfieldguide.org.nz/en/chapters/)

## 7. ¿Una marca puede tener dos significados?

En una hoja se acordó que 1 significa «ya tiene taza» y 0 significa «está esperando». Las filas de Ana y Leo dicen 1 y 0, en ese orden. ¿Quién espera?

- A. Ana
- B. Leo
- C. Los dos

**Pista** · Busca el 0 y vuelve al nombre de esa fila.

### Después del intento

- A · Su fila dice 1. Vuelve al acuerdo que usamos en esta hoja.
- B · Respuesta correcta. Pide que explique por qué.
- C · Las dos filas tienen marcas diferentes. Lee cada una por separado.

**Dos posibilidades y un bit** · Una marca que puede tomar uno de dos valores distinguibles guarda un bit de información en el sentido de capacidad. La regla acordada permite interpretarlo. El símbolo 1 también podría representar «espera» con otro acuerdo.

**Ahora sin ayuda** · Usa ahora 1 para «espera» y 0 para «ya tiene». Conserva los mismos dos símbolos, primero 1 y después 0. ¿Qué cambia?

**Comprueba tu razonamiento** · Ahora espera Ana. Los símbolos siguen iguales. Cambió el significado que decidimos darles.

**Lo que sigue** · Dos marcas juntas permiten distinguir más de dos situaciones.

**Para repasar** · Vuelve a la actividad 6.  
**Índice docente** · dos-estados-distinguibles, bit, representacion  
**Recurso para ampliar** · [Canterbury · CS Unplugged](https://www.csunplugged.org/es/topics/)

## 8. ¿Cuántos mensajes puedo enviar con dos marcas?

Cada una de dos casillas puede contener 0 o 1. Importa el orden. 01 significa que solo la segunda persona tiene taza. ¿Cuántos mensajes distintos son posibles en total?

- A. Dos
- B. Tres
- C. Cuatro

**Pista** · Fija la primera casilla en 0 y prueba las dos posibilidades de la segunda. Después fija la primera en 1.

### Después del intento

- A · Una sola casilla tiene dos posibilidades. La otra también puede cambiar.
- B · 01 y 10 son distintos. Revisa también 00 y 11.
- C · Respuesta correcta. Pide que explique por qué.

**Enumerar posibilidades** · Con 0 al principio salen 00 y 01. Con 1 al principio salen 10 y 11. No falta ningún caso porque usamos las dos opciones de cada casilla. Dos grupos de dos dan cuatro.

**Ahora sin ayuda** · Añade una tercera casilla. Escribe todos los mensajes sin repetir y explica cómo compruebas que terminaste.

**Comprueba tu razonamiento** · 000, 001, 010, 011, 100, 101, 110 y 111. Los cuatro mensajes anteriores aparecen una vez con 0 adelante y otra con 1.

**Lo que sigue** · El siguiente acuerdo usará las posiciones para escribir cantidades.

**Para repasar** · Vuelve a la actividad 7.  
**Índice docente** · bit, conteo  
**Recurso para ampliar** · [Canterbury · CS Unplugged](https://www.csunplugged.org/es/topics/)

## 9. ¿Cómo escribo cantidades usando solo dos símbolos?

Coloca delante de ti tres cajas. La de la izquierda vale cuatro fichas, la del centro dos y la de la derecha una. Un 1 activa la caja y un 0 la deja vacía. ¿Cuántas fichas representa 101?

- A. Cinco
- B. Tres
- C. Seis

**Pista** · Lee 101 de izquierda a derecha. Suma solo lo que valen las cajas activas.

### Después del intento

- A · Respuesta correcta. Pide que explique por qué.
- B · Estás contando casillas. Cada una tiene su propio valor.
- C · Seis usaría las cajas de cuatro y de dos. Revisa la posición central.

**Valor de posición y escritura binaria** · La primera caja aporta cuatro, la segunda nada y la tercera una. Por eso 101 representa cinco en binario. En decimal, diez unidades forman el siguiente grupo. En binario se agrupan de dos en dos. Así aparecen los valores uno, dos, cuatro y ocho, de derecha a izquierda.

**Ahora sin ayuda** · Escribe seis usando esas cajas. Si todas estaban activas y añades una ficha, ¿qué caja nueva necesitas?

**Comprueba tu razonamiento** · Seis se escribe 110 porque suma cuatro y dos. Las tres activas representan siete. Una ficha más completa un grupo de ocho. Con una cuarta posición escribes 1000. Con solo tres posiciones queda 000 y un grupo de ocho fuera, llamado acarreo.

**Lo que sigue** · Ya podemos anotar y seguir los valores que usa una computadora.

**Para repasar** · Vuelve a la actividad 8.  
**Índice docente** · agrupacion-decimal, valor-posicional, sistema-binario, acarreo  
**Recurso para ampliar** · [Canterbury · CS Unplugged](https://www.csunplugged.org/es/topics/)

## 10. ¿Qué hace una computadora con mis instrucciones?

Imita a la máquina en una hoja. Anota 4 en la fila «personas» y 3 en «tazas». Resta las tazas de las personas, guarda el resultado en «faltan» y muestra esa última fila. ¿Qué aparece?

- A. 4
- B. 1
- C. 3

**Pista** · Escribe cada valor antes de dar el paso siguiente. ¿Qué fila se pidió mostrar?

### Después del intento

- A · Ese es el número de personas en la primera fila.
- B · Respuesta correcta. Pide que explique por qué.
- C · Ese es el número de tazas disponibles.

**Entrada, memoria y salida** · El 4 y el 3 son los datos de entrada. Los conservamos para hacer la resta. Guardamos el resultado y lo mostramos como salida. El registro escrito de lo que cambia en cada paso se llama traza. Esta resta simple sirve mientras las personas sean tantas como las tazas o más.

**Ahora sin ayuda** · Traza el mismo método para seis personas y seis tazas. ¿Qué cambia si hay siete tazas?

**Comprueba tu razonamiento** · Con seis y seis sale cero. Con siete tazas la resta da un número menor que cero. Eso avisa de un exceso de tazas, pero no responde bien a cuántas faltan.

**Lo que sigue** · Primero escribiremos el método simple en un programa y luego corregiremos ese caso.

**Para repasar** · Vuelve a la actividad 6.  
**Índice docente** · dispositivo-de-entrada, estado, dispositivo-de-salida, memoria  
**Recurso para ampliar** · [Canterbury · Computer Science Field Guide](https://www.csfieldguide.org.nz/en/chapters/)

## 11. ¿Puedo hacer que el computador lo haga por mí?

El objetivo es mostrar cuántas tazas faltan. Recibimos dos cantidades escritas en el propio programa. En Python, = guarda el valor de la derecha bajo el nombre de la izquierda. El signo - resta. print muestra lo que hay entre paréntesis. Lee las líneas de arriba abajo. ¿Qué mostrará el programa?

```python
personas = 4
tazas = 3
print(personas - tazas)
```

- A. 7
- B. personas - tazas
- C. 1

**Pista** · Sustituye cada nombre de la última línea por su cantidad. El signo = en esta instrucción de Python guarda un valor.

### Después del intento

- A · El signo entre los nombres pide restar.
- B · Los nombres se reemplazan por sus valores al calcular.
- C · Respuesta correcta. Pide que explique por qué.

**El primer programa** · Una variable es un nombre asociado a un valor. Al ejecutar las líneas, Python usa los valores 4 y 3, calcula su diferencia y muestra 1. Puedes probarlo en un intérprete de Python 3 o seguirlo en papel.

**Ahora sin ayuda** · Cambia las dos primeras líneas para que haya nueve personas y cuatro tazas. Predice la salida. Luego intercambia las cantidades.

**Comprueba tu razonamiento** · Primero sale 5. Al intercambiarlas sale −5. En el segundo caso sobran cinco y faltan cero. El programa aún necesita una decisión.

**Lo que sigue** · Usaremos el caso que falla para corregir la regla y comprobarla.

**Para repasar** · Vuelve a la actividad 10.  
**Índice docente** · python, expresion, asignacion  
**Recurso para ampliar** · [Michigan · Python para todos](https://es.py4e.com/lessons)

## 12. ¿Cómo descubro si mi solución se equivoca?

Queremos que el resultado sea cero cuando haya suficientes tazas. La regla actual siempre resta las tazas de las personas. ¿Qué caso demuestra que debemos corregirla?

- A. Dos personas y cinco tazas.
- B. Tres personas y tres tazas.
- C. Cinco personas y dos tazas.

**Pista** · Piensa qué cantidad esperas ver cuando sobran tazas.

### Después del intento

- A · Respuesta correcta. Pide que explique por qué.
- B · La resta produce cero y eso es lo esperado.
- C · La resta da tres, justo las que faltan.

**Probar y corregir** · Con dos personas y cinco tazas la resta da −3, aunque faltan cero. La regla corregida resta solo si hay más personas que tazas. En Python if significa «si», > compara «mayor que» y else indica el otro camino. Los dos puntos abren cada grupo de instrucciones. Los espacios al comienzo indican qué línea pertenece a cada camino. Solo se ejecuta uno.

```python
personas = 2
tazas = 5
if personas > tazas:
    print(personas - tazas)
else:
    print(0)
```

**Ahora sin ayuda** · En el programa corregido, prueba estas parejas de personas y tazas en ese orden. Usa (0, 0), (4, 0), (3, 3), (4, 3) y (2, 5). Después adapta la regla para contar cuántas sillas quedan libres para una clase.

**Comprueba tu razonamiento** · Las salidas son 0, 4, 0, 1 y 0. Si hay más sillas que estudiantes, quedan libres las sillas menos los estudiantes. En otro caso quedan cero libres. Con 8 sillas y 5 estudiantes son 3, y con 4 y 5 son 0.

**Lo que sigue** · Puedes continuar con funciones y pruebas en programación, o investigar cómo se guardan los números en la máquina.

**Para repasar** · Vuelve a la actividad 4.  
**Índice docente** · condicional, depuracion, caso-de-prueba  
**Recurso para ampliar** · [Python Tutor](https://pythontutor.com/)

# Ciencias e Ingeniería de la Computación · 9 áreas y 60 ramas

Usa estas preguntas para elegir una meta. Cada bloque contiene una secuencia orientativa y una tarea. Las claves de los módulos se resuelven en el mapa. Las lecturas sirven como punto de partida. Algunas competencias requieren contenido adicional y revisión experta.

## 1. Fundamentos del conocimiento

### 1.1 · Filosofía y epistemología

**¿Cómo sé que una explicación es buena?**

Observación y opinión → razones → evidencia, límites y modelos

- **Reto** · Distingue en una noticia el dato, la interpretación y una explicación rival.
- **Módulos vinculados** · 11, 1K, 2J, 31
- **Lecturas para explorar** · [Stanford Encyclopedia · Evidence](https://plato.stanford.edu/entries/evidence/) · [Stanford Encyclopedia · Models in Science](https://plato.stanford.edu/entries/models-science/) · [Stanford Encyclopedia · Scientific Method](https://plato.stanford.edu/entries/scientific-method/)

### 1.2 · Lógica formal

**¿Qué tendría que pasar para que esta regla fuese falsa?**

Frases comprobables → conectores → predicados, cuantificadores y validez

- **Reto** · Construye una tabla para una regla y un ejemplo que refute su recíproca.
- **Módulos vinculados** · 11, 14, 38
- **Lecturas para explorar** · [forall x · Calgary](https://forallx.openlogicproject.org/html/) · [MIT · Mathematics for Computer Science, 2018](https://courses.csail.mit.edu/6.042/spring18/mcs.pdf)

### 1.3 · Demostraciones matemáticas

**¿Probar cien veces permite afirmar que siempre funciona?**

Caso y contraejemplo → demostración directa → contradicción, inducción y prueba asistida

- **Reto** · Demuestra una propiedad de una suma y explica por qué el primer caso es necesario.
- **Módulos vinculados** · 11, 14, 2R, 38
- **Lecturas para explorar** · [Hammack · Book of Proof, 3.ª ed.](https://richardhammack.github.io/BookOfProof/) · [MIT · Mathematics for Computer Science, 2018](https://courses.csail.mit.edu/6.042/spring18/mcs.pdf) · [Mathematics in Lean](https://leanprover-community.github.io/mathematics_in_lean/)

### 1.4 · Método científico

**¿Qué observación me haría cambiar de opinión?**

Pregunta → predicción → medición, control y revisión

- **Reto** · Compara dos superficies para deslizar un objeto y separa lo medido de lo supuesto.
- **Módulos vinculados** · 1E, 11, 22, 31
- **Lecturas para explorar** · [Berkeley · Understanding Science 101](https://undsci.berkeley.edu/understanding-science-101/) · [NIST/SEMATECH · Design of Experiments](https://www.itl.nist.gov/div898/handbook/pri/pri.htm)

## 2. Ciencias matemáticas

### 2.1 · Aritmética y álgebra

**¿Cuánto falta y cómo lo averiguo si cambia la cantidad?**

Agrupar → escribir números → operar, estimar fracciones y generalizar con variables

- **Reto** · Describe con una fórmula cuántas tazas faltan y comprueba cero, igualdad y exceso.
- **Módulos vinculados** · 1F, 12
- **Lecturas para explorar** · [Descartes EDAD · Matemáticas 1.º](https://proyectodescartes.org/EDAD/mat_1eso_cast-LOMLOE.htm) · [Descartes EDAD · Matemáticas 3.º](https://proyectodescartes.org/EDAD/mat_3eso_cast_LOMLOE.htm) · [OpenStax en LibreTexts · Prealgebra 2e](https://math.libretexts.org/Bookshelves/PreAlgebra/Prealgebra_2e_(OpenStax))

### 2.2 · Geometría y trigonometría

**¿Cómo calculo una altura que no alcanzo a medir?**

Formas y medidas → semejanza y ángulos → razones, coordenadas y vectores

- **Reto** · Estima una altura con una sombra y explica cuándo no sirve la comparación.
- **Módulos vinculados** · 13, 2E
- **Lecturas para explorar** · [Math Is Fun · Geometry](https://www.mathsisfun.com/geometry/index.html) · [Math Is Fun · Trigonometry](https://www.mathsisfun.com/algebra/trigonometry.html) · [Math Is Fun · Círculo unitario](https://www.mathsisfun.com/geometry/unit-circle.html)

### 2.3 · Matemáticas discretas

**¿En qué orden se pueden estudiar temas que dependen entre sí?**

Colecciones → relaciones y conteo → grafos, árboles e inducción

- **Reto** · Ordena seis materias, detecta un ciclo y justifica qué relación habría que revisar.
- **Módulos vinculados** · 14, 1B, 24
- **Lecturas para explorar** · [MIT · Mathematics for Computer Science, 2018](https://courses.csail.mit.edu/6.042/spring18/mcs.pdf) · [Levin · Discrete Mathematics, 4.ª ed.](https://discrete.openmathbooks.org/dmoi4/frontmatter.html)

### 2.4 · Cálculo y análisis

**¿Cómo cambia la velocidad en un instante?**

Patrones y funciones → razón de cambio → límites, derivadas, integrales y convergencia

- **Reto** · Estima una velocidad en una tabla y contrasta con la derivada del modelo.
- **Módulos vinculados** · 12, 15, 21, 2R
- **Lecturas para explorar** · [OpenStax · Cálculo 1, capítulo 2](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/2-introduccion) · [OpenStax · Cálculo 1, capítulo 3](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/3-introduccion) · [OpenStax · Cálculo 1, capítulo 5](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/5-introduccion) · [Lebl · Basic Analysis I y II](https://www.jirka.org/ra/html/ra-3.html)

### 2.5 · Álgebra lineal

**¿Cómo giro un dibujo sin mover punto por punto?**

Desplazamientos → vectores y matrices → transformaciones, bases y descomposiciones

- **Reto** · Aplica una matriz a un triángulo y decide si se puede recuperar el original.
- **Módulos vinculados** · 13, 21, 3M
- **Lecturas para explorar** · [UTN Buenos Aires · Álgebra y Geometría Analítica](https://aga.frba.utn.edu.ar/) · [Georgia Tech · Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) · [MIT 18.06SC · Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/)

### 2.6 · Probabilidad y estadística

**¿Cuándo puede engañarme un promedio?**

Contar casos → muestras y azar → incertidumbre, inferencia y causalidad

- **Reto** · Compara grupos de igual media con dispersión distinta y explica el posible sesgo de muestreo.
- **Módulos vinculados** · 16, 22, 2I, 39
- **Lecturas para explorar** · [Brown · Viendo la teoría](https://seeing-theory.brown.edu/es.html) · [OpenIntro Statistics](https://www.openintro.org/book/os/) · [Hernán y Robins · Causal Inference, What If](https://miguelhernan.org/whatifbook)

### 2.7 · Ecuaciones diferenciales

**¿Cómo cambia una bebida mientras se enfría?**

Cambio por unidad de tiempo → tasa dependiente del estado → ecuación y condición inicial

- **Reto** · Ajusta un modelo de enfriamiento y predice una medida reservada para la prueba.
- **Módulos vinculados** · 15, 23, 2S
- **Lecturas para explorar** · [Lebl · Differential Equations for Engineers](https://www.jirka.org/diffyqs/html/diffyqs-3.html) · [Downey · Modeling and Simulation in Python](https://greenteapress.com/wp/modeling-and-simulation-in-python/)

### 2.8 · Optimización

**¿Cómo repartir recursos limitados sin incumplir condiciones?**

Decisión y objetivo → región permitida → programación lineal, entera y optimización convexa

- **Reto** · Compara un horario factible con el mejor que encuentres y justifica la diferencia.
- **Módulos vinculados** · 2U, 35, 3M
- **Lecturas para explorar** · [Google OR-Tools](https://developers.google.com/optimization?hl=es) · [Boyd y Vandenberghe · Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/) · [Stanford EE364a · Convex Optimization I](https://web.stanford.edu/class/ee364a/)

### 2.9 · Métodos numéricos

**¿Cuándo es suficiente una aproximación?**

Redondeo y error → raíces e interpolación → estabilidad y condicionamiento

- **Reto** · Demuestra con una tabla cuándo usar un paso menor deja de mejorar un cálculo.
- **Módulos vinculados** · 15, 23, 3M
- **Lecturas para explorar** · [FNC · Convergence of finite differences](https://fncbook.com/fd-converge/) · [Driscoll y Braun · Fundamentals of Numerical Computation](https://fncbook.com/)

## 3. Ciencias físicas

### 3.1 · Mecánica

**¿Por qué se detiene un objeto que empujé?**

Posición → velocidad y aceleración → fuerza, trabajo, energía y equilibrio

- **Reto** · Dibuja fuerzas y contrasta el movimiento observado con la predicción sin rozamiento.
- **Módulos vinculados** · 1E, 17, 2V
- **Lecturas para explorar** · [Descartes EDAD · Física y Química 4.º](https://proyectodescartes.org/EDAD/fyq_4eso.htm) · [MIT 8.01SC · Mecánica clásica](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/) · [Engineering Statics · Estática](https://engineeringstatics.org/Chapter_01.html)

### 3.2 · Termodinámica

**¿Por qué se calienta un computador?**

Temperatura y calor → energía intercambiada → balance y disipación

- **Reto** · Estima la energía térmica que debe disipar un equipo durante una tarea.
- **Módulos vinculados** · 17, 2V, 3G
- **Lecturas para explorar** · [OpenStax en LibreTexts · University Physics II](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_(OpenStax)/Book%3A_University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_(OpenStax)) · [MIT · Thermodynamics and Propulsion](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/notes.html)

### 3.3 · Electromagnetismo

**¿Cómo produce corriente un imán en movimiento?**

Carga y campo → potencial y corriente → magnetismo e inducción

- **Reto** · Predice en simulación el efecto de invertir el movimiento relativo de imán y bobina.
- **Módulos vinculados** · 17, 2W
- **Lecturas para explorar** · [MIT 8.02 · Electricidad y magnetismo](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/) · [MIT 6.013 · Electromagnetics](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/pages/lecture-notes/)

### 3.4 · Química del estado sólido

**¿Por qué el cobre y el silicio se comportan distinto?**

Átomos y electrones → enlaces → estructuras cristalinas y bandas de energía

- **Reto** · Explica con un esquema cómo el enlace y la estructura se relacionan con la conducción.
- **Módulos vinculados** · 2V, 2X
- **Lecturas para explorar** · [MIT 3.091SC · Química del estado sólido](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/) · [MIT 6.012 · Microelectronic Devices](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/)

### 3.5 · Ciencia de materiales

**¿Con qué material construirías el disipador de un chip?**

Propiedad medible → estructura y transporte → selección, vida útil y coste

- **Reto** · Compara dos materiales indicando unidades, origen de los datos y restricciones.
- **Módulos vinculados** · 2V, 2X, T6
- **Lecturas para explorar** · [Cambridge · DoITPoMS](https://www.doitpoms.ac.uk/tlplib/index.php) · [EPA · Electronics Donation and Recycling](https://www.epa.gov/recycle/electronics-donation-and-recycling)

### 3.6 · Física cuántica

**¿Por qué repetir la misma preparación puede dar resultados distintos?**

Ondas y probabilidad → amplitud y medición → estados, superposición y operadores

- **Reto** · Distingue amplitud de probabilidad y predice una distribución para mediciones repetidas.
- **Módulos vinculados** · 2S, 3H
- **Lecturas para explorar** · [MIT 8.04 · Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/pages/lecture-notes/) · [IBM · Basics of Quantum Information](https://learning.quantum.ibm.com/course/basics-of-quantum-information)

## 4. Ingeniería electrónica

### 4.1 · Circuitos analógicos

**¿Qué hace que una luz cambie de intensidad?**

Camino cerrado → tensión, corriente y resistencia → condensadores, amplificación y filtros

- **Reto** · Simula un divisor bajo dos cargas y calcula la diferencia frente al caso ideal.
- **Módulos vinculados** · 17, 2W
- **Lecturas para explorar** · [All About Circuits · Direct Current](https://www.allaboutcircuits.com/textbook/direct-current/) · [Falstad · Circuit Simulator](https://www.falstad.com/circuit/) · [ngspice · Tutorial inicial](https://ngspice.sourceforge.io/ngspice-tutorial.html)

### 4.2 · Semiconductores

**¿Cómo funciona un interruptor sin piezas móviles?**

Material y portadores → unión PN → transistor y conmutación

- **Reto** · Lee una curva simulada y marca dónde un transistor aproxima un interruptor.
- **Módulos vinculados** · 17, 2X
- **Lecturas para explorar** · [MIT 6.012 · Microelectronic Devices](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · [Computation Structures · §6 CMOS](https://computationstructures.org/notes/cmos/notes.html)

### 4.3 · Electrónica digital

**¿Cómo se combinan dos señales para tomar una decisión?**

Dos estados → tablas y puertas → sumadores, reloj y memoria

- **Reto** · Comprueba las ocho entradas de un sumador de un bit con acarreo de entrada.
- **Módulos vinculados** · 1G, 18, 2Z
- **Lecturas para explorar** · [Computation Structures · §7 Combinational Logic](https://computationstructures.org/notes/combinational_logic/notes.html) · [Computation Structures · §8 Sequential Logic](https://computationstructures.org/notes/sequential_logic/notes.html) · [Nand2Tetris · Laboratorios 1–12](https://www.nand2tetris.org/course) · [Nand2Tetris · Proyecto 2](https://www.nand2tetris.org/project02)

### 4.4 · FPGA y Verilog

**¿Cómo describo un circuito que hace varias cosas a la vez?**

Señal y reloj → descripción de hardware → simulación, pruebas y tiempos

- **Reto** · Simula un contador con pausa y reinicio y entrega su diagrama temporal.
- **Módulos vinculados** · 18, 2Z
- **Lecturas para explorar** · [HDLBits · Colección de problemas](https://hdlbits.01xz.net/wiki/Problem_sets) · [Computation Structures · §8 Sequential Logic](https://computationstructures.org/notes/sequential_logic/notes.html)

### 4.5 · Diseño de circuitos integrados

**¿Por qué un circuito pequeño puede ser más lento?**

Puertas físicas → área, potencia y retardo → síntesis, colocación y análisis temporal

- **Reto** · Compara dos diseños equivalentes por consumo, área y camino crítico.
- **Módulos vinculados** · 2X, 2Z, 3G
- **Lecturas para explorar** · [MIT 6.374 · Integrated Circuits](https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/pages/lecture-notes/) · [OpenLane · Newcomers](https://openlane2.readthedocs.io/en/latest/getting_started/newcomers/index.html) · [OpenROAD · Documentación](https://openroad.readthedocs.io/en/latest/)

### 4.6 · Arquitectura de computadores

**¿Cómo se convierte una suma escrita en una operación física?**

Instrucción → registros y unidad de cálculo → ejecución, caché y paralelismo

- **Reto** · Sigue una instrucción de carga y suma y dibuja qué cambia en memoria y registros.
- **Módulos vinculados** · 18, 1A, 26, 34
- **Lecturas para explorar** · [Nand2Tetris · Proyecto 5](https://www.nand2tetris.org/project05) · [RISC-V · RV32I v2.1](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html) · [CMU 15-213 · Computer Systems](https://www.cs.cmu.edu/~213/schedule.html)

## 5. Ciencias de la computación

### 5.1 · Programación

**¿Cómo hago que la máquina repita mi método?**

Pasos cotidianos → variables, condiciones y funciones → Python, C y paradigmas

- **Reto** · Expresa el reparto en lenguaje natural y código, predice resultados y prueba límites.
- **Módulos vinculados** · 10, 19, 1J, 1A, 2G
- **Lecturas para explorar** · [Michigan · Python para todos](https://es.py4e.com/lessons) · [Python Tutor](https://pythontutor.com/) · [Beej · Guide to C Programming](https://beej.us/guide/bgc/html/split/)

### 5.2 · Algoritmos

**¿Cómo encuentro un nombre sin leer toda la lista?**

Búsqueda lineal → orden y descarte → recursión, estrategia y corrección

- **Reto** · Traza una búsqueda binaria y explica por qué no descarta la solución.
- **Módulos vinculados** · 19, 1B, 24
- **Lecturas para explorar** · [Princeton · BinarySearch.java](https://algs4.cs.princeton.edu/11model/BinarySearch.java.html) · [MIT 6.006 · Lecture Notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/) · [Erickson · Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/)

### 5.3 · Estructuras de datos

**¿Cómo guardo la información según cómo la voy a usar?**

Lista y cola → árboles y tablas → índices y costes

- **Reto** · Compara una cola, una lista y una tabla para tres tareas con operaciones distintas.
- **Módulos vinculados** · 1B, 29, 33
- **Lecturas para explorar** · [Morin · Open Data Structures](https://opendatastructures.org/ods-python/Contents.html) · [Morin · B-Trees §14.2](https://opendatastructures.org/ods-python/14_2_B_Trees.html)

### 5.4 · Computabilidad

**¿Todo problema bien definido admite un programa que siempre termine?**

Reglas y estados → autómatas y lenguajes → máquinas universales y decidibilidad

- **Reto** · Construye un autómata para una regla sencilla y explica qué memoria tiene.
- **Módulos vinculados** · 14, 25
- **Lecturas para explorar** · [MIT 18.404J · Theory of Computation](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/lecture-notes/) · [Barak · Introduction to Theoretical Computer Science](https://introtcs.org/)

### 5.5 · Complejidad computacional

**¿Cuánto más trabajo habrá si duplico la entrada?**

Contar operaciones → crecimiento y cotas → clases de complejidad y aproximación

- **Reto** · Predice y mide cómo crecen dos métodos. Distingue una medición de una prueba.
- **Módulos vinculados** · 1B, 24, 25, 3A
- **Lecturas para explorar** · [MIT 6.046J · Design and Analysis](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/) · [Barak · Introduction to Theoretical Computer Science](https://introtcs.org/)

### 5.6 · Lenguajes y compiladores

**¿Cómo entiende una máquina una expresión con paréntesis?**

Texto y símbolos → gramática, árbol y evaluación → tipos y generación de código

- **Reto** · Construye un intérprete de expresiones que explique también los errores de sintaxis.
- **Módulos vinculados** · 1A, 2G, 28
- **Lecturas para explorar** · [Nystrom · Crafting Interpreters](https://craftinginterpreters.com/contents.html) · [Krishnamurthi · PLAI](https://plai.org/) · [LLVM · My First Language Frontend](https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/index.html)

### 5.7 · Métodos formales

**¿Cómo sé que una propiedad se conserva en todas las ejecuciones?**

Reglas y pruebas → invariantes y transiciones → verificación de modelos y pruebas mecanizadas

- **Reto** · Especifica un contador limitado, detecta una transición errónea y verifica la corrección.
- **Módulos vinculados** · 11, 14, 28, 38
- **Lecturas para explorar** · [Software Foundations · Colección](https://softwarefoundations.cis.upenn.edu/) · [Learn TLA+](https://learntla.com/) · [Mathematics in Lean](https://leanprover-community.github.io/mathematics_in_lean/)

## 6. Ingeniería de sistemas y software

### 6.1 · Sistemas operativos

**¿Cómo pueden ejecutarse dos programas al mismo tiempo?**

Programa y recurso → proceso, memoria y archivo → concurrencia y aislamiento

- **Reto** · Dibuja la alternancia de dos procesos y explica qué se conserva en un cambio de contexto.
- **Módulos vinculados** · 1C, 27, T4
- **Lecturas para explorar** · [Wisconsin · OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) · [OSTEP · Homework](https://pages.cs.wisc.edu/~remzi/OSTEP/Homework/homework.html) · [MIT 6.1810 · Calendario 2024](https://pdos.csail.mit.edu/6.1810/2024/schedule.html)

### 6.2 · Redes y comunicaciones

**¿Qué pasa entre escribir una dirección y ver la página?**

Cliente y servidor → paquetes y rutas → transporte, nombres, HTTP y movilidad

- **Reto** · Traza una petición y predice el efecto de aumentar el retardo de enlace.
- **Módulos vinculados** · 1I, 1D, T5, 3F
- **Lecturas para explorar** · [Bonaventure · Computer Networking, 3.ª ed.](https://beta.computer-networking.info/syllabus/default/index.html) · [Kurose y Ross · Interactive Problems](https://gaia.cs.umass.edu/kurose_ross/interactive/) · [IETF · RFC 9110](https://www.rfc-editor.org/rfc/rfc9110)

### 6.3 · Bases de datos

**¿Cómo guardo notas sin duplicar estudiantes?**

Tablas y claves → consultas y transacciones → índices y motores

- **Reto** · Diseña una biblioteca con integridad referencial y muestra un plan antes y después de indexar.
- **Módulos vinculados** · 29, 2Q, 33
- **Lecturas para explorar** · [PostgreSQL · Tutorial SQL](https://www.postgresql.org/docs/current/tutorial-sql.html) · [PostgreSQL · Definición de datos](https://www.postgresql.org/docs/current/ddl.html) · [CMU 15-445 · Database Systems, 2024](https://15445.courses.cs.cmu.edu/fall2024/schedule.html)

### 6.4 · Sistemas distribuidos

**¿Qué ocurre si dos equipos guardan notas distintas sin conexión?**

Mensajes → orden y fallos parciales → réplicas, coordinación y consistencia

- **Reto** · Dibuja dos historias posibles y especifica qué sucede al recuperar la comunicación.
- **Módulos vinculados** · 2K, 32, 3O
- **Lecturas para explorar** · [Cambridge · Distributed Systems](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf) · [Ongaro y Ousterhout · Raft, versión extendida](https://raft.github.io/raft.pdf) · [MIT 6.5840 · Calendario de distribuidos](https://pdos.csail.mit.edu/6.824/schedule.html)

### 6.5 · Computación paralela

**¿Por qué cuatro trabajadores no siempre tardan una cuarta parte?**

Tareas independientes → reparto y sincronización → memoria compartida y aceleradores

- **Reto** · Compara una suma secuencial y otra paralela separando cálculo de transferencia.
- **Módulos vinculados** · 2K, 34
- **Lecturas para explorar** · [LLNL · Introduction to Parallel Computing](https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial) · [LLNL · OpenMP](https://hpc-tutorials.llnl.gov/openmp/) · [NVIDIA · CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/)

### 6.6 · Seguridad y privacidad

**¿Quién debería poder ver mis notas?**

Datos y permisos → identidad y acceso → diseño seguro, privacidad y recuperación

- **Reto** · Comprueba con perfiles ficticios los permisos de lectura, corrección y borrado en la aplicación propia.
- **Módulos vinculados** · 2J, 2C, 2P, T4
- **Lecturas para explorar** · [AEPD · Privacidad desde el diseño](https://www.aepd.es/guias/guia-privacidad-desde-diseno.pdf) · [OWASP · Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · [NIST SP 800-218 · SSDF 1.1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf)

### 6.7 · Arquitectura de software

**¿Cómo cambio una parte sin romper el resto?**

Necesidades → contratos y pruebas → módulos, interfaces accesibles, evolución y decisiones

- **Reto** · Compara dos diseños y cambia una regla de negocio conservando las pruebas anteriores.
- **Módulos vinculados** · 1J, 2A, 2B, 2H, 2N, T1, 2F, 3L
- **Lecturas para explorar** · [MIT 6.031 · Software Construction](https://web.mit.edu/6.031/www/sp22/) · [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html) · [NASA · Systems Engineering Handbook, §4](https://www.nasa.gov/reference/4-0-system-design-processes/) · [NASA · Systems Engineering Handbook, §5](https://www.nasa.gov/reference/5-0-product-realization/)

### 6.8 · Infraestructura y fiabilidad

**¿Cómo sé que la aplicación sigue prestando servicio?**

Procesos y servicios → despliegue y observación → objetivos, incidentes y restauración

- **Reto** · Restaura un entorno de práctica y documenta tiempo, datos recuperados y causas del fallo.
- **Módulos vinculados** · 2L, 2O, 3L
- **Lecturas para explorar** · [Google · Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/) · [Google · The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/) · [Kubernetes · Conceptos](https://kubernetes.io/es/docs/concepts/)

## 7. Inteligencia artificial

### 7.1 · IA simbólica

**¿Puede un sistema tomar decisiones siguiendo reglas explícitas?**

Hechos y reglas → búsqueda y restricciones → planificación y agentes

- **Reto** · Compara dos planes para ordenar tareas y justifica por qué uno viola una condición.
- **Módulos vinculados** · 11, 14, 2D, T2
- **Lecturas para explorar** · [Berkeley · CS188 Textbook](https://inst.eecs.berkeley.edu/~cs188/textbook/) · [Poole y Mackworth · Artificial Intelligence, 3.ª ed.](https://artint.info/3e/html/ArtInt3e.html)

### 7.2 · Aprendizaje automático

**¿Cómo aprende un sistema de ejemplos y qué puede salir mal?**

Datos y variables → entrenamiento y prueba → predicción, error y generalización

- **Reto** · Entrena una referencia sencilla y compara con otro modelo sobre datos reservados.
- **Módulos vinculados** · 2I, 22, 2D, 3J
- **Lecturas para explorar** · [James et al. · ISL](https://www.statlearning.com/) · [Google · Curso intensivo de aprendizaje automático](https://developers.google.com/machine-learning/crash-course?hl=es) · [scikit-learn · Common Pitfalls](https://scikit-learn.org/stable/common_pitfalls.html)

### 7.3 · Deep Learning

**¿Cómo se ajustan muchas operaciones encadenadas?**

Suma ponderada y activación → capas y pérdida → gradientes, ajuste y validación

- **Reto** · Calcula una predicción y un paso de ajuste de una red pequeña. Verifica por diferencias finitas.
- **Módulos vinculados** · 21, 2D, 35
- **Lecturas para explorar** · [Dive into Deep Learning](https://d2l.ai/) · [Boyd y Vandenberghe · Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/)

### 7.4 · Transformers y LLM

**¿Cómo cambia el significado de banco según las palabras cercanas?**

Unidades de texto → vectores y similitud → atención, posiciones, generación y evaluación

- **Reto** · Calcula tres pesos de atención y explica por qué elegir una palabra probable no garantiza veracidad.
- **Módulos vinculados** · 35, 36
- **Lecturas para explorar** · [Jurafsky y Martin · Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) · [D2L · Transformer](https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html) · [NeurIPS 2017 · Attention Is All You Need](https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html)

### 7.5 · Visión artificial

**¿Cómo reconoce una máquina una forma dentro de una foto?**

Píxeles y filtros → geometría y rasgos → clasificación, detección y segmentación

- **Reto** · Compara un filtro con un clasificador distinguiendo ubicación, etiqueta y error.
- **Módulos vinculados** · 1G, 2E, 37
- **Lecturas para explorar** · [MIT · Foundations of Computer Vision](https://visionbook.mit.edu/) · [scikit-image · Ejemplos](https://scikit-image.org/docs/stable/auto_examples/index.html) · [Stanford CS231n · Visión](https://cs231n.stanford.edu/)

### 7.6 · Aprendizaje por refuerzo

**¿Cómo se elige una acción cuando el beneficio llega después?**

Estado, acción y recompensa → política y valor → exploración y decisiones secuenciales

- **Reto** · Compara dos políticas en una cuadrícula y explica el efecto del horizonte.
- **Módulos vinculados** · 2D, 3N
- **Lecturas para explorar** · [Berkeley · CS188 Textbook](https://inst.eecs.berkeley.edu/~cs188/textbook/) · [CMU 10-703 · Deep Reinforcement Learning](https://www.andrew.cmu.edu/course/10-703/)

### 7.7 · Sistemas de recuperación de información

**¿Por qué el buscador devuelve esa ficha primero?**

Palabras e índice → puntuación y relevancia → búsqueda semántica y reordenación

- **Reto** · Compara búsquedas literales y semánticas con consultas reservadas. Separa recuperar de redactar.
- **Módulos vinculados** · 29, 2I, 3I, 36
- **Lecturas para explorar** · [NIST · TREC](https://trec.nist.gov/) · [Sentence Transformers · Retrieve and Re-Rank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) · [NeurIPS 2020 · Retrieval-Augmented Generation](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html)

## 8. Ingeniería interdisciplinaria

### 8.1 · Procesamiento de señales

**¿Qué se pierde al grabar un sonido?**

Variación en el tiempo → muestras y frecuencia → espectros, filtrado y reconstrucción

- **Reto** · Genera dos tonos que produzcan las mismas muestras y explica cómo evitar la confusión.
- **Módulos vinculados** · 17, 2Y, 2T, 3F
- **Lecturas para explorar** · [MIT RES.6-007 · Signals and Systems](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/pages/lecture-notes/) · [Smith · DSP Guide](https://www.dspguide.com/pdfbook.htm)

### 8.2 · Control automático

**¿Cómo mantiene la temperatura un termostato?**

Medición y consigna → error y corrección → estabilidad, ruido y realimentación

- **Reto** · Simula un cambio de consigna y mide sobreimpulso y tiempo de establecimiento.
- **Módulos vinculados** · 2S, 2Y, 3C
- **Lecturas para explorar** · [Åström y Murray · Feedback Systems, 2.ª ed.](https://fbsbook.org/) · [Python Control Systems Library](https://python-control.readthedocs.io/en/latest/)

### 8.3 · Sistemas empotrados

**¿Cómo sabe un dispositivo cuándo leer un sensor?**

Entrada y salida → microcontrolador e interrupciones → plazos y consumo

- **Reto** · Construye una traza de tareas periódicas e identifica un incumplimiento del plazo.
- **Módulos vinculados** · 26, 2Z, 3D
- **Lecturas para explorar** · [Arduino · Learn](https://docs.arduino.cc/learn/) · [Zephyr · Introducción](https://docs.zephyrproject.org/latest/introduction/index.html) · [Zephyr · Scheduling](https://docs.zephyrproject.org/latest/kernel/services/scheduling/index.html)

### 8.4 · Robótica

**¿Cómo llega una mano mecánica a un punto?**

Posición y ángulo → articulaciones y trayectorias → percepción y control

- **Reto** · Simula un brazo de dos segmentos y detecta un destino imposible.
- **Módulos vinculados** · 13, 3C, 3D, 3E
- **Lecturas para explorar** · [Lynch y Park · Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/) · [ROS 2 Jazzy · Tutoriales](https://docs.ros.org/en/jazzy/Tutorials.html)

### 8.5 · Computación gráfica

**¿Cómo termina una escena tridimensional en una pantalla plana?**

Coordenadas y color → proyección y cámara → renderizado e interacción

- **Reto** · Proyecta un triángulo y explica el efecto de la distancia a la cámara.
- **Módulos vinculados** · 2E, 2M, T3, 37
- **Lecturas para explorar** · [Shirley et al. · Ray Tracing in One Weekend](https://raytracing.github.io/) · [Pharr, Jakob y Humphreys · PBRT 4](https://pbr-book.org/4ed/contents)

### 8.6 · Computación cuántica

**¿Qué podemos leer al final de un circuito cuántico?**

Vectores complejos → qubits y operaciones → circuitos, ruido y medición

- **Reto** · Calcula una distribución de salida y contrástala con ejecuciones simuladas.
- **Módulos vinculados** · 21, 2S, 3H
- **Lecturas para explorar** · [IBM · Basics of Quantum Information](https://learning.quantum.ibm.com/course/basics-of-quantum-information) · [MIT 8.04 · Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/pages/lecture-notes/)

### 8.7 · Computación científica

**¿Cómo compruebo que una simulación representa lo que quiero estudiar?**

Modelo y unidades → aproximación numérica → convergencia y validación

- **Reto** · Calcula el error al variar el paso e identifica qué parte corresponde al modelo.
- **Módulos vinculados** · 1E, 23, 2S, 3M
- **Lecturas para explorar** · [Driscoll y Braun · Fundamentals of Numerical Computation](https://fncbook.com/) · [SciPy · Guía de usuario](https://docs.scipy.org/doc/scipy/tutorial/index.html) · [Downey · Modeling and Simulation in Python](https://greenteapress.com/wp/modeling-and-simulation-in-python/)

## 9. Investigación científica

### 9.1 · Literatura académica

**¿De dónde salió esta afirmación?**

Fuente primaria → cita y lectura crítica → versiones y trabajos relacionados

- **Reto** · Comprueba una afirmación en el original, indicando versión y pasaje.
- **Módulos vinculados** · 1K, 31, 41
- **Lecturas para explorar** · [Keshav · How to Read a Paper](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf) · [Zotero · The Basics](https://www.zotero.org/support/quick_start_guide) · [arXiv · Identificadores](https://info.arxiv.org/help/arxiv_identifier.html)

### 9.2 · Diseño experimental

**¿Cómo distingo una mejora de una coincidencia?**

Pregunta y variable → control y comparación → aleatorización, efecto y límites

- **Reto** · Define por anticipado la métrica y una hipótesis alternativa para el experimento.
- **Módulos vinculados** · 1E, 22, 31, 39, 3K
- **Lecturas para explorar** · [NIST/SEMATECH · Design of Experiments](https://www.itl.nist.gov/div898/handbook/pri/pri.htm) · [Center for Open Science · Prerregistro](https://www.cos.io/initiatives/prereg)

### 9.3 · Reproducibilidad

**¿Puede otra persona obtener mi resultado?**

Datos y pasos → código, versiones y entorno → artefacto revisable

- **Reto** · Reproduce una tabla en un entorno limpio y conserva el registro de discrepancias.
- **Módulos vinculados** · 1H, 2I, 31, 3B
- **Lecturas para explorar** · [The Turing Way · Reproducible Research](https://book.the-turing-way.org/reproducible-research/reproducible-research/) · [National Academies · Reproducibility and Replicability](https://www.nationalacademies.org/read/25303/chapter/2) · [USENIX OSDI 2024 · Artifact Evaluation](https://www.usenix.org/conference/osdi24/call-for-artifacts)

### 9.4 · Estado del arte

**¿Qué se sabe hoy y qué sigue en discusión?**

Consulta → selección y contraste → mapa de acuerdos y controversias

- **Reto** · Contrasta un trabajo, una ampliación y una crítica con criterios explícitos y fecha de corte.
- **Módulos vinculados** · 31, 3B, 41
- **Lecturas para explorar** · [OpenAlex · Guía de uso](https://docs.openalex.org/) · [PRISMA 2020 · Checklist](https://www.prisma-statement.org/prisma-2020-checklist) · [arXiv · Taxonomía oficial](https://arxiv.org/category_taxonomy)

### 9.5 · Contribución original

**¿Qué aporta el resultado frente al trabajo más cercano?**

Laguna → propuesta y contraste → robustez, límites y revisión independiente

- **Reto** · Documenta una diferencia verificable y una observación que invalidaría tu tesis.
- **Módulos vinculados** · 41, 42
- **Lecturas para explorar** · [NeurIPS · Paper Checklist](https://neurips.cc/public/guides/PaperChecklist) · [Center for Open Science · Prerregistro](https://www.cos.io/initiatives/prereg) · [USENIX OSDI 2024 · Artifact Evaluation](https://www.usenix.org/conference/osdi24/call-for-artifacts)

### 9.6 · Defensa doctoral

**¿Qué afirmación resistiría la revisión de especialistas?**

Contribución y evidencia → objeciones → respuesta, defensa y continuidad

- **Reto** · Prepara una defensa y registra qué objeciones siguen abiertas tras la revisión externa.
- **Módulos vinculados** · 3B, 42, 43
- **Lecturas para explorar** · [Stanford · PhD in Computer Science](https://www.cs.stanford.edu/phd-program-overview) · [Google · Technical Writing One](https://developers.google.com/tech-writing/one) · [Zenodo · Create new upload](https://help.zenodo.org/docs/deposit/create-new-upload/)

# Atlas 3 · Mapa de estudio

Empieza por las doce actividades o por una prueba práctica de entrada. Este inventario agrupa contenidos para diseñar lecciones. El orden de lectura se decide por el problema, la profundidad y las bases de cada estudiante.

## Rutas de orientación

Las primeras rutas desarrollan habilidades específicas. Los itinerarios de maestría indican mínimos técnicos y presuponen competencias de pregrado. El módulo 3B exige 31 y al menos una de las ramas admitidas con sus bases. Para investigación doctoral se continúa con 41, 42 y 43.

**1. Inicio por la práctica** · Un programa pequeño, con especificación y pruebas, desde la primera carpeta.  
10 → 1F → 11 → 1H → 19 → 1J

**2. Del bit al computador** · Una ALU en simulación, una llamada de C y una traza de instrucciones.  
10 → 1F → 11 → 1H → 19 → 1G → 18 → 1A → 26  
Repasos externos cuando se necesiten · numero, valor-posicional, suma, resta, producto, division, entero, potencia, recta-numerica, coordenadas, punto-y-recta, triangulo, teorema-de-pitagoras, distancia, magnitud, unidad, medida, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia

**3. Matemáticas para computación** · Pruebas, incertidumbre, información, ecuaciones y optimización.  
10 → 1F → 11 → 1H → 19 → 12 → 13 → 14 → 16 → 15 → 21 → 22 → 23 → 2R → 2S → 2T → 2U  
Repasos externos cuando se necesiten · dos-estados-distinguibles, bit

**4. Mi web educativa** · Lleva datos, servidor e interfaz hasta una revisión del proyecto por otro estudiante.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 1E → 1G → 14 → 18 → 1A → 1B → 1C → 1D → 29 → 2A → 2B → 2J → 2C → 2H → 2L → 2N → 2F

**5. Ciencias de la computación** · Núcleo sugerido de pregrado, incluida teoría, ciencia de datos, algoritmos y aplicaciones.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 17 → 21 → 22 → 24 → 25 → 26 → 27 → 2G → 28 → 29 → 2A → 2B → 2J → 2C → 2D → 2E → 2H → 2I → 2K → 2L → 2N → 2V → 2F

**6. Ingeniería de computadores** · Reúne laboratorio, electrónica, arquitectura, señales y software. Añade 3D o 3G al especializarte.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 17 → 21 → 22 → 23 → 26 → 27 → 29 → 2A → 2B → 2J → 2C → 2H → 2K → 2L → 2N → 2S → 2V → 2W → 2X → 2Y → 2Z → 2F

**7. Máster en sistemas y datos** · Compara estrategias de almacenamiento y recuperación distribuidos.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 22 → 26 → 27 → 29 → 2A → 2I → 2K → 2Q → 31 → 32 → 33 → 3O → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia, aprendizaje-supervisado

**8. Máster en robótica** · Integra ecuaciones, control, tiempo real e interfaces en un brazo simulado.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 15 → 17 → 21 → 22 → 23 → 26 → 27 → 2A → 2H → 2S → 2W → 2Y → 2Z → 31 → 3C → 3D → 3E → 3B  
Repasos externos cuando se necesiten · red, paso-de-mensajes

**9. Máster en circuitos integrados** · De materiales y semiconductores al diseño digital y evaluación del coste físico.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 15 → 17 → 21 → 22 → 23 → 26 → 2A → 2S → 2V → 2W → 2X → 2Z → 31 → 3G → 3B

**10. Máster en inteligencia artificial** · De álgebra, probabilidad y algoritmos a experimentos de entrenamiento.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 23 → 24 → 2A → 2D → 31 → 35 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, variable-de-decision, funcion-objetivo, region-factible, programacion-lineal

**11. Máster en lenguaje y búsqueda** · Contrasta un buscador léxico, recuperación semántica y generación apoyada en fuentes.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 23 → 24 → 29 → 2A → 2D → 2I → 31 → 35 → 36 → 3I → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, dos-estados-distinguibles, bit, codificacion-de-texto, variable-de-decision, funcion-objetivo, region-factible, programacion-lineal

**12. Máster en compiladores y verificación** · Justifica la corrección de una transformación de lenguaje.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 15 → 22 → 25 → 2G → 28 → 2A → 31 → 38 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones

**13. Máster en matemáticas computacionales** · Aproximación de bajo rango, condicionamiento y optimización.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 23 → 2A → 2R → 2U → 31 → 3M → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, resolucion-instrumental, registro-de-observaciones, incertidumbre

**14. Máster en interacción** · Diseña y evalúa una interfaz accesible con un protocolo ético.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1E → 14 → 16 → 1B → 15 → 22 → 2A → 2B → 2J → 31 → 3K → 3B

**15. Máster · Sistemas distribuidos** · Simula un almacén replicado y documenta una elección de líder durante una partición.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 22 → 26 → 27 → 2A → 2K → 31 → 32 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia, entidad, modelo-relacional, sql, transaccion

**16. Máster · Motores de bases de datos** · Compara dos planes con datos sesgados y explica el error de estimación.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 15 → 22 → 26 → 27 → 29 → 2A → 31 → 33 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia, aprendizaje-supervisado

**17. Máster · Computación paralela y rendimiento** · Perfila una reducción y separa coste de cómputo y transferencia.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 21 → 22 → 23 → 26 → 27 → 2A → 2K → 31 → 34 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia

**18. Máster · Visión y síntesis de imágenes** · Evalúa segmentación en escenas sintéticas y mide el efecto de la iluminación.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 23 → 24 → 2A → 2D → 2E → 31 → 35 → 37 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, pixel, variable-de-decision, funcion-objetivo, region-factible, programacion-lineal

**19. Máster · Inferencia causal** · Contrasta una asociación y un efecto estimado con datos simulados de mecanismo conocido.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 2A → 31 → 39 → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones

**20. Máster · Algoritmos y complejidad avanzada** · Demuestra la garantía de una aproximación para cobertura de vértices y busca casos ajustados.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 22 → 24 → 25 → 2A → 31 → 3A → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, variable-de-decision, funcion-objetivo

**21. Máster · Control automático** · Controla un modelo simulado con ruido y saturación. Informa error, sobreimpulso, tiempo de establecimiento y margen frente a cambios.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1E → 14 → 16 → 1B → 15 → 17 → 21 → 22 → 23 → 2A → 2H → 2S → 2W → 2Y → 31 → 3C → 3B

**22. Máster · Sistemas empotrados y tiempo real** · Simula tres tareas con plazos, inyecta retrasos en datos de prueba y justifica qué garantías permiten las mediciones.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 15 → 17 → 22 → 26 → 27 → 2A → 2H → 2Z → 31 → 3D → 3B

**23. Máster · Comunicaciones digitales y redes físicas** · Simula dos modulaciones con el mismo presupuesto energético. Grafica error e incertidumbre al cambiar la relación señal-ruido.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 21 → 22 → 23 → 2A → 2S → 2T → 2Y → 31 → 3F → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones, movimiento, velocidad, aceleracion, masa, fuerza, trabajo, energia, carga, voltaje, corriente, potencia-electrica

**24. Máster · Computación cuántica y física** · Calcula probabilidades de un circuito de dos qubits y compara con un simulador. Explica qué se pierde al medir.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 23 → 2A → 2S → 31 → 3H → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones

**25. Máster · Ingeniería de aprendizaje automático** · Entrega un modelo pequeño con ficha, versión de datos, prueba de deriva y criterio de retirada. Simula cambios antes de operar.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 21 → 22 → 23 → 24 → 29 → 2A → 2B → 2J → 2C → 2D → 2I → 2L → 2O → 2Q → 31 → 35 → 3J → 3B  
Repasos externos cuando se necesiten · parte-interesada, necesidad, requisito-funcional, estimacion-de-esfuerzo, variable-de-decision, funcion-objetivo, region-factible, programacion-lineal

**26. Máster · Arquitectura y fiabilidad de software** · Defiende una migración incremental con plan de retirada, continuidad y reversión. Ensaya en entorno local con un incidente simulado.  
10 → 1F → 11 → 1H → 19 → 1J → 1I → 1K → 12 → 13 → 1E → 1G → 14 → 16 → 18 → 1A → 1B → 1C → 1D → 15 → 22 → 29 → 2A → 2B → 2J → 2C → 2H → 2L → 2N → 2O → 2P → 31 → 3L → 3B

**27. Máster · Procesos estocásticos y decisión** · Optimiza una cola simulada con dos políticas. Compara tiempo de espera, longitud y sensibilidad a la distribución de llegada.  
10 → 1F → 11 → 1H → 19 → 1J → 1K → 12 → 13 → 14 → 16 → 1B → 15 → 21 → 22 → 24 → 2A → 2D → 2U → 31 → 3N → 3B  
Repasos externos cuando se necesiten · pregunta-cientifica, magnitud, unidad, medida, registro-de-observaciones

## Cómo leer el inventario

Cada línea indica título, identificador y bases directas propuestas a la derecha de la flecha. Un guion largo significa que no se ha impuesto una base. El símbolo ◆ conserva un enlace de la web inicial. La línea adicional de estas 93 fichas indica fuente, localizador y ejercicio. Las claves bibliográficas se consultan en el índice de fuentes. Las dependencias sirven para ofrecer un repaso cuando haga falta. No las uses como filtro para excluir a quien empieza.

## Nivel 1 · Ciclo básico

### 10 · Aprender y orientarse

Bases del módulo · —  
Lectura central · ies  
Bibliografía · ies, csf, su, edu, guides, hist, cmu  
Evidencia · Describe cómo se guarda una letra y marca qué pasos no puedes explicar todavía. Repite al final del ciclo.

- Mapa del computador · mapa-del-computador ← —
- Dispositivo de entrada · dispositivo-de-entrada ← mapa-del-computador
- Dispositivo de salida · dispositivo-de-salida ← mapa-del-computador
- Dato e información · dato-e-informacion ← —
- Estado · estado ← —
- Representación · representacion ← dato-e-informacion
- Abstracción · abstraccion ← representacion
- Descomposición · descomposicion ← —
- Predicción · prediccion ← —
- Recuperación activa · recuperacion-activa ← —
- Práctica espaciada · practica-espaciada ← recuperacion-activa
- Autoevaluación · autoevaluacion ← prediccion

### 1F · Puente de numeración inicial

Bases del módulo · —  
Lectura central · arithes  
Bibliografía · arithes, arith, bas  
Evidencia · Agrupa 23 fichas en decenas y unidades y calcula cuánto falta para 30 de dos formas.

- Correspondencia uno a uno · correspondencia-uno-a-uno ← —
- Magnitud y orden · magnitud-y-orden ← correspondencia-uno-a-uno
- Comparación de cantidades · comparacion-de-cantidades ← magnitud-y-orden
- Agrupación decimal · agrupacion-decimal ← correspondencia-uno-a-uno
- Lectura de tablas · lectura-de-tablas ← —
- Estimación mental · estimacion-mental ← comparacion-de-cantidades

### 11 · Pensar con precisión

Bases del módulo · —  
Lectura central · logic2  
Bibliografía · logic2, mcs, proof, sep, prop, df, ev, model, sci  
Evidencia · Refuta la recíproca de una implicación verdadera y distingue una prueba de diez observaciones.

- ◆ Objeto · objeto ← —
  - logic2 · Parte V, nombres y predicados · Señala un objeto, dos nombres para él y algo que sea cierto sobre él.
- ◆ Identidad · identidad ← objeto
  - logic2 · Parte V, Identity · Distingue dos tarjetas de texto idéntico de dos nombres para una tarjeta.
- ◆ Propiedad · propiedad ← objeto
  - prop · Predicación · Da una propiedad compartida por dos objetos diferentes.
- ◆ Definición · definicion ← propiedad
  - df · Tipos y finalidad de las definiciones · Enuncia qué cuenta como triángulo y descarta un caso límite.
- Ejemplo · ejemplo ← definicion
- ◆ Proposición · logica ← definicion
  - mcs · §1.1 Propositions · Clasifica una pregunta, una afirmación falsa y una expresión con incógnita.
- Negación · negacion ← logica
- Conjunción · conjuncion ← logica
- Disyunción · disyuncion ← logica
- ◆ Implicación · imp ← logica
  - mcs · §1.5 y capítulo 3 · Explica por qué una implicación solo falla con antecedente verdadero y conclusión falsa.
- Recíproca · reciproca ← imp
- Equivalencia lógica · equivalencia-logica ← imp
- Predicado · predicado ← propiedad
- ◆ Cuantificador · cuantificador ← predicado
  - logic2 · Parte V, Sentences with one quantifier · Niega «todo archivo tiene nombre» sin cambiar el dominio.
- ◆ Demostración · prueba ← imp
  - mcs · §§1.5–1.9 · Justifica que la suma de dos enteros pares es par partiendo de su definición.
- ◆ Contraejemplo · contraejemplo ← cuantificador, imp
  - proof · Refutación de enunciados · Refuta «todo número primo es impar» y explica por qué basta un ejemplo.
- ◆ Evidencia · evidencia ← logica
  - ev · Evidencia e hipótesis · Enumera datos a favor y en contra de que un programa ordene siempre.
- ◆ Modelo · modelo ← evidencia
  - model · Idealización y representación · Dibuja un modelo de una cola y nombra un comportamiento que omite.
- Premisa · premisa ← logica
- Conclusión · conclusion ← logica
- Argumento · argumento ← premisa, conclusion
- Axioma · axioma ← logica
- Validez · validez ← argumento
- Condición necesaria · condicion-necesaria ← imp
- Condición suficiente · condicion-suficiente ← imp
- Prueba por contradicción · prueba-por-contradiccion ← prueba, negacion
- Refutabilidad · refutabilidad ← evidencia

### 1H · Alfabetización digital y terminal

Bases del módulo · 10  
Lectura central · sh  
Bibliografía · sh, tools, git, g  
Evidencia · Crea un directorio de práctica y reproduce desde instrucciones escritas una transformación de dos archivos sin tocar los originales.

- Sistema de carpetas · sistema-de-carpetas ← —
- Ruta absoluta · ruta-absoluta ← sistema-de-carpetas
- Ruta relativa · ruta-relativa ← sistema-de-carpetas
- Extensión · extension ← sistema-de-carpetas
- Texto plano · texto-plano ← —
- Intérprete de órdenes · interprete-de-ordenes ← —
- Salida estándar · salida-estandar ← interprete-de-ordenes
- Redirección · redireccion ← salida-estandar
- Permisos de archivo · permisos-de-archivo ← sistema-de-carpetas
- Historial de cambios · historial-de-cambios ← texto-plano
- Respaldo · respaldo ← sistema-de-carpetas

### 19 · Herramientas y programación inicial

Bases del módulo · 1H, 1F  
Lectura central · py4  
Bibliografía · py4, cs50, py, pyt, cst, tools, git, csf  
Evidencia · Programa un clasificador de palabras, cubre entradas inválidas y registra las decisiones con Git.

- Terminal · terminal ← interprete-de-ordenes
- Ruta de archivo · ruta-de-archivo ← sistema-de-carpetas
- Editor · editor ← texto-plano
- Git · git ← historial-de-cambios
- Repositorio · repositorio ← git
- ◆ Algoritmo · algoritmo ← descomposicion
  - csf · Capítulo 2 · Da instrucciones finitas para encontrar el máximo e indica qué ocurre con una lista vacía.
- Pseudocódigo · pseudocodigo ← algoritmo
- Python · python ← —
- Expresión · expresion ← python
- Asignación · asignacion ← expresion
- ◆ Tipo de dato · tipo ← expresion
  - py4 · Variables y expresiones · Predice qué hace el operador + con dos textos y con dos números.
- Condicional · condicional ← expresion
- ◆ Bucle · bucle ← algoritmo
  - py4 · Iteraciones · Traza contador y acumulador y explica cuándo termina.
- Función de programa · funcion-de-programa ← algoritmo
- Prueba unitaria · prueba-unitaria ← funcion-de-programa
- Depuración · depuracion ← algoritmo
- Entrada de usuario · entrada-de-usuario ← python
- Función con parámetros · funcion-con-parametros ← funcion-de-programa
- Valor de retorno · valor-de-retorno ← funcion-de-programa
- Excepción · excepcion ← python
- Diccionario · diccionario ← tipo
- Archivos de texto · archivos-de-texto ← texto-plano, python

### 1J · Diseñar antes de programar

Bases del módulo · 11, 19  
Lectura central · htdp  
Bibliografía · htdp, pyt, cst, test  
Evidencia · Especifica una función que valide un nombre de usuario y prueba el vacío y la longitud máxima.

- Firma · firma ← funcion-de-programa
- Especificación por ejemplos · especificacion-por-ejemplos ← ejemplo, funcion-de-programa
- Precondición · precondicion ← firma
- Postcondición · postcondicion ← firma
- Caso de frontera · caso-de-frontera ← especificacion-por-ejemplos
- Caso de prueba · caso-de-prueba ← especificacion-por-ejemplos
- Oráculo de prueba · oraculo-de-prueba ← caso-de-prueba
- Descomposición funcional · descomposicion-funcional ← funcion-de-programa

### 1I · Internet para principiantes

Bases del módulo · 10  
Lectura central · network  
Bibliografía · network, csf, nw, http  
Evidencia · Explica en un dibujo dónde aparece el retraso de una página. Distingue ancho de banda y latencia.

- Cliente web · cliente-web ← —
- Servidor web · servidor-web ← —
- Recurso web · recurso-web ← servidor-web
- URL · url ← recurso-web
- Enlace de red · enlace-de-red ← —
- Latencia · latencia ← enlace-de-red
- Ancho de banda de red · ancho-de-banda-de-red ← enlace-de-red
- Resolución de nombres · resolucion-de-nombres ← url

### 1K · Comunicación, historia y atribución

Bases del módulo · 11  
Lectura central · lang  
Bibliografía · lang, hist, oss, ccby, eths  
Evidencia · Contrasta dos fuentes históricas y publica en tu borrador una explicación con bibliografía, licencia y un glosario inglés-español.

- Fuente primaria · fuente-primaria ← —
- Cita verificable · cita-verificable ← fuente-primaria
- Derecho de autor · derecho-de-autor ← —
- Licencia de contenido · licencia-de-contenido ← derecho-de-autor
- Licencia de software · licencia-de-software ← derecho-de-autor
- Plagio · plagio ← cita-verificable
- Historia de la computación · historia-de-la-computacion ← —
- Audiencia técnica · audiencia-tecnica ← —
- Lectura de documentación en inglés · lectura-de-documentacion-en-ingles ← audiencia-tecnica

### 12 · Números y álgebra

Bases del módulo · 1F  
Lectura central · arithes  
Bibliografía · arithes, arith, alges, bas, esc, maths  
Evidencia · Resuelve un problema de crecimiento compuesto y despeja el tiempo.

- ◆ Número natural · numero ← correspondencia-uno-a-uno
  - arithes · Los números naturales · Cuenta un conjunto vacío y declara si tu convención incluye el cero.
- Cero · cero ← numero
- Valor posicional · valor-posicional ← agrupacion-decimal, numero
- ◆ Suma · suma ← numero
  - arith · Cap. 1, números naturales · Suma 28 y 15 reagrupando unidades y explica el acarreo.
- Resta · resta ← suma
- ◆ Multiplicación · producto ← suma
  - arith · Cap. 1, números naturales · Representa 4 por 6 con un rectángulo y reordena los factores.
- ◆ División · division ← producto
  - arith · Cap. 1, números naturales · Reparte 23 objetos en cinco grupos y comprueba cociente y resto.
- Resto · resto ← division
- ◆ Número entero · entero ← resta
  - arithes · Los números enteros · Sitúa −3 y −5 en la recta y ordena ambos.
- Divisibilidad · divisibilidad ← resto
- Número primo · numero-primo ← divisibilidad
- ◆ Fracción · fraccion ← division
  - arith · Cap. 4, fracciones · Justifica 3/4 = 6/8 mediante un dibujo.
- Decimal · decimal ← fraccion, valor-posicional
- ◆ Proporciones · proporciones ← fraccion
  - arithes · Proporcionalidad · Distingue un coste proporcional de otro con cuota fija.
- Porcentaje · porcentaje ← proporciones
- ◆ Potencia · potencia ← producto
  - bas · Potencias y bases · Escribe 2⁵ como producto y contrástalo con 2 × 5.
- ◆ Raíz cuadrada · raiz ← potencia
  - bas · Raíces y cuadrados · Acota la raíz de 30 entre enteros y justifica ambos límites.
- ◆ Número real · real ← entero, fraccion, raiz
  - arith · Cap. 7, propiedades de los reales · Clasifica −2, 1/3 y √2 e indica cuáles son racionales.
- Valor absoluto · valor-absoluto ← real
- Variable · variable ← numero
- ◆ Ecuación · algebra ← variable, producto
  - alges · Ecuaciones · Resuelve 3x + 5 = 20 y verifica sustituyendo.
- Desigualdad · desigualdad ← variable
- Recta numérica · recta-numerica ← entero
- Coordenadas · coordenadas ← recta-numerica
- ◆ Función · funcion ← variable
  - esc · §1.1 · Dibuja una correspondencia que falle por tener dos salidas para una entrada.
- Dominio e imagen · dominio-e-imagen ← funcion
- Composición · composicion ← funcion
- Función inversa · funcion-inversa ← funcion
- Polinomio · polinomio ← potencia, variable
- Exponencial · exponencial ← potencia, funcion
- ◆ Logaritmo · logaritmo ← exponencial, funcion-inversa
  - maths · Potencia inversa · Resuelve log₂(32) y explica por qué la base no puede ser uno.
- Prioridad de operaciones · prioridad-de-operaciones ← producto
- Notación científica · notacion-cientifica ← decimal, potencia
- Factorización algebraica · factorizacion-algebraica ← polinomio
- Intervalo · intervalo ← real
- Sistema de ecuaciones · sistema-de-ecuaciones ← algebra

### 13 · Geometría y trigonometría

Bases del módulo · 12  
Lectura central · geo  
Bibliografía · geo, arithes, prealg, mathat, esc, laes  
Evidencia · Calcula la distancia entre dos puntos y proyecta un vector.

- Punto y recta · punto-y-recta ← —
- ◆ Ángulo · angulo ← punto-y-recta
  - geo · Ángulos · Dibuja un giro de 90° y otro de 270° con el mismo origen.
- Triángulo · triangulo ← punto-y-recta
- Semejanza · semejanza ← triangulo, angulo
- Teorema de Pitágoras · teorema-de-pitagoras ← triangulo, potencia
- ◆ Distancia · distancia ← teorema-de-pitagoras, coordenadas
  - geo · Pitágoras · Calcula la separación entre (−1,2) y (2,6) y comprueba simetría.
- Área · area ← producto
- Circunferencia · circunferencia ← punto-y-recta
- ◆ Pi · pi ← circunferencia, division
  - geo · Circunferencia y diámetro · Estima π midiendo tres círculos e indica una fuente de error.
- Radián · radian ← angulo, pi
- ◆ Seno · seno ← angulo, triangulo, fraccion
  - prealg · Razones trigonométricas · Calcula el seno de un ángulo agudo de un triángulo 3–4–5.
- Coseno · coseno ← angulo, triangulo, fraccion
- Tangente · tangente ← seno, coseno
- ◆ Vector · vector ← coordenadas
  - laes · Vectores, distancias y proyecciones · Describe un desplazamiento con dos componentes y calcula el opuesto.
- Producto escalar · producto-escalar ← vector, producto

### 1E · Cómo se hace una medición

Bases del módulo · 1F  
Lectura central · scient  
Bibliografía · scient, met2, mes, met, data  
Evidencia · Mide la misma distancia cinco veces. Declara unidad, resolución, dispersión y un posible sesgo.

- Pregunta científica · pregunta-cientifica ← —
- Magnitud · magnitud ← —
- Patrón de medida · patron-de-medida ← magnitud
- Dimensión física · dimension-fisica ← magnitud
- Unidad · unidad ← magnitud
- ◆ Medición · medida ← unidad
  - met2 · Magnitudes y unidades · Registra longitud como cantidad y unidad y conviértela a milímetros.
- Resolución instrumental · resolucion-instrumental ← medida
- Repetibilidad · repetibilidad ← magnitud
- Precisión y exactitud · precision-y-exactitud ← repetibilidad, patron-de-medida
- Error sistemático · error-sistematico ← patron-de-medida
- Conversión de unidades · conversion-de-unidades ← unidad, proporciones
- Registro de observaciones · registro-de-observaciones ← medida, lectura-de-tablas
- ◆ Incertidumbre de medida · incertidumbre ← resolucion-instrumental
  - met · Evaluating uncertainty components · Distingue la variación entre lecturas de la incertidumbre por resolución.

### 1G · Representación de la información

Bases del módulo · 1F  
Lectura central · su  
Bibliografía · su, cput, csf, uc  
Evidencia · Codifica números de 0 a 15 en tarjetas y compara bytes de tres textos Unicode. Recupera el original.

- Dos estados distinguibles · dos-estados-distinguibles ← —
- ◆ Bit · bit ← dos-estados-distinguibles
  - cput · Información y representación · Da dos interpretaciones diferentes del mismo bit.
- Sistema binario · sistema-binario ← bit, valor-posicional
- Conversión entre bases · conversion-entre-bases ← sistema-binario
- Codificación de texto · codificacion-de-texto ← bit
- Punto de código · punto-de-codigo ← codificacion-de-texto
- ◆ Byte · byte ← bit
  - cput · Bits y codificación · Enumera cuántos patrones tiene un octeto y distingue esa convención del byte de C.
- UTF-8 · utf-8 ← punto-de-codigo, byte
- Píxel · pixel ← representacion
- Resolución de imagen · resolucion-de-imagen ← pixel
- Muestreo de audio · muestreo-de-audio ← bit
- Compresión sin pérdidas · compresion-sin-perdidas ← bit
- ◆ Hexadecimal · hexadecimal ← conversion-entre-bases
  - csf · Data Representation · Convierte 1010 1111 a hexadecimal y recupera los bits.

### 14 · Matemáticas discretas

Bases del módulo · 11, 12  
Lectura central · mcs  
Bibliografía · mcs, dmread, proof  
Evidencia · Prueba por inducción cuántas aristas tiene un árbol finito.

- ◆ Conjunto · conjunto ← objeto
  - mcs · §4.1 Sets · Distingue ∅ de {∅} y da su cardinalidad.
- Operaciones de conjuntos · operaciones-de-conjuntos ← conjunto
- Producto cartesiano · producto-cartesiano ← conjunto
- ◆ Relación · relacion ← producto-cartesiano
  - mcs · §4.4 Binary Relations · Representa la relación menor que sobre tres elementos con pares ordenados.
- Relación de equivalencia · relacion-de-equivalencia ← relacion
- Orden parcial · orden-parcial ← relacion
- Inyección · inyeccion ← funcion, conjunto
- Sobreyectividad · sobreyectividad ← funcion, conjunto
- Biyectividad · biyectividad ← inyeccion, sobreyectividad
- ◆ Conteo · conteo ← conjunto, producto
  - dmread · Conteo · Resuelve un problema con alternativas y etapas. Justifica cuándo sumar y cuándo multiplicar.
- Permutación · permutacion ← conteo
- Combinación · combinacion ← conteo
- Principio del palomar · principio-del-palomar ← conteo
- ◆ Inducción matemática · induccion ← prueba, numero, cuantificador
  - mcs · §§5.1–5.2 · Demuestra una fórmula de suma finita separando base e hipótesis.
- Recurrencia · recurrencia ← funcion
- Aritmética modular · aritmetica-modular ← resto
- ◆ Grafo · grafo ← conjunto
  - dmread · Graph Theory · Modela tres cursos con sus requisitos y distingue flechas de nodos.
- Camino · camino ← grafo
- Ciclo · ciclo ← camino
- ◆ Árbol · arbol ← ciclo
  - dmread · Árboles en teoría de grafos · Muestra que al retirar una arista de un árbol se pierde conectividad.
- Cardinalidad · cardinalidad ← conjunto, numero
- Invariante inductivo · invariante-inductivo ← induccion
- Inducción fuerte · induccion-fuerte ← induccion
- Máquina de estados · maquina-de-estados ← relacion

### 16 · Probabilidad y datos

Bases del módulo · 14  
Lectura central · ss  
Bibliografía · ss, stat, prob, prob2  
Evidencia · Interpreta un positivo con una tabla de frecuencias y tasas base.

- Población · poblacion ← —
- ◆ Muestra estadística · datos ← poblacion
  - stat · Recolección de datos · Propón dos muestras con igual tamaño y diferente riesgo de sesgo.
- Sesgo de selección · sesgo-de-seleccion ← datos
- Media · media ← division
- Mediana · mediana ← comparacion-de-cantidades
- Espacio muestral · espacio-muestral ← conjunto
- Evento · evento ← espacio-muestral
- ◆ Probabilidad · prob ← evento, fraccion
  - ss · Cap. 1 · Enumera resultados equiprobables y calcula una probabilidad con dos dados.
- ◆ Probabilidad condicional · cond ← prob
  - ss · Cap. 2 · Calcula P(A dado B) y el sentido inverso con la misma tabla.
- Independencia · independencia ← prob
- Teorema de Bayes · teorema-de-bayes ← cond
- Variable aleatoria · variable-aleatoria ← espacio-muestral, funcion
- Distribución discreta · distribucion-discreta ← variable-aleatoria, prob
- Esperanza · esperanza ← distribucion-discreta
- ◆ Varianza · varianza ← esperanza, potencia
  - ss · Cap. 1 y distribuciones · Compara dos distribuciones de igual media y distinta dispersión.
- Desviación estándar · desviacion-estandar ← varianza, raiz
- Frecuencia relativa · frecuencia-relativa ← proporciones
- Muestreo aleatorio · muestreo-aleatorio ← datos, prob
- Mediana ponderada · mediana-ponderada ← mediana
- Bernoulli · bernoulli ← distribucion-discreta
- Binomial · binomial ← bernoulli, independencia
- Cuantil · cuantil ← mediana

### 18 · La máquina del bit a la CPU

Bases del módulo · 11, 1G  
Lectura central · nand  
Bibliografía · nand, cput, cl, sl, nd, sg, cmos, csf, mcs  
Evidencia · Construye una ALU en simulador y explica una traza de tres instrucciones.

- Complemento a dos · complemento-a-dos ← sistema-binario, entero
- ◆ Álgebra de Boole · algebra-de-boole ← negacion, conjuncion, disyuncion
  - mcs · §3.4 The Algebra of Propositions · Verifica una ley de De Morgan con las cuatro entradas posibles.
- Tabla de verdad · tabla-de-verdad ← logica
- ◆ Puerta lógica · puerta ← algebra-de-boole, bit
  - nand · Proyecto 1 · Describe una NAND por su tabla de verdad y construye una negación.
- Multiplexor · multiplexor ← puerta
- Acarreo · acarreo ← sistema-binario
- ◆ Sumador completo · sumador-completo ← puerta, acarreo
  - nd · Proyecto 2, FullAdder · Obtén suma y acarreo para las ocho ternas posibles.
- Unidad aritmético-lógica · unidad-aritmetico-logica ← sumador-completo, multiplexor
- Reloj digital · reloj-digital ← bit
- Biestable · biestable ← puerta
- ◆ Registro · registro ← biestable
  - nand · Proyecto 3 · Traza una carga y dos ciclos con escritura desactivada.
- ◆ Memoria · memoria ← registro
  - nand · Proyecto 3, RAM · Explica cómo leer la segunda palabra sin modificar las demás.
- Instrucción de máquina · instruccion-de-maquina ← bit
- ◆ Contador de programa · contador-de-programa ← registro, instruccion-de-maquina
  - sg · Proyecto 5 · Dibuja el valor siguiente tras una instrucción ordinaria y tras un salto tomado.
- ◆ Procesador · cpu ← unidad-aritmetico-logica, memoria, contador-de-programa
  - sg · Proyecto 5, CPU · Sigue lectura, cálculo y escritura de una instrucción con valores concretos.
- Desbordamiento entero · desbordamiento-entero ← complemento-a-dos
- Decodificador · decodificador ← puerta
- Memoria de solo lectura · memoria-de-solo-lectura ← decodificador
- Ciclo de instrucción · ciclo-de-instruccion ← cpu

### 1A · Programación en C

Bases del módulo · 18, 19  
Lectura central · c2  
Bibliografía · c2, bc, cs50, cref, link, tr, arch2  
Evidencia · Implementa un vector dinámico y prueba los límites y los fallos de reserva.

- ◆ C · c ← algoritmo
  - cs50 · Semana 1 · Escribe y ejecuta un programa mínimo indicando cuál es el punto de entrada.
- Código fuente · codigo-fuente ← c
- ◆ Compilador · compilador ← codigo-fuente
  - arch2 · Machine Programming · Compara fuente y ensamblador de una función de suma.
- ◆ Enlazador · enlazador ← compilador
  - link · Símbolos y bibliotecas · Explica un fallo de enlace con dos unidades de traducción y un símbolo ausente.
- Ámbito · ambito ← c
- ◆ Array · array ← c, tipo
  - c2 · Arrays · Traza tres posiciones contiguas e indica el último índice válido.
- ◆ Dirección de memoria · direccion ← memoria
  - bc · Dirección de un objeto · Distingue dirección de contenido en un dibujo de memoria.
- ◆ Puntero · puntero ← direccion, c, tipo
  - bc · Dereferencing · Explica por qué escribir a través de un puntero cambia la variable apuntada.
- Terminador nulo · terminador-nulo ← c
- ◆ Cadena de C · cadena-de-c ← array, terminador-nulo
  - c2 · Strings · Reserva espacio para tres letras ASCII y el terminador nulo.
- Estructura en C · estructura-en-c ← tipo, c
- Duración de almacenamiento · duracion-de-almacenamiento ← ambito
- Reserva dinámica · reserva-dinamica ← puntero
- Liberación de memoria · liberacion-de-memoria ← reserva-dinamica
- ◆ Comportamiento indefinido · comportamiento-indefinido ← c, tipo
  - cref · Comportamiento del programa · Explica por qué una lectura fuera del array no garantiza un resultado concreto.
- Entrada y salida · entrada-y-salida ← c
- Preprocesador · preprocesador ← codigo-fuente
- Cabecera de C · cabecera-de-c ← preprocesador
- Compilación separada · compilacion-separada ← cabecera-de-c, enlazador
- Aritmética de punteros · aritmetica-de-punteros ← puntero, array
- Puntero nulo · puntero-nulo ← puntero
- Fuga de memoria · fuga-de-memoria ← reserva-dinamica

### 1B · Algoritmos y estructuras de datos

Bases del módulo · 14, 19  
Lectura central · algon  
Bibliografía · algon, ds3, alg4, visu, jeff, bb  
Evidencia · Contrasta búsquedas por coste, orden previo y consumo de memoria.

- Invariante · invariante ← bucle, logica
- Coste temporal · coste-temporal ← algoritmo
- ◆ Complejidad asintótica · complejidad ← coste-temporal, funcion
  - algon · Introducción y análisis · Cuenta comparaciones en una búsqueda lineal y deriva el peor caso.
- Secuencia indexada · secuencia-indexada ← tipo
- Búsqueda lineal · busqueda-lineal ← secuencia-indexada, bucle
- ◆ Búsqueda binaria · busqueda-binaria ← secuencia-indexada, bucle
  - alg4 · indexOf y orden previo · Traza un intervalo que se reduce, incluidos el caso vacío y una clave ausente.
- ◆ Recursión · recursion ← funcion-de-programa, condicional
  - jeff · Recursion · Distingue caso base y medida que decrece y traza tres llamadas.
- Ordenación por inserción · ordenacion-por-insercion ← secuencia-indexada, bucle
- Ordenación por mezcla · ordenacion-por-mezcla ← recursion, secuencia-indexada
- ◆ Lista enlazada · lista-enlazada ← tipo
  - ds3 · Cap. 3, Linked Lists · Inserta al principio sin perder el resto de la secuencia.
- Pila · pila ← tipo
- Cola · cola ← tipo
- ◆ Tabla hash · tabla-hash ← funcion
  - ds3 · Cap. 5, Hash Tables · Propón dos claves que colisionen y explica cómo recuperar cada valor.
- Árbol binario de búsqueda · arbol-binario-de-busqueda ← arbol
- Montículo · monticulo ← arbol
- ◆ Árbol B · btree ← arbol
  - bb · §14.2 · Inserta claves hasta dividir un nodo y conserva la misma profundidad de las hojas.
- Recorrido en anchura · recorrido-en-anchura ← grafo, cola
- Recorrido en profundidad · recorrido-en-profundidad ← grafo, pila
- Terminación · terminacion ← algoritmo
- Coste espacial · coste-espacial ← algoritmo
- Notación O grande · notacion-o-grande ← complejidad
- Notación Theta · notacion-theta ← complejidad
- Colisión de hash · colision-de-hash ← tabla-hash
- Factor de carga · factor-de-carga ← tabla-hash
- Rotación AVL · rotacion-avl ← arbol-binario-de-busqueda

### 1C · Sistema operativo

Bases del módulo · 1A  
Lectura central · os  
Bibliografía · os, os2, h94, h91, h93  
Evidencia · Traza dos procesos conectados por una tubería y justifica cuándo llega el fin de archivo.

- ◆ Sistema operativo · so ← cpu
  - os · Introducción y virtualización · Nombra un recurso que comparte el sistema y la abstracción que recibe un programa.
- Modo privilegiado · modo-privilegiado ← so
- ◆ Llamada al sistema · sys ← so
  - h94 · intro(2) · Distingue una llamada a la biblioteca de una petición al núcleo.
- ◆ Proceso · proceso ← so
  - os · Processes · Explica por qué dos ejecuciones del mismo programa tienen estados distintos.
- ◆ fork · fork ← proceso, sys
  - h91 · Return value · Traza la bifurcación y distingue éxito en cada rama de un fallo.
- exec · exec ← proceso, sys
- ◆ Archivo · archivo ← so
  - os · Files and Directories · Distingue ruta, contenido y descriptor abierto en un ejemplo.
- Descriptor de archivo · descriptor-de-archivo ← archivo
- Tubería · tuberia ← descriptor-de-archivo, proceso
- ◆ Hilo · hilo ← proceso
  - h93 · Descripción de atributos · Separa dos recursos compartidos y dos privados de cada hilo.
- Planificación · planificacion ← proceso
- Espacio de direcciones · espacio-de-direcciones ← proceso, direccion
- ◆ Memoria virtual · virtual ← direccion, proceso
  - os · Address Spaces · Dibuja cómo dos procesos pueden usar la misma dirección virtual.
- ◆ Paginación · paginacion ← virtual
  - os · Paging · Divide una dirección de ejemplo en número de página y desplazamiento.
- Condición de carrera · condicion-de-carrera ← hilo
- Exclusión mutua · exclusion-mutua ← condicion-de-carrera
- Mutex · mutex ← exclusion-mutua
- Cambio de modo · cambio-de-modo ← modo-privilegiado
- Contexto de proceso · contexto-de-proceso ← proceso
- Copia en escritura · copia-en-escritura ← fork, paginacion
- Protección de memoria · proteccion-de-memoria ← virtual

### 1D · Redes y programación con sockets

Bases del módulo · 1C, 1I  
Lectura central · network  
Bibliografía · network, sock2, bs, netlab, nw, tcp, http, dns, rfc  
Evidencia · Construye un cliente y servidor locales y explica qué aporta cada capa.

- ◆ Red de computadores · red ← dato-e-informacion
  - network · Principios y servicios · Traza un mensaje entre dos nodos y explica qué hace el enlace.
- Paquete · paquete ← red
- Capa de enlace · capa-de-enlace ← red
- Dirección IP · direccion-ip ← red
- Enrutamiento · enrutamiento ← direccion-ip
- Puerto · puerto ← red
- Datagrama · datagrama ← paquete
- UDP · udp ← puerto, datagrama
- ◆ TCP · tcp ← paquete, puerto
  - tcp · §3, estados y secuencias · Distingue entrega de bytes ordenados de preservación de límites de mensajes.
- DNS · dns ← resolucion-de-nombres
- ◆ Socket · socket ← red, sys
  - bs · §5, llamadas del sistema · Traza connect y accept para un ejemplo local y señala el descriptor resultante.
- Modelo cliente-servidor · modelo-cliente-servidor ← red
- ◆ HTTP · http ← modelo-cliente-servidor
  - http · §§9 y 15 · Explica el método, recurso y estado de una petición, sin asumir que todo HTTP usa TCP.
- Subred · subred ← direccion-ip
- Trama · trama ← capa-de-enlace
- Retransmisión · retransmision ← paquete
- Control de congestión · control-de-congestion ← tcp
- Código de estado · codigo-de-estado ← http

### 15 · Cálculo diferencial e integral

Bases del módulo · 13  
Lectura central · calx  
Bibliografía · calx, cal3, cal4, cal5, calc, numer, esc  
Evidencia · Aproxima una derivada a varios pasos y explica el error observado.

- Sucesión · sucesion ← funcion
- ◆ Límite · limite ← funcion, real
  - cal3 · Límite de una función · Compara el valor en un punto con el límite de una función con un hueco.
- ◆ Continuidad · continuidad ← limite
  - cal3 · Continuidad · Construye un salto y comprueba ambos límites laterales.
- ◆ Derivada · derivada ← limite
  - cal4 · Definir la derivada · Calcula la derivada de x² desde el cociente incremental.
- Regla de la cadena · regla-de-la-cadena ← derivada, composicion
- Extremo local · extremo-local ← funcion
- ◆ Integral · integral ← limite
  - cal5 · Integral definida · Aproxima el área bajo y=x entre cero y uno con rectángulos.
- Teorema fundamental del cálculo · teorema-fundamental-del-calculo ← integral, derivada
- Serie · serie ← sucesion, suma
- Polinomio de Taylor · polinomio-de-taylor ← derivada
- ◆ Diferenciación numérica · diferenciacion-numerica ← derivada
  - numer · Convergence of finite differences · Tabula el error al reducir el paso y explica por qué deja de mejorar.
- Valor medio · valor-medio ← integral
- Suma de Riemann · suma-de-riemann ← funcion, suma
- Convergencia de series · convergencia-de-series ← serie, limite
- Error de truncamiento · error-de-truncamiento ← diferenciacion-numerica

### 17 · Física y electrónica

Bases del módulo · 13, 1E  
Lectura central · fq  
Bibliografía · fq, ph1, phys3, elect, met, spice, analog, met2, cmos  
Evidencia · Simula un divisor resistivo y compara cálculo y medición. Usa los textos universitarios para profundizar después de 15.

- ◆ Movimiento · movimiento ← medida
  - fq · Movimiento rectilíneo · Dibuja posición en el tiempo para un objeto que va y regresa.
- Velocidad · velocidad ← movimiento, division
- Aceleración · aceleracion ← velocidad
- Masa · masa ← medida
- Fuerza · fuerza ← masa, aceleracion
- Trabajo · trabajo ← fuerza, distancia
- ◆ Energía · energia ← trabajo
  - ph1 · Trabajo y energía · Compara lo que cambia al duplicar masa y al duplicar velocidad.
- ◆ Conservación de energía · conservacion-de-energia ← energia
  - ph1 · Energía potencial y conservación · Haz un balance de energía que incluya el rozamiento.
- ◆ Onda · onda ← movimiento
  - fq · Las ondas · Distingue el movimiento de una partícula y la propagación de la perturbación.
- Periodo · periodo ← movimiento
- Frecuencia · frecuencia ← periodo
- ◆ Carga eléctrica · carga ← medida
  - phys3 · Cargas y campos eléctricos · Calcula la carga neta de un conjunto con dos signos.
- Campo eléctrico · campo-electrico ← fuerza, carga
- Voltaje · voltaje ← energia, carga
- Corriente · corriente ← carga
- Resistencia · resistencia ← corriente, voltaje
- ◆ Circuito eléctrico · circuito ← corriente, voltaje
  - elect · Circuitos y magnitudes básicas · Explica qué cambia al abrir un interruptor en un circuito de pila y resistencia.
- ◆ Ley de Ohm · ley-de-ohm ← circuito, resistencia
  - elect · Ohm’s Law · Calcula la corriente para 5 V y 1 kΩ. Declara el supuesto óhmico.
- Potencia eléctrica · potencia-electrica ← corriente, voltaje
- Leyes de Kirchhoff · leyes-de-kirchhoff ← circuito
- Capacitor · capacitor ← voltaje
- Semiconductor · semiconductor ← carga
- ◆ Transistor · transistor ← semiconductor, circuito
  - cmos · §6, red de transistores · Explica en qué condiciones conduce el transistor de un inversor digital idealizado.
- Diagrama de cuerpo libre · diagrama-de-cuerpo-libre ← fuerza
- Energía potencial · energia-potencial ← energia
- Energía cinética · energia-cinetica ← energia
- Referencia de tensión · referencia-de-tension ← voltaje
- Conexión en serie · conexion-en-serie ← circuito
- Conexión en paralelo · conexion-en-paralelo ← circuito
- Diodo · diodo ← semiconductor

## Nivel 2 · Pregrado

### 21 · Álgebra lineal y cálculo multivariable

Bases del módulo · 15  
Lectura central · laes  
Bibliografía · laes, vla, lin, multi, opt2  
Evidencia · Comprime una imagen por rango y grafica error frente a tamaño.

- Matriz · matriz ← vector, producto
- Sistema lineal · sistema-lineal ← sistema-de-ecuaciones
- Eliminación gaussiana · eliminacion-gaussiana ← sistema-lineal, matriz
- Espacio vectorial · espacio-vectorial ← vector
- Base y dimensión · base-y-dimension ← espacio-vectorial
- Rango · rango ← eliminacion-gaussiana
- Transformación lineal · transformacion-lineal ← espacio-vectorial, funcion
- Ortogonalidad · ortogonalidad ← producto-escalar
- Proyección ortogonal · proyeccion-ortogonal ← ortogonalidad
- Mínimos cuadrados · minimos-cuadrados ← proyeccion-ortogonal, sistema-lineal
- Autovalor · autovalor ← transformacion-lineal, matriz
- Descomposición en valores singulares · descomposicion-en-valores-singulares ← autovalor, ortogonalidad
- Derivada parcial · derivada-parcial ← derivada, coordenadas
- Gradiente · gradiente ← derivada-parcial, vector
- Jacobiano · jacobiano ← derivada-parcial, matriz
- Hessiano · hessiano ← gradiente, jacobiano
- Integral múltiple · integral-multiple ← integral, coordenadas
- Determinante · determinante ← matriz
- Matriz inversa · matriz-inversa ← eliminacion-gaussiana, determinante
- Cambio de base · cambio-de-base ← base-y-dimension, matriz
- Diagonalización · diagonalizacion ← autovalor, cambio-de-base
- Curva de nivel · curva-de-nivel ← coordenadas, funcion
- Derivada direccional · derivada-direccional ← gradiente, producto-escalar
- Optimización con restricciones · optimizacion-con-restricciones ← gradiente, extremo-local

### 22 · Estadística inferencial

Bases del módulo · 15, 16  
Lectura central · stat  
Bibliografía · stat, prob2, ss, exp  
Evidencia · Estima por simulación la cobertura de un intervalo.

- Densidad · densidad ← integral, variable-aleatoria
- Distribución normal · distribucion-normal ← densidad, desviacion-estandar
- Distribución conjunta · distribucion-conjunta ← distribucion-discreta
- Covarianza · covarianza ← distribucion-conjunta, esperanza
- Ley de grandes números · ley-de-grandes-numeros ← esperanza, independencia, limite
- Teorema central del límite · teorema-central-del-limite ← ley-de-grandes-numeros, distribucion-normal
- Estimador · estimador ← datos, variable-aleatoria
- Error estándar · error-estandar ← estimador, desviacion-estandar
- Intervalo de confianza · intervalo-de-confianza ← error-estandar
- Contraste de hipótesis · contraste-de-hipotesis ← estimador, prob
- Error tipo I y II · error-tipo-i-y-ii ← contraste-de-hipotesis
- Potencia estadística · potencia-estadistica ← error-tipo-i-y-ii
- Regresión lineal · regresion-lineal ← covarianza, media
- Remuestreo · remuestreo ← datos
- Verosimilitud · verosimilitud ← cond, datos
- Sesgo de un estimador · sesgo-de-un-estimador ← estimador, esperanza
- Valor p · valor-p ← contraste-de-hipotesis
- Comparaciones múltiples · comparaciones-multiples ← error-tipo-i-y-ii
- Bootstrap · bootstrap ← remuestreo, estimador

### 23 · Computación científica

Bases del módulo · 21, 19  
Lectura central · num  
Bibliografía · num, numer, scip, p21  
Evidencia · Compara precisión y convergencia de dos métodos de raíces.

- Punto flotante · punto-flotante ← notacion-cientifica
- Redondeo · redondeo ← decimal
- Cancelación · cancelacion ← punto-flotante, redondeo
- Error relativo · error-relativo ← valor-absoluto
- Condicionamiento · condicionamiento ← error-relativo, funcion
- Estabilidad · estabilidad ← condicionamiento, redondeo
- Criterio de parada · criterio-de-parada ← desigualdad
- Bisección · biseccion ← continuidad, criterio-de-parada
- Método de Newton · metodo-de-newton ← derivada, criterio-de-parada
- Factorización LU · factorizacion-lu ← eliminacion-gaussiana
- Interpolación · interpolacion ← funcion, coordenadas
- Cuadratura · cuadratura ← integral, interpolacion
- Ecuación diferencial ordinaria · ecuacion-diferencial-ordinaria ← derivada, algebra
- Método de Euler · metodo-de-euler ← interpolacion, ecuacion-diferencial-ordinaria
- Norma matricial · norma-matricial ← matriz, valor-absoluto
- Método de Runge-Kutta · metodo-de-runge-kutta ← metodo-de-euler
- Matriz dispersa · matriz-dispersa ← matriz

### 24 · Diseño de algoritmos

Bases del módulo · 1B, 16  
Lectura central · alg2n  
Bibliografía · alg2n, jeff, algon, an  
Evidencia · Justifica Dijkstra y muestra qué falla con pesos negativos.

- Análisis amortizado · analisis-amortizado ← complejidad, secuencia-indexada
- Divide y vencerás · divide-y-venceras ← recursion, recurrencia
- Algoritmo voraz · algoritmo-voraz ← algoritmo, comparacion-de-cantidades
- Principio de optimalidad · principio-de-optimalidad ← funcion, algoritmo
- Programación dinámica · programacion-dinamica ← principio-de-optimalidad, recurrencia
- Orden topológico · orden-topologico ← ciclo
- Caminos mínimos · caminos-minimos ← camino, comparacion-de-cantidades
- Árbol de expansión mínima · arbol-de-expansion-minima ← arbol, algoritmo-voraz
- Flujo máximo · flujo-maximo ← grafo, suma
- Algoritmo aleatorizado · algoritmo-aleatorizado ← algoritmo, prob
- Argumento de intercambio · argumento-de-intercambio ← prueba, algoritmo-voraz
- Algoritmo de Dijkstra · algoritmo-de-dijkstra ← algoritmo-voraz, caminos-minimos
- Bellman-Ford · bellman-ford ← caminos-minimos, programacion-dinamica
- Corte mínimo · corte-minimo ← flujo-maximo
- Envolvente convexa · envolvente-convexa ← punto-y-recta, conjunto

### 25 · Teoría de la computación

Bases del módulo · 1B  
Lectura central · theoryn  
Bibliografía · theoryn, complex, mcs  
Evidencia · Construye un autómata y demuestra por inducción el lenguaje que reconoce.

- Alfabeto formal · alfabeto-formal ← conjunto
- Cadena formal · cadena-formal ← alfabeto-formal
- Lenguaje formal · lenguaje-formal ← cadena-formal
- Autómata finito · automata-finito ← lenguaje-formal, maquina-de-estados
- Expresión regular · expresion-regular ← lenguaje-formal
- Gramática libre de contexto · gramatica-libre-de-contexto ← lenguaje-formal
- Autómata de pila · automata-de-pila ← automata-finito, pila
- Máquina de Turing · maquina-de-turing ← lenguaje-formal, maquina-de-estados
- Decidibilidad · decidibilidad ← maquina-de-turing
- Problema de la parada · problema-de-la-parada ← decidibilidad, terminacion
- Reducción · reduccion ← decidibilidad, imp
- Clases P y NP · clases-p-y-np ← decidibilidad, complejidad
- Reducción polinómica · reduccion-polinomica ← reduccion, complejidad
- NP-completitud · np-completitud ← clases-p-y-np, reduccion-polinomica
- Autómata no determinista · automata-no-determinista ← automata-finito
- Lema de bombeo · lema-de-bombeo ← automata-finito, prueba
- Lenguaje reconocible · lenguaje-reconocible ← maquina-de-turing

### 26 · Arquitectura de computadores

Bases del módulo · 1A  
Lectura central · rv3  
Bibliografía · rv3, arch2, nand, spe  
Evidencia · Traza una llamada y mide el efecto del orden de acceso en una matriz.

- Conjunto de instrucciones · conjunto-de-instrucciones ← cpu
- Ensamblador RISC-V · ensamblador-risc-v ← conjunto-de-instrucciones
- Convención de llamada · convencion-de-llamada ← ensamblador-risc-v, funcion-de-programa
- Banco de registros · banco-de-registros ← registro
- Ruta de datos · ruta-de-datos ← unidad-aritmetico-logica, banco-de-registros
- Unidad de control · unidad-de-control ← ruta-de-datos, instruccion-de-maquina
- Segmentación · segmentacion ← unidad-de-control
- Riesgo de datos · riesgo-de-datos ← segmentacion
- Localidad · localidad ← direccion, bucle
- Memoria principal · memoria-principal ← memoria
- Caché · cache ← localidad, memoria-principal
- Interrupción · interrupcion ← cpu
- Entrada y salida mapeada · entrada-y-salida-mapeada ← direccion, entrada-y-salida
- Contador de ciclos · contador-de-ciclos ← reloj-digital
- Predicción de saltos · prediccion-de-saltos ← segmentacion, contador-de-programa
- DMA · dma ← entrada-y-salida-mapeada, memoria-principal
- Latencia de caché · latencia-de-cache ← cache, contador-de-ciclos
- Energía por operación · energia-por-operacion ← energia, contador-de-ciclos

### 27 · Sistemas y concurrencia

Bases del módulo · 26, 1C, 1B  
Lectura central · xv6  
Bibliografía · xv6, os, os2, conc, h93, kern, kern2  
Evidencia · Implementa una cola acotada concurrente y justifica sus invariantes.

- Cambio de contexto · cambio-de-contexto ← contexto-de-proceso, planificacion
- TLB · tlb ← paginacion, cache
- Fallo de página · fallo-de-pagina ← paginacion
- Reemplazo de páginas · reemplazo-de-paginas ← fallo-de-pagina
- Semáforo · semaforo ← exclusion-mutua
- Variable de condición · variable-de-condicion ← mutex
- Espera circular · espera-circular ← exclusion-mutua
- Interbloqueo · interbloqueo ← espera-circular
- Sistema de archivos · sistema-de-archivos ← archivo
- Registro de cambios en disco · registro-de-cambios-en-disco ← sistema-de-archivos
- Recuperación tras fallo · recuperacion-tras-fallo ← registro-de-cambios-en-disco
- Monitor de sincronización · monitor-de-sincronizacion ← variable-de-condicion
- Controlador de dispositivo · controlador-de-dispositivo ← interrupcion, sys
- Máquina virtual · maquina-virtual ← so, conjunto-de-instrucciones
- Hipervisor · hipervisor ← maquina-virtual
- Tolerancia a fallos · tolerancia-a-fallos ← recuperacion-tras-fallo

### 2G · Paradigmas de programación

Bases del módulo · 1J, 14  
Lectura central · fp  
Bibliografía · fp, sicp, plp, prolog, cst, rust  
Evidencia · Resuelve el mismo problema de árboles con dos paradigmas y explica cómo cambia el estado y la facilidad de prueba.

- Encapsulación · encapsulacion ← tipo, funcion-de-programa
- Clase · clase ← tipo
- Polimorfismo · polimorfismo ← clase, funcion-con-parametros
- Composición de objetos · composicion-de-objetos ← clase
- Función pura · funcion-pura ← valor-de-retorno
- Inmutabilidad · inmutabilidad ← asignacion
- Función de orden superior · funcion-de-orden-superior ← funcion-con-parametros, valor-de-retorno
- Tipo algebraico · tipo-algebraico ← tipo, disyuncion
- Unificación lógica · unificacion-logica ← predicado, variable
- Consulta declarativa · consulta-declarativa ← predicado
- Propiedad de recursos · propiedad-de-recursos ← tipo, asignacion

### 28 · Lenguajes y compiladores

Bases del módulo · 25, 1A, 2G  
Lectura central · interp  
Bibliografía · interp, pl, comp, llvm, flow  
Evidencia · Entrega un intérprete con cierres y pruebas de alcance léxico.

- Paradigma funcional · paradigma-funcional ← funcion-pura
- Objeto de programación · objeto-de-programacion ← clase
- Cierre léxico · cierre-lexico ← ambito, funcion-de-programa
- Análisis léxico · analisis-lexico ← cadena-formal
- Gramática de expresiones · gramatica-de-expresiones ← gramatica-libre-de-contexto
- Análisis sintáctico · analisis-sintactico ← analisis-lexico, gramatica-de-expresiones
- Árbol de sintaxis abstracta · arbol-de-sintaxis-abstracta ← analisis-sintactico
- Semántica operacional · semantica-operacional ← arbol-de-sintaxis-abstracta, maquina-de-estados
- Sistema de tipos · sistema-de-tipos ← tipo, arbol-de-sintaxis-abstracta
- Enlace de nombres · enlace-de-nombres ← arbol-de-sintaxis-abstracta, ambito
- Entorno de evaluación · entorno-de-evaluacion ← enlace-de-nombres
- Intérprete · interprete ← entorno-de-evaluacion, semantica-operacional
- Código intermedio · codigo-intermedio ← arbol-de-sintaxis-abstracta
- Recolección de basura · recoleccion-de-basura ← entorno-de-evaluacion, reserva-dinamica
- Precedencia · precedencia ← gramatica-de-expresiones
- Máquina de pila · maquina-de-pila ← pila, instruccion-de-maquina
- Bytecode · bytecode ← codigo-intermedio, maquina-de-pila
- Análisis de flujo de datos · analisis-de-flujo-de-datos ← codigo-intermedio, grafo

### 29 · Bases de datos

Bases del módulo · 1B  
Lectura central · h96  
Bibliografía · h96, pp, db1, sql2, dbc, tok, tg  
Evidencia · Normaliza una biblioteca y compara planes con y sin índice.

- Entidad · entidad ← propiedad
- Modelo relacional · modelo-relacional ← relacion, entidad
- Clave primaria · clave-primaria ← modelo-relacional
- Clave foránea · clave-foranea ← clave-primaria
- Álgebra relacional · algebra-relacional ← modelo-relacional, operaciones-de-conjuntos
- SQL · sql ← modelo-relacional
- Combinación de tablas · combinacion-de-tablas ← sql, clave-foranea
- Dependencia funcional · dependencia-funcional ← modelo-relacional
- Normalización · normalizacion ← dependencia-funcional
- Índice · indice ← modelo-relacional, arbol
- Plan de consulta · plan-de-consulta ← indice, sql
- Transacción · transaccion ← sql
- Aislamiento · aislamiento ← transaccion
- Durabilidad · durabilidad ← transaccion
- Cardinalidad de relación · cardinalidad-de-relacion ← entidad, cardinalidad
- NULL en SQL · null-en-sql ← sql
- Agrupación SQL · agrupacion-sql ← sql
- Unión relacional · union-relacional ← algebra-relacional
- Vista · vista ← sql
- Forma normal de Boyce-Codd · forma-normal-de-boyce-codd ← normalizacion

### 2A · Ingeniería de software

Bases del módulo · 1J, 1B  
Lectura central · soft  
Bibliografía · soft, soft2, test, test2, g, ci, git  
Evidencia · Entrega una biblioteca versionada con contrato, pruebas y revisión.

- Requisito · requisito ← ejemplo
- Especificación · especificacion ← requisito
- Contrato · contrato ← especificacion, precondicion, postcondicion
- Abstracción de datos · abstraccion-de-datos ← abstraccion, tipo
- Modularidad · modularidad ← descomposicion-funcional
- Patrón de diseño · patron-de-diseno ← modularidad
- Prueba de integración · prueba-de-integracion ← modularidad, caso-de-prueba
- Práctica de revisión entre pares · practica-de-revision-entre-pares ← evidencia
- Revisión de código · revision-de-codigo ← practica-de-revision-entre-pares, git
- Integración continua · integracion-continua ← revision-de-codigo, prueba-de-integracion
- Prueba de regresión · prueba-de-regresion ← caso-de-prueba
- Refactorización · refactorizacion ← prueba-de-regresion
- Mantenimiento · mantenimiento ← requisito
- Cohesión · cohesion ← modularidad
- Acoplamiento · acoplamiento ← modularidad
- Propiedad verificable · propiedad-verificable ← especificacion, logica
- Entrega continua · entrega-continua ← integracion-continua
- Deuda técnica · deuda-tecnica ← mantenimiento, refactorizacion

### 2B · Web e interacción persona-computador

Bases del módulo · 19, 1I  
Lectura central · web  
Bibliografía · web, w, ax, ux, ux3, wcag  
Evidencia · Construye un explorador de prerrequisitos navegable con teclado y documenta una prueba de uso.

- Investigación con usuarios · investigacion-con-usuarios ← prediccion
- Mapa de tareas · mapa-de-tareas ← investigacion-con-usuarios
- Prototipo · prototipo ← mapa-de-tareas
- HTML semántico · html-semantico ← texto-plano, cliente-web
- CSS · css ← html-semantico
- JavaScript · javascript ← expresion, cliente-web
- DOM · dom ← html-semantico
- Evento del navegador · evento-del-navegador ← dom, javascript
- API web · api-web ← cliente-web, servidor-web
- Accesibilidad · accesibilidad ← investigacion-con-usuarios
- Sesión de prueba con usuario · sesion-de-prueba-con-usuario ← prototipo
- Evaluación de usabilidad · evaluacion-de-usabilidad ← sesion-de-prueba-con-usuario
- Diseño adaptable · diseno-adaptable ← css
- Foco del teclado · foco-del-teclado ← accesibilidad, html-semantico
- Nombre accesible · nombre-accesible ← accesibilidad, html-semantico
- Hallazgo de usabilidad · hallazgo-de-usabilidad ← evaluacion-de-usabilidad

### 2J · Sociedad, ética, derecho y economía

Bases del módulo · 1K, 1E  
Lectura central · nspe  
Bibliografía · nspe, eths, eth2, priv2, w, econom  
Evidencia · Evalúa un recomendador educativo desde la posición de estudiante, docente y administrador. Documenta un desacuerdo y qué dato faltaría para resolverlo.

- Dilema profesional · dilema-profesional ← audiencia-tecnica
- Conflicto de interés · conflicto-de-interes ← dilema-profesional
- Sesgo de automatización · sesgo-de-automatizacion ← evidencia, dato-e-informacion
- Privacidad por defecto · privacidad-por-defecto ← derecho-de-autor, dato-e-informacion
- Accesibilidad social · accesibilidad-social ← audiencia-tecnica
- Coste de oportunidad · coste-de-oportunidad ← comparacion-de-cantidades
- Externalidad · externalidad ← coste-de-oportunidad
- Brecha digital · brecha-digital ← accesibilidad-social
- Marco jurídico local · marco-juridico-local ← fuente-primaria

### 2C · Seguridad, privacidad y profesión

Bases del módulo · 1D, 2A, 2J  
Lectura central · threat  
Bibliografía · threat, sec, ssdf, safe, priv2, tls, priv, tls2, dmz  
Evidencia · Documenta permisos, retención y pruebas de acceso de tu plataforma.

- Activo · activo ← dato-e-informacion
- Límite de confianza · limite-de-confianza ← activo, red
- Modelado de amenazas · modelado-de-amenazas ← limite-de-confianza
- Autenticación · autenticacion ← activo
- Autorización · autorizacion ← autenticacion
- Mínimo privilegio · minimo-privilegio ← autorizacion
- Gestión de secretos · gestion-de-secretos ← activo
- Minimización de datos · minimizacion-de-datos ← privacidad-por-defecto
- Consentimiento · consentimiento ← privacidad-por-defecto
- Impacto social · impacto-social ← brecha-digital
- Responsabilidad profesional · responsabilidad-profesional ← dilema-profesional
- Defensa en profundidad · defensa-en-profundidad ← modelado-de-amenazas
- Validación de entradas · validacion-de-entradas ← contrato, entrada-de-usuario
- Certificado de servidor · certificado-de-servidor ← autenticacion, modelo-cliente-servidor
- Contexto TLS · contexto-tls ← certificado-de-servidor, tcp
- Rol y permiso · rol-y-permiso ← autorizacion
- Registro de auditoría · registro-de-auditoria ← activo, registro-de-observaciones
- Política de actualización · politica-de-actualizacion ← mantenimiento, modelado-de-amenazas

### 2D · Inteligencia artificial y aprendizaje

Bases del módulo · 21, 22, 24  
Lectura central · ia  
Bibliografía · ia, aimab, ml, ss, ml3, stats5  
Evidencia · Compara un clasificador con una referencia simple sin contaminar el conjunto de prueba.

- Espacio de estados · espacio-de-estados ← grafo
- Heurística · heuristica ← algoritmo, espacio-de-estados
- A estrella · a-estrella ← heuristica, algoritmo-de-dijkstra
- Satisfacción de restricciones · satisfaccion-de-restricciones ← relacion
- Proceso de decisión de Markov · proceso-de-decision-de-markov ← espacio-de-estados, cond
- Aprendizaje supervisado · aprendizaje-supervisado ← datos, funcion
- Clasificación · clasificacion ← aprendizaje-supervisado
- Partición de datos · particion-de-datos ← aprendizaje-supervisado
- Sobreajuste · sobreajuste ← particion-de-datos
- Validación cruzada · validacion-cruzada ← sobreajuste
- Regularización · regularizacion ← sobreajuste
- Agrupamiento · agrupamiento ← distancia, datos
- Agente racional · agente-racional ← estado, algoritmo
- Minimax · minimax ← arbol, agente-racional
- Representación del conocimiento · representacion-del-conocimiento ← predicado, relacion
- Red bayesiana · red-bayesiana ← teorema-de-bayes, grafo
- Árbol de decisión · arbol-de-decision ← clasificacion, arbol
- Regresión logística · regresion-logistica ← clasificacion, exponencial
- Matriz de confusión · matriz-de-confusion ← clasificacion, matriz
- Calibración · calibracion ← matriz-de-confusion, prob
- Fuga de datos · fuga-de-datos ← particion-de-datos

### 2E · Gráficos por computador

Bases del módulo · 21, 19  
Lectura central · gfx  
Bibliografía · gfx, render, img, vision  
Evidencia · Renderiza una escena y explica un artefacto de muestreo.

- Transformación afín · transformacion-afin ← transformacion-lineal
- Proyección · proyeccion ← transformacion-afin
- Cámara · camara ← proyeccion
- Rayo · rayo ← vector, punto-y-recta
- Intersección · interseccion ← rayo, algebra
- Normal de superficie · normal-de-superficie ← ortogonalidad
- Espacio de color · espacio-de-color ← pixel
- Material · material ← espacio-de-color
- Iluminación · iluminacion ← material, normal-de-superficie
- Malla geométrica · malla-geometrica ← triangulo, coordenadas
- Rasterización · rasterizacion ← proyeccion, malla-geometrica, pixel
- Antialiasing · antialiasing ← rasterizacion
- Coordenadas homogéneas · coordenadas-homogeneas ← matriz
- Interpolación baricéntrica · interpolacion-baricentrica ← triangulo, proporciones
- Textura · textura ← espacio-de-color, malla-geometrica

### 2H · Diseño de sistemas e ingeniería de requisitos

Bases del módulo · 1J, 1E, 1K  
Lectura central · ns4  
Bibliografía · ns4, ns5, ns6, see, ie  
Evidencia · Compara dos diseños por precisión, coste y mantenibilidad. Vincula tres necesidades con pruebas y valida una con un usuario.

- Parte interesada · parte-interesada ← audiencia-tecnica
- Necesidad · necesidad ← parte-interesada
- Requisito funcional · requisito-funcional ← necesidad
- Atributo de calidad · atributo-de-calidad ← necesidad, medida
- Restricción de diseño · restriccion-de-diseno ← necesidad
- Descomposición lógica · descomposicion-logica ← necesidad, descomposicion
- Interfaz de sistema · interfaz-de-sistema ← descomposicion-logica
- Decisión multicriterio · decision-multicriterio ← atributo-de-calidad, restriccion-de-diseno
- Verificación · verificacion ← requisito-funcional, caso-de-prueba
- Validación · validacion ← necesidad, evidencia
- Gestión de configuración · gestion-de-configuracion ← historial-de-cambios
- Riesgo técnico · riesgo-tecnico ← restriccion-de-diseno, prediccion

### 2I · Ciencia de datos reproducible

Bases del módulo · 19, 16  
Lectura central · data  
Bibliografía · data, stats4, viz, j, science  
Evidencia · Guarda en tu carpeta un cuaderno que parta de un CSV sin modificar y rehaga una gráfica tras reiniciar el núcleo.

- Diccionario de datos · diccionario-de-datos ← lectura-de-tablas, dato-e-informacion
- Dato ausente · dato-ausente ← diccionario-de-datos
- Dato atípico · dato-atipico ← datos, mediana
- Unión de conjuntos de datos · union-de-conjuntos-de-datos ← diccionario-de-datos, conjunto
- Limpieza de datos · limpieza-de-datos ← dato-ausente, dato-atipico
- Procedencia · procedencia ← diccionario-de-datos
- Exploración de datos · exploracion-de-datos ← limpieza-de-datos
- Escala visual · escala-visual ← exploracion-de-datos
- Incertidumbre gráfica · incertidumbre-grafica ← escala-visual, varianza
- Cuaderno reproducible · cuaderno-reproducible ← procedencia, python

### 2K · Programación paralela y distribuida inicial

Bases del módulo · 27, 1D  
Lectura central · hpc  
Bibliografía · hpc, openmp, dist2, conc  
Evidencia · Compara una suma serial y una paralela y explica por qué los decimales y el orden de reducción pueden cambiar el resultado.

- Paralelismo de datos · paralelismo-de-datos ← hilo, secuencia-indexada
- Paralelismo de tareas · paralelismo-de-tareas ← hilo
- Paso de mensajes · paso-de-mensajes ← proceso, red
- Sección crítica · seccion-critica ← exclusion-mutua
- Barrera · barrera ← hilo
- Reducción asociativa · reduccion-asociativa ← paralelismo-de-datos, suma
- Orden parcial de eventos · orden-parcial-de-eventos ← orden-parcial, paso-de-mensajes
- Fallo parcial · fallo-parcial ← paso-de-mensajes
- Aceleración paralela · aceleracion-paralela ← paralelismo-de-tareas, division

### 2L · Construcción de aplicaciones completas

Bases del módulo · 2B, 29, 2A, 1D  
Lectura central · css  
Bibliografía · css, h96, http, ci, ax  
Evidencia · Implementa dos operaciones con persistencia y prueba un fallo de validación, una navegación por teclado y una migración reversible.

- Estado de interfaz · estado-de-interfaz ← evento-del-navegador
- Componentes de interfaz · componentes-de-interfaz ← estado-de-interfaz, modularidad
- API REST · api-rest ← http, api-web
- Validación de formulario · validacion-de-formulario ← html-semantico, contrato
- Esquema de respuesta · esquema-de-respuesta ← api-rest
- Paginación de resultados · paginacion-de-resultados ← esquema-de-respuesta, sql
- Migración de esquema · migracion-de-esquema ← modelo-relacional, prueba-de-regresion
- Prueba de extremo a extremo · prueba-de-extremo-a-extremo ← prueba-de-integracion, estado-de-interfaz, api-rest

### 2M · Plataformas móviles e interactivas

Bases del módulo · 2B, 2G  
Lectura central · ar  
Bibliografía · ar, webg, webxr, wcag, mr  
Evidencia · Entrega una interfaz que preserve estado al rotar y un prototipo interactivo con alternativa a gestos o visor.

- Ciclo de vida móvil · ciclo-de-vida-movil ← evento-del-navegador
- Estado restaurable · estado-restaurable ← ciclo-de-vida-movil, estado
- Permiso del dispositivo · permiso-del-dispositivo ← ciclo-de-vida-movil
- Sensor de orientación · sensor-de-orientacion ← permiso-del-dispositivo
- Bucle de juego · bucle-de-juego ← evento-del-navegador, bucle
- Escena interactiva · escena-interactiva ← bucle-de-juego
- Detección de colisión · deteccion-de-colision ← escena-interactiva
- Realidad extendida · realidad-extendida ← escena-interactiva
- Accesibilidad multimodal · accesibilidad-multimodal ← accesibilidad

### 2N · Arquitectura de software, equipo y sostenibilidad

Bases del módulo · 2H, 2A  
Lectura central · soft2  
Bibliografía · soft2, ns6, arch, arc2, cost, earth, ea1, lca  
Evidencia · Revisa en pareja dos arquitecturas. Entrega acta, presupuesto, unidad funcional y el requisito que haría cambiar la decisión. Si trabajas solo marca la evaluación de equipo pendiente.

- Registro de decisión · registro-de-decision ← decision-multicriterio
- Arquitectura por capas · arquitectura-por-capas ← modularidad, interfaz-de-sistema
- Arquitectura orientada a eventos · arquitectura-orientada-a-eventos ← interfaz-de-sistema, estado
- Servicio independiente · servicio-independiente ← interfaz-de-sistema, modularidad
- Dependencia de terceros · dependencia-de-terceros ← acoplamiento
- Estimación de esfuerzo · estimacion-de-esfuerzo ← requisito-funcional, estimacion-mental
- Asignación de responsabilidades · asignacion-de-responsabilidades ← parte-interesada
- Presupuesto energético · presupuesto-energetico ← restriccion-de-diseno, medida
- Emisiones por unidad funcional · emisiones-por-unidad-funcional ← presupuesto-energetico

### 2O · Operación, nube y fiabilidad

Bases del módulo · 2C, 2L  
Lectura central · sre2  
Bibliografía · sre2, sre3, cloud, ci, cost  
Evidencia · Despliega en local o simula con trazas. Define un SLO, estima el presupuesto, prueba la restauración y escribe el informe.

- Contenedor · contenedor ← proceso
- Imagen de contenedor · imagen-de-contenedor ← contenedor
- Orquestador · orquestador ← imagen-de-contenedor
- Servicio de red · servicio-de-red ← contenedor, puerto
- Observabilidad · observabilidad ← servicio-de-red, registro-de-auditoria
- Indicador de servicio · indicador-de-servicio ← observabilidad
- Presupuesto de error · presupuesto-de-error ← indicador-de-servicio, porcentaje
- Alerta · alerta ← indicador-de-servicio
- Análisis posterior a incidente · analisis-posterior-a-incidente ← alerta, evidencia
- Restauración de respaldo · restauracion-de-respaldo ← respaldo, migracion-de-esquema

### 2P · Gobierno, resiliencia y evidencia digital

Bases del módulo · 2C  
Lectura central · dmz  
Bibliografía · dmz, ssdf, evd, priv2, safe  
Evidencia · Analiza un incidente ficticio con registros sintéticos. Justifica la conservación y eliminación de datos, responsables y plazos de recuperación.

- Inventario de activos · inventario-de-activos ← activo
- Política de acceso · politica-de-acceso ← autorizacion
- Retención de registros · retencion-de-registros ← registro-de-auditoria, minimizacion-de-datos
- Cadena de custodia · cadena-de-custodia ← retencion-de-registros
- Integridad de registros · integridad-de-registros ← registro-de-auditoria
- Plan de respuesta · plan-de-respuesta ← inventario-de-activos, modelado-de-amenazas
- Continuidad del servicio · continuidad-del-servicio ← plan-de-respuesta
- Evaluación de proveedores · evaluacion-de-proveedores ← inventario-de-activos, responsabilidad-profesional

### 2Q · Ingeniería de datos

Bases del módulo · 29, 2I  
Lectura central · dwh  
Bibliografía · dwh, nosql, beam, bdat, db1  
Evidencia · Procesa eventos retrasados y duplicados en lote y por ventanas. Reconcílialos con una referencia SQL y explica diferencias.

- Grano de un hecho · grano-de-un-hecho ← modelo-relacional
- Tabla de dimensiones · tabla-de-dimensiones ← grano-de-un-hecho, clave-primaria
- Modelo documental · modelo-documental ← diccionario-de-datos, diccionario
- ETL · etl ← limpieza-de-datos, sql
- Flujo de eventos · flujo-de-eventos ← diccionario-de-datos
- Ventana temporal · ventana-temporal ← flujo-de-eventos
- Procesamiento por lotes · procesamiento-por-lotes ← etl
- Linaje · linaje ← procedencia, etl
- Garantía de entrega · garantia-de-entrega ← flujo-de-eventos
- Contrato de datos · contrato-de-datos ← diccionario-de-datos, modelo-relacional

### 2R · Análisis y demostración avanzada

Bases del módulo · 21, 14  
Lectura central · rla  
Bibliografía · rla, proof, proof2, dmread  
Evidencia · Compara dos formas de convergencia y proporciona un contraejemplo. Formaliza una propiedad de conjuntos.

- Completitud de los reales · completitud-de-los-reales ← limite
- Sucesión de Cauchy · sucesion-de-cauchy ← sucesion, valor-absoluto, limite
- Definición épsilon-delta · definicion-epsilon-delta ← limite, cuantificador
- Convergencia puntual · convergencia-puntual ← definicion-epsilon-delta, sucesion
- Convergencia uniforme · convergencia-uniforme ← convergencia-puntual
- Espacio métrico · espacio-metrico ← distancia, conjunto
- Compacidad · compacidad ← espacio-metrico
- Estructura de grupo · estructura-de-grupo ← conjunto, funcion
- Anillo · anillo ← estructura-de-grupo
- Espacio normado · espacio-normado ← espacio-vectorial, espacio-metrico

### 2S · Complejos, ecuaciones diferenciales y simulación

Bases del módulo · 23  
Lectura central · ed  
Bibliografía · ed, cdes, scim, num, state  
Evidencia · Modela un oscilador. Compara solución analítica y numérica para tres pasos y conserva un balance de energía.

- Número complejo · numero-complejo ← real
- Forma polar · forma-polar ← numero-complejo, coseno, seno
- Fórmula de Euler · formula-de-euler ← forma-polar, exponencial
- Problema de valor inicial · problema-de-valor-inicial ← ecuacion-diferencial-ordinaria
- Ecuación lineal de primer orden · ecuacion-lineal-de-primer-orden ← problema-de-valor-inicial
- Oscilador amortiguado · oscilador-amortiguado ← ecuacion-lineal-de-primer-orden
- Sistema dinámico · sistema-dinamico ← sistema-de-ecuaciones, ecuacion-diferencial-ordinaria
- Punto de equilibrio · punto-de-equilibrio ← sistema-dinamico
- Transformada de Laplace · transformada-de-laplace ← integral, exponencial

### 2T · Teoría de la información y codificación

Bases del módulo · 16, 15  
Lectura central · infn  
Bibliografía · infn, csf, prob2, dsp2  
Evidencia · Codifica una fuente con cuatro símbolos. Compara longitud media y entropía y estudia qué cambia si el modelo de fuente era erróneo.

- Autoinformación · autoinformacion ← prob, logaritmo
- Entropía de Shannon · entropia-de-shannon ← autoinformacion, esperanza
- Entropía condicional · entropia-condicional ← entropia-de-shannon, cond
- Información mutua · informacion-mutua ← entropia-condicional
- Código prefijo · codigo-prefijo ← bit
- Compresión con pérdidas · compresion-con-perdidas ← codigo-prefijo
- Canal discreto · canal-discreto ← cond
- Capacidad de canal · capacidad-de-canal ← canal-discreto, informacion-mutua
- Detección de errores · deteccion-de-errores ← codigo-prefijo

### 2U · Optimización e investigación de operaciones

Bases del módulo · 21, 22, 19  
Lectura central · opt3  
Bibliografía · opt3, opt, stan, an  
Evidencia · Asigna tareas a máquinas con restricciones. Compara enumeración y solucionador y prueba una instancia inviable.

- Variable de decisión · variable-de-decision ← variable
- Función objetivo · funcion-objetivo ← variable-de-decision, funcion
- Región factible · region-factible ← variable-de-decision, desigualdad
- Programación lineal · programacion-lineal ← funcion-objetivo, region-factible, sistema-lineal
- Programación entera · programacion-entera ← programacion-lineal, entero
- Relajación continua · relajacion-continua ← programacion-entera
- Asignación óptima · asignacion-optima ← programacion-entera
- Análisis de sensibilidad de costes · analisis-de-sensibilidad-de-costes ← programacion-lineal

### 2V · Mecánica, termodinámica y materiales

Bases del módulo · 17, 15  
Lectura central · phym  
Bibliografía · phym, free, phys3, ther, chem, materials  
Evidencia · Dibuja fuerzas sobre un soporte y calcula un balance térmico de carcasa. Declara cómo medir la temperatura y dónde falla el modelo.

- Momento de fuerza · momento-de-fuerza ← fuerza, vector
- Equilibrio estático · equilibrio-estatico ← momento-de-fuerza
- Centro de masa · centro-de-masa ← masa, coordenadas, media
- Cantidad de movimiento · cantidad-de-movimiento ← masa, velocidad
- Temperatura · temperatura ← magnitud
- Calor · calor ← temperatura, energia
- Primera ley de la termodinámica · primera-ley-de-la-termodinamica ← calor, conservacion-de-energia
- Resistencia térmica · resistencia-termica ← calor
- Enlace químico · enlace-quimico ← carga
- Estructura cristalina · estructura-cristalina ← enlace-quimico
- Conductividad · conductividad ← estructura-cristalina, corriente

### 2W · Electromagnetismo y circuitos analógicos

Bases del módulo · 17, 2S  
Lectura central · cirn  
Bibliografía · cirn, elect, analog, spice, ng, fieldn, phys2  
Evidencia · Compara en simulación la respuesta temporal y frecuencial de un filtro RC con el valor analítico. Explica el efecto de la carga.

- Ley de Gauss · ley-de-gauss ← campo-electrico, integral
- Campo magnético · campo-magnetico ← corriente, vector
- Inducción de Faraday · induccion-de-faraday ← campo-magnetico, derivada
- Inductancia · inductancia ← induccion-de-faraday
- Análisis nodal · analisis-nodal ← leyes-de-kirchhoff, sistema-de-ecuaciones
- Equivalente de Thévenin · equivalente-de-thevenin ← analisis-nodal, ley-de-ohm
- Respuesta RC · respuesta-rc ← capacitor, resistencia, ecuacion-lineal-de-primer-orden
- Fasor · fasor ← forma-polar, frecuencia
- Impedancia · impedancia ← fasor, ley-de-ohm
- Amplificador operacional · amplificador-operacional ← circuito
- Filtro activo · filtro-activo ← amplificador-operacional, respuesta-rc

### 2X · Semiconductores y electrónica de dispositivos

Bases del módulo · 2W, 2V, 18  
Lectura central · semin  
Bibliografía · semin, cmos, analog, ng  
Evidencia · Traza en simulador una curva entrada-salida y explica cómo se obtiene un nivel lógico a partir de tensiones continuas.

- Banda de energía · banda-de-energia ← estructura-cristalina, energia
- Portador de carga · portador-de-carga ← semiconductor
- Dopaje · dopaje ← portador-de-carga, banda-de-energia
- Unión PN · union-pn ← dopaje
- Transistor MOSFET · transistor-mosfet ← transistor, union-pn
- Región de saturación · region-de-saturacion ← transistor-mosfet
- Pequeña señal · pequena-senal ← region-de-saturacion, derivada
- Inversor CMOS · inversor-cmos ← transistor-mosfet, puerta
- Margen de ruido · margen-de-ruido ← inversor-cmos

### 2Y · Señales y procesamiento digital

Bases del módulo · 2S, 16  
Lectura central · signalsn  
Bibliografía · signalsn, dsp2, scip  
Evidencia · Genera dos senoidales que se confundan al muestrear. Cambia la frecuencia de muestreo y justifica un filtro previo.

- Sistema lineal invariante en el tiempo · sistema-lineal-invariante-en-el-tiempo ← sistema-dinamico
- Respuesta impulsional · respuesta-impulsional ← sistema-lineal-invariante-en-el-tiempo
- Serie de Fourier · serie-de-fourier ← seno, integral
- Transformada de Fourier · transformada-de-fourier ← serie-de-fourier
- Teorema de muestreo · teorema-de-muestreo ← transformada-de-fourier
- Aliasing · aliasing ← teorema-de-muestreo
- Cuantización · cuantizacion ← funcion, decimal
- Transformada discreta de Fourier · transformada-discreta-de-fourier ← teorema-de-muestreo
- FFT · fft ← transformada-discreta-de-fourier
- Filtro FIR · filtro-fir ← sistema-lineal-invariante-en-el-tiempo, teorema-de-muestreo
- Filtro IIR · filtro-iir ← filtro-fir, sucesion

### 2Z · HDL, FPGA y prototipado

Bases del módulo · 26, 17  
Lectura central · fpga  
Bibliografía · fpga, cl, sl, sg, cad  
Evidencia · Simula un contador con habilitación y reset. Adjunta diagrama temporal, banco de pruebas y esquema revisado. Distingue simulación de montaje real.

- Señal digital · senal-digital ← bit, voltaje
- Verilog · verilog ← puerta, senal-digital
- Banco de pruebas · banco-de-pruebas ← verilog
- Diseño RTL · diseno-rtl ← verilog, registro
- Tiempo de establecimiento · tiempo-de-establecimiento ← diseno-rtl, reloj-digital
- Tiempo de retención · tiempo-de-retencion ← diseno-rtl, reloj-digital
- Metastabilidad · metastabilidad ← tiempo-de-establecimiento, tiempo-de-retencion
- Sincronizador · sincronizador ← metastabilidad
- Esquema electrónico · esquema-electronico ← circuito
- Regla de diseño PCB · regla-de-diseno-pcb ← esquema-electronico

### T1 · Taller de modularidad y aspectos

Bases del módulo · 2G, 2A  
Lectura central · aspect  
Bibliografía · aspect, soft2, fp  
Evidencia · Añade medición de duración a dos operaciones de un ejemplo propio mediante composición y mediante aspectos. Demuestra equivalencia observable y compara acoplamiento.

- Preocupación transversal · preocupacion-transversal ← modularidad
- Punto de unión · punto-de-union ← preocupacion-transversal
- Selector de puntos de unión · selector-de-puntos-de-union ← punto-de-union
- Consejo en programación por aspectos · consejo-en-programacion-por-aspectos ← selector-de-puntos-de-union
- Composición frente a aspectos · composicion-frente-a-aspectos ← consejo-en-programacion-por-aspectos, composicion-de-objetos

### T2 · Taller de agentes y planificación

Bases del módulo · 2D, 2G  
Lectura central · aimab  
Bibliografía · aimab, prolog, ia  
Evidencia · Especifica hechos y reglas en un mundo de bloques. Compara dos planes al cambiar observabilidad y justifica dónde deja de servir el modelo.

- Regla de inferencia · regla-de-inferencia ← imp, premisa
- Unificación de términos · unificacion-de-terminos ← unificacion-logica
- Resolución de consultas · resolucion-de-consultas ← unificacion-de-terminos, consulta-declarativa
- Representación de metas · representacion-de-metas ← espacio-de-estados
- Planificación determinista · planificacion-determinista ← representacion-de-metas, regla-de-inferencia
- Planificación bajo incertidumbre · planificacion-bajo-incertidumbre ← planificacion-determinista, cond
- Interacción multiagente · interaccion-multiagente ← agente-racional

### T3 · Taller de interacción tridimensional

Bases del módulo · 2M, 2E, 2J  
Lectura central · webg  
Bibliografía · webg, mr, ux3, render  
Evidencia · Prototipa una visualización con rotación y alternativa de movimiento reducido. Evalúa comprensión y accesibilidad en dos plataformas.

- Curva paramétrica · curva-parametrica ← funcion, coordenadas
- Interpolación de fotogramas · interpolacion-de-fotogramas ← curva-parametrica
- Jerarquía de transformaciones · jerarquia-de-transformaciones ← transformacion-afin, arbol
- Confort visual · confort-visual ← realidad-extendida
- Entrada alternativa · entrada-alternativa ← accesibilidad-multimodal
- Atribución de recursos gráficos · atribucion-de-recursos-graficos ← licencia-de-contenido

### T4 · Taller de aislamiento y protección de datos

Bases del módulo · 2C, 29, 27  
Lectura central · tok  
Bibliografía · tok, tg, tls2, kern, dmz  
Evidencia · Traza qué perfiles pueden leer expedientes sintéticos y comprueba la matriz en una base local. Documenta el proceso de rotación con un proveedor estándar sin incluir secretos.

- Separación de procesos · separacion-de-procesos ← proteccion-de-memoria
- Cuota de recursos · cuota-de-recursos ← separacion-de-procesos
- Política por fila · politica-por-fila ← sql, autorizacion
- Rol de servicio · rol-de-servicio ← rol-y-permiso
- Rotación de claves · rotacion-de-claves ← gestion-de-secretos
- Responsabilidad de custodia · responsabilidad-de-custodia ← responsabilidad-profesional, gestion-de-secretos

### T5 · Taller de redes simuladas

Bases del módulo · 1D, 22  
Lectura central · network  
Bibliografía · network, radio, network2, nw  
Evidencia · Compara topologías cableada y móvil simuladas. Registra los parámetros, mediana y cola del retardo y dónde deja de servir la comparación.

- Reenvío salto a salto · reenvio-salto-a-salto ← enrutamiento
- Política de ruta · politica-de-ruta ← reenvio-salto-a-salto
- Cola de enlace · cola-de-enlace ← paquete, cola
- Continuidad de sesión · continuidad-de-sesion ← modelo-cliente-servidor
- Flujo QUIC · flujo-quic ← udp
- Variación de retardo · variacion-de-retardo ← latencia, estimador

### T6 · Taller de impactos de la tecnología

Bases del módulo · 2N, 2J, 2I  
Lectura central · earth  
Bibliografía · earth, ea1, lca, eths, priv2, ccby  
Evidencia · Evalúa dos políticas de renovación de equipos por coste, impacto ambiental, accesibilidad, datos afectados y colectivos excluidos. Explicita la incertidumbre.

- Ciclo de vida de hardware · ciclo-de-vida-de-hardware ← mapa-del-computador, presupuesto-energetico
- Reparabilidad · reparabilidad ← ciclo-de-vida-de-hardware
- Consumo de centro de datos · consumo-de-centro-de-datos ← presupuesto-energetico
- Procedencia de un dataset · procedencia-de-un-dataset ← procedencia
- Atribución de contribuciones · atribucion-de-contribuciones ← licencia-de-contenido
- Desigualdad en la asignación · desigualdad-en-la-asignacion ← exploracion-de-datos, brecha-digital

### 2F · Proyecto integrador de pregrado

Bases del módulo · 2L, 2C, 2N  
Lectura central · ns5  
Bibliografía · ns5, soft2, wcag, ccf, ie, ic  
Evidencia · Entrega tu web en local. Prueba migración de progreso, teclado, duplicados, carga, privacidad y restauración. Otra persona debe instalarla y defender contigo dos decisiones.

- Modelo del currículo · modelo-del-curriculo ← grafo, necesidad
- Persistencia del progreso · persistencia-del-progreso ← modelo-del-curriculo, sql
- Control de versiones de contenidos · control-de-versiones-de-contenidos ← modelo-del-curriculo, git
- Detección de ciclos · deteccion-de-ciclos ← ciclo, recorrido-en-profundidad
- Pruebas de aceptación · pruebas-de-aceptacion ← verificacion, prueba-de-extremo-a-extremo
- Matriz de trazabilidad · matriz-de-trazabilidad ← verificacion
- Defensa técnica · defensa-tecnica ← matriz-de-trazabilidad
- Estrategia de reversión · estrategia-de-reversion ← migracion-de-esquema, respaldo
- Prueba de carga · prueba-de-carga ← prueba-de-extremo-a-extremo, latencia
- Evaluación de impacto · evaluacion-de-impacto ← impacto-social, validacion
- Informe de incidencias · informe-de-incidencias ← pruebas-de-aceptacion

## Nivel 3 · Maestría

### 31 · Método de investigación

Bases del módulo · 22, 2A, 1K  
Lectura central · read  
Bibliografía · read, exp, ae, tt, art, ret, fair, prisma, bib  
Evidencia · Reproduce una tabla publicada, registra desviaciones y explica la incertidumbre.

- Pregunta investigable · pregunta-investigable ← pregunta-cientifica
- Revisión bibliográfica · revision-bibliografica ← cita-verificable, pregunta-investigable
- Hipótesis falsable · hipotesis-falsable ← pregunta-investigable, refutabilidad
- Variable de respuesta · variable-de-respuesta ← hipotesis-falsable, medida
- Variable de confusión · variable-de-confusion ← variable-de-respuesta
- Control experimental · control-experimental ← variable-de-confusion
- Aleatorización · aleatorizacion ← control-experimental, muestreo-aleatorio
- Tamaño del efecto · tamano-del-efecto ← variable-de-respuesta, estimador
- Amenaza a la validez · amenaza-a-la-validez ← control-experimental
- Reproducibilidad · reproducibilidad ← revision-de-codigo, registro-de-observaciones
- Plan de análisis · plan-de-analisis ← variable-de-respuesta, contraste-de-hipotesis
- Protocolo de réplica · protocolo-de-replica ← reproducibilidad, plan-de-analisis
- Entorno reproducible · entorno-reproducible ← reproducibilidad
- Validez interna · validez-interna ← amenaza-a-la-validez
- Incertidumbre de estimación · incertidumbre-de-estimacion ← tamano-del-efecto, intervalo-de-confianza

### 32 · Sistemas distribuidos

Bases del módulo · 2K  
Lectura central · dist2  
Bibliografía · dist2, d3, p4, p1, p16, p19, tlab  
Evidencia · Simula un almacén replicado y documenta una elección de líder durante una partición.

- Modelo de fallos · modelo-de-fallos ← fallo-parcial
- Orden causal · orden-causal ← orden-parcial-de-eventos
- Reloj lógico · reloj-logico ← orden-causal
- Consistencia linealizable · consistencia-linealizable ← orden-causal
- Replicación · replicacion ← modelo-de-fallos
- Consenso · consenso ← modelo-de-fallos
- Registro replicado · registro-replicado ← replicacion
- Raft · raft ← consenso, registro-replicado
- Particionado · particionado ← replicacion
- Transacción distribuida · transaccion-distribuida ← transaccion, consenso
- Idempotencia · idempotencia ← funcion
- Objetivo de nivel de servicio · objetivo-de-nivel-de-servicio ← modelo-de-fallos, latencia
- Consistencia eventual · consistencia-eventual ← replicacion, orden-causal
- Quórum · quorum ← replicacion
- Detector de fallos · detector-de-fallos ← modelo-de-fallos, latencia
- Partición de red · particion-de-red ← modelo-de-fallos
- Conmutación por error · conmutacion-por-error ← replicacion, detector-de-fallos

### 33 · Motores de bases de datos

Bases del módulo · 29, 27  
Lectura central · db1  
Bibliografía · db1, sql2, dbc, p23, p13, p32  
Evidencia · Compara dos planes con datos sesgados y explica el error de estimación.

- Gestor de búferes · gestor-de-buferes ← sistema-de-archivos, cache
- Ejecución por columnas · ejecucion-por-columnas ← modelo-relacional
- Ejecución vectorizada · ejecucion-vectorizada ← ejecucion-por-columnas
- Estimación de cardinalidad · estimacion-de-cardinalidad ← plan-de-consulta, cardinalidad
- Optimización de consultas · optimizacion-de-consultas ← estimacion-de-cardinalidad
- Control multiversión · control-multiversion ← aislamiento
- Historial de transacciones · historial-de-transacciones ← transaccion
- Serializabilidad · serializabilidad ← historial-de-transacciones
- Registro anticipado · registro-anticipado ← durabilidad, registro-de-cambios-en-disco
- Recuperación ARIES · recuperacion-aries ← registro-anticipado
- Compresión de columnas · compresion-de-columnas ← ejecucion-por-columnas
- Índice aprendido · indice-aprendido ← indice, aprendizaje-supervisado
- Control optimista · control-optimista ← historial-de-transacciones

### 34 · Computación paralela y rendimiento

Bases del módulo · 2K, 23  
Lectura central · parallel  
Bibliografía · parallel, hpc, gpu, openmp, spe, p6  
Evidencia · Perfila una reducción y separa coste de cómputo y transferencia.

- Trabajo y profundidad · trabajo-y-profundidad ← paralelismo-de-tareas, coste-temporal
- Ley de Amdahl · ley-de-amdahl ← aceleracion-paralela, proporciones
- SIMD · simd ← paralelismo-de-datos, conjunto-de-instrucciones
- Jerarquía de GPU · jerarquia-de-gpu ← simd, cache
- Reducción paralela · reduccion-paralela ← reduccion-asociativa
- Coherencia de caché · coherencia-de-cache ← cache, seccion-critica
- Falso compartimiento · falso-compartimiento ← coherencia-de-cache
- Ancho de banda · ancho-de-banda ← latencia, byte, division
- Escalabilidad · escalabilidad ← aceleracion-paralela
- Intensidad aritmética · intensidad-aritmetica ← ancho-de-banda, trabajo-y-profundidad
- Bloques de hilos · bloques-de-hilos ← jerarquia-de-gpu
- Vectorización · vectorizacion ← simd
- Medición de percentiles · medicion-de-percentiles ← cuantil, medida
- Modelo de rendimiento · modelo-de-rendimiento ← intensidad-aritmetica
- Escalamiento débil y fuerte · escalamiento-debil-y-fuerte ← escalabilidad

### 35 · Optimización y aprendizaje profundo

Bases del módulo · 23, 2D  
Lectura central · opt  
Bibliografía · opt, dl, stan, stats5  
Evidencia · Verifica gradientes en una red pequeña y mide el efecto de una decisión de diseño.

- Conjunto convexo · conjunto-convexo ← espacio-vectorial
- Función convexa · funcion-convexa ← conjunto-convexo, funcion
- Dualidad · dualidad ← funcion-convexa, programacion-lineal
- Tasa de aprendizaje · tasa-de-aprendizaje ← gradiente
- Descenso de gradiente · descenso-de-gradiente ← tasa-de-aprendizaje
- Lote de entrenamiento · lote-de-entrenamiento ← aprendizaje-supervisado
- Descenso estocástico · descenso-estocastico ← descenso-de-gradiente, lote-de-entrenamiento
- Diferenciación automática · diferenciacion-automatica ← regla-de-la-cadena
- Perceptrón multicapa · perceptron-multicapa ← aprendizaje-supervisado, matriz, composicion
- Propagación hacia delante · propagacion-hacia-delante ← perceptron-multicapa
- Retropropagación · retropropagacion ← diferenciacion-automatica, propagacion-hacia-delante
- Normalización por lotes · normalizacion-por-lotes ← lote-de-entrenamiento, varianza, propagacion-hacia-delante
- Estudio de ablación · estudio-de-ablacion ← particion-de-datos
- Momento del optimizador · momento-del-optimizador ← descenso-de-gradiente
- Parada temprana · parada-temprana ← sobreajuste

### 36 · Lenguaje natural y modelos de lenguaje

Bases del módulo · 35  
Lectura central · nlp  
Bibliografía · nlp, aln, llm, transform, p9, pml6  
Evidencia · Compara dos modelos en el mismo corpus y analiza errores por categoría.

- Tokenización · tokenizacion ← codificacion-de-texto
- Modelo de n-gramas · modelo-de-n-gramas ← tokenizacion, cond
- Perplejidad · perplejidad ← modelo-de-n-gramas, logaritmo
- Representación distribuida · representacion-distribuida ← tokenizacion, vector
- Atención · atencion ← representacion-distribuida, producto-escalar, exponencial
- Codificación posicional · codificacion-posicional ← representacion-distribuida
- Transformer · transformer ← atencion, codificacion-posicional, perceptron-multicapa
- Ajuste fino · ajuste-fino ← transformer, retropropagacion
- Recuperación de información · recuperacion-de-informacion ← diccionario, conjunto
- Evaluación humana · evaluacion-humana ← particion-de-datos
- Vocabulario de subpalabras · vocabulario-de-subpalabras ← tokenizacion
- Atención enmascarada · atencion-enmascarada ← atencion
- Entrenamiento autorregresivo · entrenamiento-autorregresivo ← atencion-enmascarada, modelo-de-n-gramas
- Alineación con preferencias · alineacion-con-preferencias ← ajuste-fino, evaluacion-humana
- Evaluación de generación · evaluacion-de-generacion ← perplejidad, evaluacion-humana

### 37 · Visión y síntesis de imágenes

Bases del módulo · 35, 2E  
Lectura central · vision  
Bibliografía · vision, cv, render, img, p11  
Evidencia · Evalúa segmentación en escenas sintéticas y mide el efecto de la iluminación.

- Convolución · convolucion ← matriz, producto-escalar
- Red residual · red-residual ← convolucion, perceptron-multicapa
- Detección · deteccion ← clasificacion, camara
- Segmentación de imágenes · segmentacion-de-imagenes ← pixel, clasificacion
- Geometría de cámara · geometria-de-camara ← camara
- Radiometría · radiometria ← iluminacion, medida
- Integración Monte Carlo · integracion-monte-carlo ← integral, esperanza
- Trazado de caminos · trazado-de-caminos ← integracion-monte-carlo, radiometria, rayo
- Campo receptivo · campo-receptivo ← convolucion
- Red de segmentación · red-de-segmentacion ← segmentacion-de-imagenes, campo-receptivo, perceptron-multicapa
- Estimación de profundidad · estimacion-de-profundidad ← geometria-de-camara
- Geometría multivista · geometria-multivista ← geometria-de-camara
- Modelo de difusión · modelo-de-difusion ← perceptron-multicapa, distribucion-normal
- Campo de radiancia · campo-de-radiancia ← geometria-de-camara, radiometria, perceptron-multicapa

### 38 · Métodos formales y lenguajes

Bases del módulo · 28  
Lectura central · formal  
Bibliografía · formal, pl2, tlab, proof2  
Evidencia · Demuestra la corrección de una transformación de expresiones y declara las hipótesis.

- Cálculo lambda · calculo-lambda ← funcion-de-programa, variable
- Juicio de tipos · juicio-de-tipos ← sistema-de-tipos
- Relación de transición · relacion-de-transicion ← maquina-de-estados
- Semántica de pasos pequeños · semantica-de-pasos-pequenos ← relacion-de-transicion, semantica-operacional
- Preservación de tipos · preservacion-de-tipos ← juicio-de-tipos, semantica-de-pasos-pequenos
- Progreso y preservación · progreso-y-preservacion ← preservacion-de-tipos
- Lógica de Hoare · logica-de-hoare ← precondicion, postcondicion, imp
- Asistente de pruebas · asistente-de-pruebas ← prueba
- Invariante de seguridad · invariante-de-seguridad ← invariante, relacion-de-transicion
- Vivacidad · vivacidad ← relacion-de-transicion
- Verificación de modelos · verificacion-de-modelos ← invariante-de-seguridad, vivacidad
- Corrección parcial · correccion-parcial ← logica-de-hoare
- Corrección total · correccion-total ← correccion-parcial, terminacion
- Contraejemplo de modelo · contraejemplo-de-modelo ← verificacion-de-modelos, contraejemplo

### 39 · Inferencia causal

Bases del módulo · 22, 21  
Lectura central · causal  
Bibliografía · causal, exp, ret  
Evidencia · Contrasta una asociación y un efecto estimado con datos simulados de mecanismo conocido.

- Resultado potencial · resultado-potencial ← variable-aleatoria
- Efecto medio · efecto-medio ← resultado-potencial, esperanza
- Diagrama causal · diagrama-causal ← grafo
- Confusor · confusor ← diagrama-causal, cond
- Confusión · confusion ← confusor
- Intercambiabilidad · intercambiabilidad ← resultado-potencial, independencia
- Positividad · positividad ← cond
- Estimando · estimando ← resultado-potencial
- Estandarización · estandarizacion ← estimando, cond
- Ponderación · ponderacion ← estimando, prob
- Estimación por ajuste · estimacion-por-ajuste ← estimando, confusor
- Análisis de sensibilidad · analisis-de-sensibilidad ← estimacion-por-ajuste
- Colisionador · colisionador ← diagrama-causal
- Sesgo de colisionador · sesgo-de-colisionador ← colisionador, estimador
- Efecto heterogéneo · efecto-heterogeneo ← efecto-medio, regresion-lineal

### 3A · Algoritmos y complejidad avanzada

Bases del módulo · 24, 25, 22  
Lectura central · alg2n  
Bibliografía · alg2n, complex, theoryn, an, p37  
Evidencia · Demuestra la garantía de una aproximación para cobertura de vértices y busca casos ajustados.

- Complejidad espacial · complejidad-espacial ← coste-espacial, maquina-de-turing
- Jerarquías de complejidad · jerarquias-de-complejidad ← complejidad-espacial, clases-p-y-np
- Computación probabilística · computacion-probabilistica ← maquina-de-turing, prob
- Análisis de peor caso · analisis-de-peor-caso ← complejidad
- Algoritmo de aproximación · algoritmo-de-aproximacion ← comparacion-de-cantidades, analisis-de-peor-caso
- Relajación lineal · relajacion-lineal ← desigualdad, funcion-objetivo
- Cota inferior · cota-inferior ← analisis-de-peor-caso
- Complejidad parametrizada · complejidad-parametrizada ← analisis-de-peor-caso, clases-p-y-np
- Algoritmo en línea · algoritmo-en-linea ← algoritmo, estado
- Razón competitiva · razon-competitiva ← algoritmo-en-linea, fraccion
- Método probabilístico · metodo-probabilistico ← prob, prueba
- Algoritmo de flujo de datos · algoritmo-de-flujo-de-datos ← secuencia-indexada, coste-espacial

### 3C · Control automático

Bases del módulo · 2Y, 2W, 2H  
Lectura central · control  
Bibliografía · control, state, ed, robot2  
Evidencia · Controla un modelo simulado con ruido y saturación. Informa error, sobreimpulso, tiempo de establecimiento y margen frente a cambios.

- Realimentación · realimentacion ← sistema-dinamico, medida
- Función de transferencia · funcion-de-transferencia ← transformada-de-laplace, sistema-lineal-invariante-en-el-tiempo
- Espacio de estados de control · espacio-de-estados-de-control ← sistema-dinamico, transformacion-lineal
- Polos y ceros · polos-y-ceros ← numero-complejo, funcion-de-transferencia
- Estabilidad de lazo cerrado · estabilidad-de-lazo-cerrado ← polos-y-ceros, realimentacion
- Control PID · control-pid ← realimentacion, integral
- Controlabilidad · controlabilidad ← espacio-de-estados-de-control
- Observabilidad de estado · observabilidad-de-estado ← espacio-de-estados-de-control
- Rechazo de perturbaciones · rechazo-de-perturbaciones ← estabilidad-de-lazo-cerrado

### 3D · Sistemas empotrados y tiempo real

Bases del módulo · 2Z, 27, 2H  
Lectura central · emb  
Bibliografía · emb, frt, emb2, cad  
Evidencia · Simula tres tareas con plazos, inyecta retrasos en datos de prueba y justifica qué garantías permiten las mediciones.

- Microcontrolador · microcontrolador ← cpu, circuito
- Periférico · periferico ← microcontrolador
- Bus I²C · bus-i2c ← periferico
- Temporizador · temporizador ← microcontrolador, reloj-digital
- Tarea periódica · tarea-periodica ← temporizador, planificacion
- Tiempo de ejecución de peor caso · tiempo-de-ejecucion-de-peor-caso ← tarea-periodica, coste-temporal
- Inversión de prioridad · inversion-de-prioridad ← planificacion, mutex
- Plazo temporal · plazo-temporal ← tarea-periodica
- Vigilante de hardware · vigilante-de-hardware ← temporizador

### 3E · Robótica y percepción física

Bases del módulo · 3C, 3D  
Lectura central · robot  
Bibliografía · robot, robot3, robot2  
Evidencia · Simula un brazo de dos articulaciones, identifica una singularidad y documenta el error de seguimiento. Delimita qué falta antes de probar hardware real.

- Grado de libertad · grado-de-libertad ← coordenadas
- Matriz de rotación · matriz-de-rotacion ← transformacion-lineal, angulo
- Transformación rígida · transformacion-rigida ← matriz-de-rotacion
- Cinemática directa · cinematica-directa ← grado-de-libertad, transformacion-rigida
- Cinemática inversa · cinematica-inversa ← cinematica-directa
- Jacobiano de manipulador · jacobiano-de-manipulador ← cinematica-directa, jacobiano
- Trayectoria · trayectoria ← cinematica-directa
- Control de articulación · control-de-articulacion ← trayectoria, realimentacion
- Nodo ROS · nodo-ros ← paso-de-mensajes

### 3F · Comunicaciones digitales y redes físicas

Bases del módulo · 2T, 2Y, 1D  
Lectura central · commsn  
Bibliografía · commsn, infn, dsp2, fieldn, network, radio, network2  
Evidencia · Simula dos modulaciones con el mismo presupuesto energético. Grafica error e incertidumbre al cambiar la relación señal-ruido.

- Espacio de señales · espacio-de-senales ← espacio-vectorial, transformada-de-fourier
- Canal con ruido · canal-con-ruido ← canal-discreto, distribucion-normal
- Relación señal-ruido · relacion-senal-ruido ← canal-con-ruido, potencia-electrica
- Modulación digital · modulacion-digital ← espacio-de-senales, bit
- Demodulación · demodulacion ← modulacion-digital, canal-con-ruido
- Tasa de error de bit · tasa-de-error-de-bit ← demodulacion
- Desvanecimiento · desvanecimiento ← canal-con-ruido
- Acceso al medio · acceso-al-medio ← capa-de-enlace
- Red móvil · red-movil ← acceso-al-medio, desvanecimiento

### 3G · Circuitos integrados y diseño físico

Bases del módulo · 2X, 2Z  
Lectura central · vlsin  
Bibliografía · vlsin, ol, asic, pwrn, spe  
Evidencia · Compara dos implementaciones del mismo circuito en simulación por área, retardo y consumo. Identifica el camino crítico.

- Retardo de propagación · retardo-de-propagacion ← inversor-cmos, reloj-digital
- Potencia dinámica · potencia-dinamica ← inversor-cmos, potencia-electrica, frecuencia
- Potencia de fuga · potencia-de-fuga ← transistor-mosfet, potencia-electrica
- Síntesis lógica · sintesis-logica ← diseno-rtl
- Restricción temporal · restriccion-temporal ← retardo-de-propagacion, tiempo-de-establecimiento
- Colocación · colocacion ← sintesis-logica
- Enrutamiento físico · enrutamiento-fisico ← colocacion
- Análisis temporal estático · analisis-temporal-estatico ← restriccion-temporal, enrutamiento-fisico
- Conversión de potencia · conversion-de-potencia ← potencia-electrica

### 3H · Computación cuántica y física

Bases del módulo · 16, 2S  
Lectura central · quant  
Bibliografía · quant, qmn, cplx  
Evidencia · Calcula probabilidades de un circuito de dos qubits y compara con un simulador. Explica qué se pierde al medir.

- Amplitud compleja · amplitud-compleja ← numero-complejo, prob
- Producto tensorial · producto-tensorial ← espacio-vectorial
- Estado cuántico · estado-cuantico ← amplitud-compleja, vector
- Qubit · qubit ← estado-cuantico
- Operador unitario · operador-unitario ← estado-cuantico, transformacion-lineal
- Superposición · superposicion ← qubit
- Entrelazamiento · entrelazamiento ← superposicion, producto-tensorial
- Medición cuántica · medicion-cuantica ← estado-cuantico
- Ruido cuántico · ruido-cuantico ← medicion-cuantica

### 3I · Recuperación de información y recomendación

Bases del módulo · 2I, 29, 2D  
Lectura central · p24  
Bibliografía · p24, p26, nlp, bd  
Evidencia · Compara búsqueda léxica y semántica sobre fichas públicas. Conserva consultas de prueba aparte y explica tres desacuerdos de ordenación.

- Índice invertido · indice-invertido ← diccionario, conjunto
- Frecuencia de términos · frecuencia-de-terminos ← lectura-de-tablas, fraccion
- BM25 · bm25 ← frecuencia-de-terminos, logaritmo, indice-invertido
- Recuperación densa · recuperacion-densa ← producto-escalar, aprendizaje-supervisado
- Reordenamiento · reordenamiento ← indice-invertido, funcion
- Conjunto de relevancia · conjunto-de-relevancia ← datos, conjunto
- Precisión a k · precision-a-k ← conjunto-de-relevancia, fraccion
- Cobertura a k · cobertura-a-k ← conjunto-de-relevancia, fraccion
- Ganancia descontada · ganancia-descontada ← conjunto-de-relevancia, logaritmo
- Filtrado colaborativo · filtrado-colaborativo ← matriz, datos

### 3J · Ingeniería de aprendizaje automático

Bases del módulo · 35, 2O, 2Q  
Lectura central · mlsys  
Bibliografía · mlsys, mlops, p12, stats5, aim, p7  
Evidencia · Entrega un modelo pequeño con ficha, versión de datos, prueba de deriva y criterio de retirada. Simula cambios antes de operar.

- Versionado de datos · versionado-de-datos ← procedencia, historial-de-cambios
- Deriva de distribución · deriva-de-distribucion ← particion-de-datos, distribucion-discreta
- Registro de modelos · registro-de-modelos ← versionado-de-datos, aprendizaje-supervisado
- Inferencia en línea · inferencia-en-linea ← servicio-de-red, aprendizaje-supervisado
- Monitorización de predicciones · monitorizacion-de-predicciones ← inferencia-en-linea, deriva-de-distribucion
- Despliegue gradual · despliegue-gradual ← registro-de-modelos, indicador-de-servicio
- Sesgo de realimentación · sesgo-de-realimentacion ← monitorizacion-de-predicciones, fuga-de-datos
- Coste de inferencia · coste-de-inferencia ← inferencia-en-linea, estimacion-de-esfuerzo

### 3K · Investigación de interacción y accesibilidad

Bases del módulo · 22, 2B, 2J  
Lectura central · ux  
Bibliografía · ux, ux3, wcag, guides, exp  
Evidencia · Compara dos prototipos con un protocolo ético. Si solo haces recorrido experto, identifica qué conclusiones sobre usuarios quedan pendientes.

- Pregunta de usabilidad · pregunta-de-usabilidad ← evaluacion-de-usabilidad
- Protocolo de consentimiento · protocolo-de-consentimiento ← investigacion-con-usuarios
- Entrevista contextual · entrevista-contextual ← protocolo-de-consentimiento
- Codificación cualitativa · codificacion-cualitativa ← entrevista-contextual
- Prueba contrabalanceada · prueba-contrabalanceada ← pregunta-de-usabilidad, contraste-de-hipotesis
- Medición de carga · medicion-de-carga ← pregunta-de-usabilidad, medida
- Tecnología de asistencia · tecnologia-de-asistencia ← accesibilidad
- Diseño participativo · diseno-participativo ← entrevista-contextual, prototipo

### 3L · Arquitectura y fiabilidad de software

Bases del módulo · 2N, 2P, 2O  
Lectura central · sre2  
Bibliografía · sre2, sre3, ns6, soft2, ssdf, earth  
Evidencia · Defiende una migración incremental con plan de retirada, continuidad y reversión. Ensaya en entorno local con un incidente simulado.

- Escenario de calidad · escenario-de-calidad ← atributo-de-calidad
- Partición de dominios · particion-de-dominios ← modularidad
- Dependencia circular · dependencia-circular ← acoplamiento, ciclo
- Estrategia de compatibilidad · estrategia-de-compatibilidad ← interfaz-de-sistema, prueba-de-regresion
- Modo de fallo · modo-de-fallo ← riesgo-tecnico
- Recuperación ante desastre · recuperacion-ante-desastre ← restauracion-de-respaldo, continuidad-del-servicio
- Objetivo de tiempo de recuperación · objetivo-de-tiempo-de-recuperacion ← continuidad-del-servicio, medida
- Presupuesto de carbono · presupuesto-de-carbono ← emisiones-por-unidad-funcional

### 3M · Matemática computacional y optimización avanzada

Bases del módulo · 2R, 23, 2U  
Lectura central · num  
Bibliografía · num, scip, an, opt, p21  
Evidencia · Compara dos solucionadores sobre matrices dispersas variando condición y precisión. Informa residuo y error real por separado.

- Método de Krylov · metodo-de-krylov ← transformacion-lineal, matriz-dispersa
- Gradiente conjugado · gradiente-conjugado ← metodo-de-krylov, ortogonalidad
- Precondicionador · precondicionador ← metodo-de-krylov, condicionamiento
- Aproximación de bajo rango · aproximacion-de-bajo-rango ← descomposicion-en-valores-singulares
- Método de punto interior · metodo-de-punto-interior ← programacion-lineal, gradiente
- Optimización robusta · optimizacion-robusta ← analisis-de-sensibilidad-de-costes, incertidumbre
- Certificado de optimalidad · certificado-de-optimalidad ← region-factible, funcion-objetivo

### 3N · Procesos estocásticos y decisión

Bases del módulo · 2U, 2D  
Lectura central · stn  
Bibliografía · stn, ia, rl, prob2  
Evidencia · Optimiza una cola simulada con dos políticas. Compara tiempo de espera, longitud y sensibilidad a la distribución de llegada.

- Cadena de Markov · cadena-de-markov ← cond, espacio-de-estados
- Distribución estacionaria · distribucion-estacionaria ← cadena-de-markov, matriz
- Proceso de Poisson · proceso-de-poisson ← distribucion-discreta, independencia
- Cola estocástica · cola-estocastica ← proceso-de-poisson, cola
- Política de control · politica-de-control ← proceso-de-decision-de-markov
- Ecuación de Bellman · ecuacion-de-bellman ← politica-de-control, esperanza
- Iteración de valor · iteracion-de-valor ← ecuacion-de-bellman
- Exploración y explotación · exploracion-y-explotacion ← politica-de-control
- Aprendizaje por refuerzo · aprendizaje-por-refuerzo ← ecuacion-de-bellman, exploracion-y-explotacion

### 3O · Datos a gran escala

Bases del módulo · 2Q, 32, 33  
Lectura central · p2  
Bibliografía · p2, p19, beam, bdat, p32  
Evidencia · Simula dos particiones desbalanceadas con eventos repetidos. Contrasta consistencia y coste de recuperación ante un fallo.

- Particionado horizontal · particionado-horizontal ← modelo-relacional, particionado
- Reparto por clave · reparto-por-clave ← particionado-horizontal, tabla-hash
- Consistencia de réplica · consistencia-de-replica ← replicacion
- Protocolo de confirmación · protocolo-de-confirmacion ← transaccion-distribuida
- Consulta distribuida · consulta-distribuida ← particionado-horizontal, optimizacion-de-consultas
- Marca de agua temporal · marca-de-agua-temporal ← ventana-temporal
- Sesgo de partición · sesgo-de-particion ← reparto-por-clave, exploracion-de-datos
- Recuperación de flujo · recuperacion-de-flujo ← marca-de-agua-temporal, garantia-de-entrega

### 3B · Tesis de maestría

Bases del módulo · 31 y al menos una de 32, 33, 34, 35, 36, 37, 38, 39, 3A, 3C, 3D, 3E, 3F, 3G, 3H, 3I, 3J, 3K, 3L, 3M, 3N, 3O  
Lectura central · ccf  
Bibliografía · ccf, read, art, tt, zen2, lang  
Evidencia · Completa además una especialización marcada en el mapa. Defiende ante un revisor una tesis con pregunta, alternativa de referencia, método, resultados, limitaciones y artefacto.

- Revisión de literatura primaria · revision-de-literatura-primaria ← revision-bibliografica
- Propuesta · propuesta ← revision-de-literatura-primaria
- Estado del arte · estado-del-arte ← revision-de-literatura-primaria
- Método de referencia · metodo-de-referencia ← hipotesis-falsable
- Protocolo de evaluación · protocolo-de-evaluacion ← metodo-de-referencia, plan-de-analisis
- Análisis de resultados · analisis-de-resultados ← protocolo-de-evaluacion
- Limitaciones · limitaciones ← analisis-de-resultados
- Conclusión acotada · conclusion-acotada ← limitaciones
- Prueba de robustez · prueba-de-robustez ← analisis-de-resultados, incertidumbre-de-estimacion
- Memoria de tesis · memoria-de-tesis ← conclusion-acotada, estado-del-arte, prueba-de-robustez
- Defensa oral · defensa-oral ← memoria-de-tesis
- Conjunto de referencia · conjunto-de-referencia ← protocolo-de-evaluacion

## Nivel 4 · Doctorado

### 41 · Frontera del conocimiento

Bases del módulo · 3B  
Lectura central · read  
Bibliografía · read, op, bib, prisma, taxa, arga, verst, moda, api, p31, p29, p35, p34, p32, p37, review  
Evidencia · Documenta una búsqueda reproducible, contrasta resultados incompatibles y justifica una laguna.

- Estrategia de búsqueda · estrategia-de-busqueda ← pregunta-investigable
- Criterio de inclusión · criterio-de-inclusion ← estrategia-de-busqueda
- Rastreo de citas · rastreo-de-citas ← estrategia-de-busqueda, cita-verificable
- Deduplicación de versiones · deduplicacion-de-versiones ← rastreo-de-citas
- Juicio de calidad metodológica · juicio-de-calidad-metodologica ← limitaciones, deduplicacion-de-versiones
- Matriz de evidencia · matriz-de-evidencia ← criterio-de-inclusion, juicio-de-calidad-metodologica
- Trabajo concurrente · trabajo-concurrente ← estrategia-de-busqueda
- Mapa de controversias · mapa-de-controversias ← matriz-de-evidencia
- Pregunta abierta · pregunta-abierta ← mapa-de-controversias, trabajo-concurrente
- Búsqueda hacia atrás · busqueda-hacia-atras ← rastreo-de-citas
- Búsqueda hacia delante · busqueda-hacia-delante ← rastreo-de-citas

### 42 · Contribución original

Bases del módulo · 41  
Lectura central · exp  
Bibliografía · exp, ret, ae, fair, mlrep, art, tt  
Evidencia · Produce evidencia o una prueba nueva y sométela a crítica especializada.

- Tesis central · tesis-central ← pregunta-abierta
- Comparación con trabajo contemporáneo · comparacion-con-trabajo-contemporaneo ← matriz-de-evidencia, trabajo-concurrente
- Novedad · novedad ← comparacion-con-trabajo-contemporaneo
- Hipótesis rival · hipotesis-rival ← tesis-central
- Diseño de validación · diseno-de-validacion ← hipotesis-rival
- Resultado negativo · resultado-negativo ← diseno-de-validacion
- Condición de fracaso · condicion-de-fracaso ← hipotesis-rival
- Prueba de falsación · prueba-de-falsacion ← condicion-de-fracaso
- Robustez · robustez ← prueba-de-falsacion
- Validez externa · validez-externa ← diseno-de-validacion, amenaza-a-la-validez
- Revisión adversarial · revision-adversarial ← tesis-central
- Revisión independiente · revision-independiente ← diseno-de-validacion

### 43 · Comunicación y defensa doctoral

Bases del módulo · 42  
Lectura central · lang  
Bibliografía · lang, review, zen2, ccby, art, nspe  
Evidencia · Defiende la novedad ante especialistas. Presenta resultados negativos, objeciones y respuestas y un paquete preparado para depósito con permisos revisados.

- Autoría · autoria ← cita-verificable
- Ética de publicación · etica-de-publicacion ← derecho-de-autor
- Licencia de datos · licencia-de-datos ← licencia-de-contenido
- Datos y licencias · datos-y-licencias ← etica-de-publicacion, licencia-de-datos
- Revisión por pares · revision-por-pares ← etica-de-publicacion, revision-independiente
- Réplica a revisores · replica-a-revisores ← revision-por-pares
- Síntesis de contribuciones · sintesis-de-contribuciones ← tesis-central, novedad
- Defensa doctoral · defensa-doctoral ← sintesis-de-contribuciones, replica-a-revisores
- Declaración de contribuciones · declaracion-de-contribuciones ← autoria
- Disponibilidad de materiales · disponibilidad-de-materiales ← datos-y-licencias, reproducibilidad
- Corrección posterior a publicación · correccion-posterior-a-publicacion ← revision-por-pares
- Plan de continuidad · plan-de-continuidad ← validez-externa

## Relaciones opcionales

puerta ↔ transistor · btree ↔ indice · funcion ↔ funcion-de-programa · recursion ↔ induccion · paginacion ↔ tlb · bit ↔ registro · array ↔ secuencia-indexada · direccion ↔ espacio-de-direcciones · http ↔ tcp · logaritmo ↔ busqueda-binaria · busqueda-binaria ↔ invariante · circuito ↔ inversor-cmos · modelo ↔ validacion · ley-de-ohm ↔ error-sistematico · arbol ↔ arbol-de-sintaxis-abstracta · algebra-de-boole ↔ tabla-de-verdad · registro ↔ contador-de-programa · cpu ↔ c · grafo ↔ caminos-minimos · archivo ↔ ruta-de-archivo · gradiente ↔ retropropagacion · incertidumbre ↔ intervalo-de-confianza · datos ↔ sesgo-de-seleccion

## Índice de fuentes con clave, destino y localizador

La pista de búsqueda solo orienta. Indica explícitamente qué páginas puedes consultar. Usa las tareas originales del mapa. No copies secciones de los libros.
- **csrr** · [CS2023 · informe por secciones](https://csed.acm.org/final-report/) · EN · Buscar «Body of Knowledge».
- **cb** · [CS2023 · Body of Knowledge](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf) · EN · Buscar «Foundational Data Structures».
- **ck** · [CS2023 · Knowledge Model](https://csed.acm.org/wp-content/uploads/2024/04/1.3-Introduction-to-Knowledge-Model.pdf) · EN · Buscar «skill level».
- **ccf** · [CS2023 · Competency Framework Examples](https://csed.acm.org/wp-content/uploads/2024/04/3.2-Competency-Framework-Examples.pdf) · EN · Buscar «Perform code review».
- **cp** · [CS2023 · Pedagogical Considerations](https://csed.acm.org/wp-content/uploads/2024/04/4.1-Pedagogical-Considerations.pdf) · EN · Buscar «pedagogy».
- **ic** · [ABET · Computing 2026–27](https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-computing-programs-2026-2027/) · EN · Buscar «Computer Science and Similarly Named».
- **ie** · [ABET · Engineering 2026–27](https://www.abet.org/accreditation/accreditation-criteria/criteria-for-accrediting-engineering-programs-2026-2027/) · EN · Buscar «Complex Engineering Problems».
- **eng2** · [MIT · Computer Science and Engineering 6-3](https://catalog.mit.edu/degree-charts/computer-science-engineering-course-6-3/) · EN · Buscar «Algorithms».
- **eng** · [MIT · Electrical Engineering with Computing 6-5](https://catalog.mit.edu/degree-charts/electrical-engineering-computing-course-6-5/) · EN · Buscar «Signal Processing».
- **cex** · [Georgia Tech · BS Computer Engineering](https://catalog.gatech.edu/programs/computer-engineering-bs/) · EN · Buscar «Embedded Devices».
- **gmasters** · [Georgia Tech · OMSCS Specializations](https://omscs.gatech.edu/specializations) · EN · Buscar «MSCS Specializations».
- **stanph** · [Stanford · PhD in Computer Science](https://www.cs.stanford.edu/phd-program-overview) · EN · Buscar «independent investigation».
- **ossu** · [OSSU · Computer Science](https://github.com/ossu/computer-science) · EN · Buscar «Core CS».
- **math** · [OSSU · Mathematics](https://github.com/ossu/math) · EN · Buscar «Analysis».
- **teach** · [Teach Yourself Computer Science](https://teachyourselfcs.com/) · EN · Buscar «Programming».
- **cmu** · [Carnegie Mellon · Alineación pedagógica](https://www.cmu.edu/teaching/assessment/basics/alignment.html) · EN · Buscar «assessments».
- **ies** · [IES · Organizing Instruction and Study](https://ies.ed.gov/ncee/wwc/PracticeGuide/1) · EN · Buscar «Space learning over time».
- **guides** · [CAST · Universal Design for Learning](https://udlguidelines.cast.org/) · EN · Buscar «Representation».
- **edu** · [EEF · Metacognition and Self-Regulated Learning](https://educationendowmentfoundation.org.uk/education-evidence/guidance-reports/metacognition) · EN · Buscar «metacognition».
- **logic2** · [forall x · Calgary](https://forallx.openlogicproject.org/html/) · EN · Buscar «Sentences with one quantifier».
- **sep** · [Stanford Encyclopedia · Identity](https://plato.stanford.edu/entries/identity/) · EN · Buscar «identity over time».
- **prop** · [Stanford Encyclopedia · Properties](https://plato.stanford.edu/entries/properties/) · EN · Buscar «predication».
- **df** · [Stanford Encyclopedia · Definitions](https://plato.stanford.edu/entries/definitions/) · EN · Buscar «definitions».
- **ev** · [Stanford Encyclopedia · Evidence](https://plato.stanford.edu/entries/evidence/) · EN · Buscar «hypothesis».
- **model** · [Stanford Encyclopedia · Models in Science](https://plato.stanford.edu/entries/models-science/) · EN · Buscar «idealization».
- **sci** · [Stanford Encyclopedia · Scientific Method](https://plato.stanford.edu/entries/scientific-method/) · EN · Buscar «hypothetico».
- **scient** · [Berkeley · Understanding Science 101](https://undsci.berkeley.edu/understanding-science-101/) · EN · Buscar «how science works».
- **proof** · [Hammack · Book of Proof, 3.ª ed.](https://richardhammack.github.io/BookOfProof/) · EN · Buscar «Direct Proof».
- **mcs** · [MIT · Mathematics for Computer Science, 2018](https://courses.csail.mit.edu/6.042/spring18/mcs.pdf) · EN · Buscar «The Invariant Principle».
- **dmread** · [Levin · Discrete Mathematics, 4.ª ed.](https://discrete.openmathbooks.org/dmoi4/frontmatter.html) · EN · Buscar «Graph Theory».
- **proof2** · [Mathematics in Lean](https://leanprover-community.github.io/mathematics_in_lean/) · EN · Buscar «Sets and Functions».
- **arithes** · [Descartes EDAD · Matemáticas 1.º](https://proyectodescartes.org/EDAD/mat_1eso_cast-LOMLOE.htm) · ES · Buscar «Los números naturales».
- **arith** · [OpenStax en LibreTexts · Prealgebra 2e](https://math.libretexts.org/Bookshelves/PreAlgebra/Prealgebra_2e_%28OpenStax%29) · EN · Buscar «Whole Numbers».
- **bas** · [Math Is Fun · Numbers](https://www.mathsisfun.com/numbers/index.html) · EN · Buscar «Numbers».
- **alges** · [Descartes EDAD · Matemáticas 3.º](https://proyectodescartes.org/EDAD/mat_3eso_cast_LOMLOE.htm) · ES · Buscar «Funciones y gráficas».
- **geo** · [Math Is Fun · Geometry](https://www.mathsisfun.com/geometry/index.html) · EN · Buscar «Angles».
- **prealg** · [Math Is Fun · Trigonometry](https://www.mathsisfun.com/algebra/trigonometry.html) · EN · Buscar «Sine».
- **maths** · [Math Is Fun · Logarithms](https://www.mathsisfun.com/algebra/logarithms.html) · EN · Buscar «logarithm».
- **esc** · [OpenStax · Cálculo 1 en español](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/1-introduccion) · ES · Buscar «Clases básicas de funciones».
- **calx** · [Active Calculus · Una variable](https://activecalculus.org/single/frontmatter.html) · EN · Buscar «Derivative».
- **calc** · [MIT 18.01SC · Single Variable Calculus](https://ocw.mit.edu/courses/18-01sc-single-variable-calculus-fall-2010/) · EN · Buscar «Differentiation».
- **multi** · [MIT 18.02SC · Multivariable Calculus](https://ocw.mit.edu/courses/18-02sc-multivariable-calculus-fall-2010/) · EN · Buscar «Partial Derivatives».
- **laes** · [UTN Buenos Aires · Álgebra y Geometría Analítica](https://aga.frba.utn.edu.ar/) · ES · Buscar «Núcleo e imagen».
- **vla** · [Georgia Tech · Interactive Linear Algebra](https://textbooks.math.gatech.edu/ila/) · EN · Buscar «Row Reduction».
- **lin** · [MIT 18.06SC · Linear Algebra](https://ocw.mit.edu/courses/18-06sc-linear-algebra-fall-2011/) · EN · Buscar «Eigenvalues».
- **opt2** · [Boyd y Vandenberghe · VMLS](https://web.stanford.edu/~boyd/vmls/) · EN · Buscar «Least Squares».
- **rla** · [Lebl · Basic Analysis I y II](https://www.jirka.org/ra/html/ra-3.html) · EN · Buscar «Sequences».
- **cplx** · [Howell y Mathews · Complex Analysis](https://complexanalysis.org/) · EN · Buscar «HTML version».
- **ed** · [Lebl · Differential Equations for Engineers](https://www.jirka.org/diffyqs/html/diffyqs-3.html) · EN · Buscar «Laplace».
- **num** · [Driscoll y Braun · Fundamentals of Numerical Computation](https://fncbook.com/) · EN · Buscar «Krylov methods».
- **numer** · [FNC · Convergence of finite differences](https://fncbook.com/fd-converge/) · EN · Buscar «roundoff».
- **scip** · [SciPy · Guía de usuario](https://docs.scipy.org/doc/scipy/tutorial/index.html) · EN · Buscar «Integration».
- **opt** · [Boyd y Vandenberghe · Convex Optimization](https://web.stanford.edu/~boyd/cvxbook/) · EN · Buscar «Convex Optimization».
- **stan** · [Stanford EE364a · Convex Optimization I](https://web.stanford.edu/class/ee364a/) · EN · Buscar «homework».
- **opt3** · [Google OR-Tools](https://developers.google.com/optimization?hl=es) · ES · Buscar «programación».
- **ss** · [Brown · Viendo la teoría](https://seeing-theory.brown.edu/es.html) · ES · Buscar «Inferencia Bayesiana».
- **stat** · [OpenIntro Statistics](https://www.openintro.org/book/os/) · EN · Buscar «regression».
- **prob** · [Harvard · Statistics 110](https://stat110.hsites.harvard.edu/) · EN · Buscar «probability».
- **prob2** · [Pishro-Nik · Probability, Statistics and Random Processes](https://www.probabilitycourse.com/) · EN · Buscar «sample problems».
- **stn** · [MIT 6.262 · Discrete Stochastic Processes](https://ocw.mit.edu/courses/6-262-discrete-stochastic-processes-spring-2011/pages/course-notes/) · EN · Buscar «Markov».
- **exp** · [NIST/SEMATECH · Design of Experiments](https://www.itl.nist.gov/div898/handbook/pri/pri.htm) · EN · Buscar «Randomized block designs».
- **data** · [Data Carpentry · Spreadsheets](https://datacarpentry.github.io/spreadsheet-ecology-lesson/) · EN · Buscar «Formatting».
- **stats4** · [Wickham et al. · R for Data Science, 2.ª ed.](https://r4ds.hadley.nz/) · EN · Buscar «Data transformation».
- **viz** · [Wilke · Fundamentals of Data Visualization](https://clauswilke.com/dataviz/) · EN · Buscar «uncertainty».
- **science** · [MIT · Computational Thinking](https://computationalthinking.mit.edu/Fall24/) · EN · Buscar «Images».
- **scim** · [Downey · Modeling and Simulation in Python](https://greenteapress.com/wp/modeling-and-simulation-in-python/) · EN · Buscar «simulation».
- **causal** · [Hernán y Robins · Causal Inference, What If](https://miguelhernan.org/whatifbook) · EN · Buscar «causal inference».
- **econom** · [CORE Econ · La economía](https://www.core-econ.org/the-economy/v1/book/es/text/0-3-contents.html) · ES · Buscar «externalidades».
- **met2** · [BIPM · Folleto del SI](https://www.bipm.org/en/publications/si-brochure) · EN · Buscar «SI Brochure».
- **mes** · [JCGM · GUM y VIM](https://www.bipm.org/en/committees/jc/jcgm/publications) · EN · Buscar «uncertainty».
- **met** · [NIST · Uncertainty of Measurement](https://physics.nist.gov/cuu/Uncertainty/) · EN · Buscar «Expanded uncertainty».
- **fq** · [Descartes EDAD · Física y Química 4.º](https://proyectodescartes.org/EDAD/fyq_4eso.htm) · ES · Buscar «Trabajo y energía».
- **ph1** · [OpenStax en LibreTexts · University Physics I](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_I_-_Mechanics_Sound_Oscillations_and_Waves_%28OpenStax%29) · EN · Buscar «Waves».
- **phym** · [MIT 8.01SC · Mecánica clásica](https://ocw.mit.edu/courses/8-01sc-classical-mechanics-fall-2016/) · EN · Buscar «Momentum».
- **free** · [Engineering Statics · Estática](https://engineeringstatics.org/Chapter_01.html) · EN · Buscar «equilibrium».
- **phys3** · [OpenStax en LibreTexts · University Physics II](https://phys.libretexts.org/Bookshelves/University_Physics/University_Physics_%28OpenStax%29/Book%3A_University_Physics_II_-_Thermodynamics_Electricity_and_Magnetism_%28OpenStax%29) · EN · Buscar «Electric Potential».
- **phys2** · [MIT 8.02 · Electricidad y magnetismo](https://ocw.mit.edu/courses/8-02-physics-ii-electricity-and-magnetism-spring-2019/) · EN · Buscar «Magnetic Fields».
- **ther** · [MIT · Thermodynamics and Propulsion](https://web.mit.edu/16.unified/www/FALL/thermodynamics/notes/notes.html) · EN · Buscar «First Law».
- **chem** · [MIT 3.091SC · Química del estado sólido](https://ocw.mit.edu/courses/3-091sc-introduction-to-solid-state-chemistry-fall-2010/) · EN · Buscar «Atomic Models».
- **materials** · [Cambridge · DoITPoMS](https://www.doitpoms.ac.uk/tlplib/index.php) · EN · Buscar «materials».
- **qmn** · [MIT 8.04 · Quantum Physics I](https://ocw.mit.edu/courses/8-04-quantum-physics-i-spring-2016/pages/lecture-notes/) · EN · Buscar «Superpositions».
- **quant** · [IBM · Basics of Quantum Information](https://learning.quantum.ibm.com/course/basics-of-quantum-information) · EN · Buscar «Quantum circuits».
- **elect** · [All About Circuits · Direct Current](https://www.allaboutcircuits.com/textbook/direct-current/) · EN · Buscar «Ohm».
- **analog** · [All About Circuits · Textbook](https://www.allaboutcircuits.com/textbook/) · EN · Buscar «Semiconductors».
- **cirn** · [MIT 6.002 · Circuits and Electronics](https://ocw.mit.edu/courses/6-002-circuits-and-electronics-spring-2007/pages/lecture-notes/) · EN · Buscar «Inside the digital gate».
- **spice** · [Falstad · Circuit Simulator](https://www.falstad.com/circuit/) · EN · Buscar «voltage».
- **ng** · [ngspice · Tutorial inicial](https://ngspice.sourceforge.io/ngspice-tutorial.html) · EN · Buscar «transient».
- **semin** · [MIT 6.012 · Microelectronic Devices](https://ocw.mit.edu/courses/6-012-microelectronic-devices-and-circuits-fall-2009/pages/lecture-notes/) · EN · Buscar «doping».
- **cmos** · [Computation Structures · §6 CMOS](https://computationstructures.org/notes/cmos/notes.html) · EN · Buscar «MOSFET».
- **cl** · [Computation Structures · §7 Combinational Logic](https://computationstructures.org/notes/combinational_logic/notes.html) · EN · Buscar «truth table».
- **sl** · [Computation Structures · §8 Sequential Logic](https://computationstructures.org/notes/sequential_logic/notes.html) · EN · Buscar «clock».
- **nand** · [Nand2Tetris · Laboratorios 1–12](https://www.nand2tetris.org/course) · EN · Buscar «Computer Architecture».
- **nd** · [Nand2Tetris · Proyecto 2](https://www.nand2tetris.org/project02) · EN · Buscar «FullAdder».
- **sg** · [Nand2Tetris · Proyecto 5](https://www.nand2tetris.org/project05) · EN · Buscar «CPU».
- **fpga** · [HDLBits · Colección de problemas](https://hdlbits.01xz.net/wiki/Problem_sets) · EN · Buscar «Finite State Machines».
- **vlsin** · [MIT 6.374 · Integrated Circuits](https://ocw.mit.edu/courses/6-374-analysis-and-design-of-digital-integrated-circuits-fall-2003/pages/lecture-notes/) · EN · Buscar «Propagation Delay».
- **ol** · [OpenLane · Newcomers](https://openlane2.readthedocs.io/en/latest/getting_started/newcomers/index.html) · EN · Buscar «synthesis».
- **asic** · [OpenROAD · Documentación](https://openroad.readthedocs.io/en/latest/) · EN · Buscar «flow».
- **cad** · [KiCad 9 · Guía de inicio, traducción parcial](https://docs.kicad.org/9.0/es/getting_started_in_kicad/getting_started_in_kicad.html) · EN · Buscar «PCB Editor».
- **pwrn** · [MIT 6.622 · Electrónica de potencia](https://ocw.mit.edu/courses/6-622-power-electronics-spring-2023/pages/lecture-notes/) · EN · Buscar «Typed Lecture Notes».
- **fieldn** · [MIT 6.013 · Electromagnetics](https://ocw.mit.edu/courses/6-013-electromagnetics-and-applications-spring-2009/pages/lecture-notes/) · EN · Buscar «Waves in media».
- **cdes** · [UTN · Complejos en forma binómica](https://aga.frba.utn.edu.ar/definicion-y-operaciones-de-numeros-complejos-en-forma-binomica/) · ES · Buscar «complejos».
- **signalsn** · [MIT RES.6-007 · Signals and Systems](https://ocw.mit.edu/courses/res-6-007-signals-and-systems-spring-2011/pages/lecture-notes/) · EN · Buscar «Filtering».
- **dsp2** · [Smith · DSP Guide](https://www.dspguide.com/pdfbook.htm) · EN · Buscar «Convolution».
- **infn** · [MIT 6.441 · Information Theory](https://ocw.mit.edu/courses/6-441-information-theory-spring-2016/pages/lecture-notes/) · EN · Buscar «Entropy».
- **commsn** · [MIT 6.450 · Digital Communications I](https://ocw.mit.edu/courses/6-450-principles-of-digital-communications-i-fall-2006/pages/lecture-notes/) · EN · Buscar «Quantization».
- **control** · [Åström y Murray · Feedback Systems, 2.ª ed.](https://fbsbook.org/) · EN · Buscar «Errata».
- **state** · [Python Control Systems Library](https://python-control.readthedocs.io/en/latest/) · EN · Buscar «Nonlinear Systems».
- **emb2** · [Arduino · Learn](https://docs.arduino.cc/learn/) · EN · Buscar «Servo Motor».
- **emb** · [Zephyr · Introducción](https://docs.zephyrproject.org/latest/introduction/index.html) · EN · Buscar «kernel».
- **frt** · [Zephyr · Scheduling](https://docs.zephyrproject.org/latest/kernel/services/scheduling/index.html) · EN · Buscar «Time Slicing».
- **robot** · [Lynch y Park · Modern Robotics](https://modernrobotics.northwestern.edu/nu-gm-book-resource/) · EN · Buscar «Forward Kinematics».
- **robot2** · [MIT · Underactuated Robotics](https://underactuated.mit.edu/) · EN · Buscar «pendulum».
- **robot3** · [ROS 2 Jazzy · Tutoriales](https://docs.ros.org/en/jazzy/Tutorials.html) · EN · Buscar «nodes».
- **su** · [Canterbury · CS Unplugged](https://www.csunplugged.org/es/topics/) · ES · Buscar «Números binarios».
- **csf** · [Canterbury · Computer Science Field Guide](https://www.csfieldguide.org.nz/en/chapters/) · EN · Buscar «Data Representation».
- **hist** · [Computer History Museum · Cronología](https://www.computerhistory.org/timeline/computers/) · EN · Buscar «computer».
- **cs50** · [Harvard · CS50x](https://cs50.harvard.edu/x/) · EN · Buscar «Week 2 Arrays».
- **py4** · [Michigan · Python para todos](https://es.py4e.com/lessons) · ES · Buscar «funciones».
- **py** · [Python · Tutorial oficial](https://docs.python.org/es/3/tutorial/) · ES · Buscar «estructuras de datos».
- **cst** · [Harvard · CS50P](https://cs50.harvard.edu/python/) · EN · Buscar «Unit Tests».
- **pyt** · [Python Tutor](https://pythontutor.com/) · EN · Buscar «visual».
- **sh** · [Software Carpentry · La terminal de Unix](https://swcarpentry.github.io/shell-novice-es/) · ES · Buscar «Terminal».
- **git** · [Chacon y Straub · Pro Git](https://git-scm.com/book/es/v2) · ES · Buscar «ramificaciones».
- **tools** · [MIT · Missing Semester](https://missing.csail.mit.edu/) · EN · Buscar «command-line».
- **g** · [MIT · Debugging and Profiling](https://missing.csail.mit.edu/2020/debugging-profiling/) · EN · Buscar «profiling».
- **j** · [Project Jupyter · Try Jupyter](https://jupyter.org/try) · EN · Buscar «JupyterLab».
- **htdp** · [How to Design Programs, 2.ª ed.](https://htdp.org/2024-11-6/Book/index.html) · EN · Buscar «design».
- **sicp** · [SICP · Edición comparada](https://sicp.sourceacademy.org/) · EN · Buscar «Abstraction».
- **c2** · [Beej · Guide to C Programming](https://beej.us/guide/bgc/html/split/) · EN · Buscar «Arrays».
- **bc** · [Beej · Capítulo de punteros](https://beej.us/guide/bgc/html/split/pointers.html) · EN · Buscar «Dereferencing».
- **cref** · [cppreference · C](https://en.cppreference.com/w/c.html) · EN · Buscar «language».
- **tr** · [GNU Make · Manual](https://www.gnu.org/software/make/manual/make.html) · EN · Buscar «prerequisites».
- **link** · [GNU Binutils · ld](https://sourceware.org/binutils/docs/ld/) · EN · Buscar «Linker Scripts».
- **rust** · [Rust Book · Ownership](https://doc.rust-lang.org/book/ch04-00-understanding-ownership.html) · EN · Buscar «Ownership».
- **uc** · [Unicode 16 · Core Specification](https://www.unicode.org/versions/Unicode16.0.0/core-spec/chapter-2/) · EN · Buscar «Encoding Forms».
- **cput** · [Computation Structures · Information](https://computationstructures.org/notes/information/notes.html) · EN · Buscar «Digital Abstraction».
- **rv3** · [RISC-V · RV32I v2.1](https://docs.riscv.org/reference/isa/v20260120/unpriv/rv32.html) · EN · Buscar «registers».
- **arch2** · [CMU 15-213 · Computer Systems](https://www.cs.cmu.edu/~213/schedule.html) · EN · Buscar «Machine Programming».
- **spe** · [SPEC CPU 2017 · Overview](https://www.spec.org/cpu2017/Docs/overview.html) · EN · Buscar «SPECspeed».
- **ds3** · [Morin · Open Data Structures](https://opendatastructures.org/ods-python/Contents.html) · EN · Buscar «Hash Tables».
- **bb** · [Morin · B-Trees §14.2](https://opendatastructures.org/ods-python/14_2_B_Trees.html) · EN · Buscar «B-Trees».
- **algon** · [MIT 6.006 · Lecture Notes](https://ocw.mit.edu/courses/6-006-introduction-to-algorithms-spring-2020/pages/lecture-notes/) · EN · Buscar «Hashing».
- **alg2n** · [MIT 6.046J · Design and Analysis](https://ocw.mit.edu/courses/6-046j-design-and-analysis-of-algorithms-spring-2015/pages/lecture-notes/) · EN · Buscar «Convex Hull».
- **jeff** · [Erickson · Algorithms](https://jeffe.cs.illinois.edu/teaching/algorithms/) · EN · Buscar «Dynamic Programming».
- **visu** · [NUS · VisuAlgo](https://visualgo.net/es) · EN · Buscar «Binary Search Tree».
- **an** · [Stanford CS168 · Modern Algorithmic Toolbox](https://web.stanford.edu/class/cs168/) · EN · Buscar «random».
- **theoryn** · [MIT 18.404J · Theory of Computation](https://ocw.mit.edu/courses/18-404j-theory-of-computation-fall-2020/pages/lecture-notes/) · EN · Buscar «Finite Automata».
- **complex** · [Barak · Introduction to Theoretical Computer Science](https://introtcs.org/) · EN · Buscar «computability».
- **fp** · [Cornell · OCaml Programming](https://cs3110.github.io/textbook/cover.html) · EN · Buscar «Higher-Order».
- **plp** · [SWI-Prolog · Primeros pasos](https://www.swi-prolog.org/pldoc/man?section=quickstart) · EN · Buscar «query».
- **pl** · [Krishnamurthi · PLAI](https://plai.org/) · EN · Buscar «Programming Languages».
- **interp** · [Nystrom · Crafting Interpreters](https://craftinginterpreters.com/contents.html) · EN · Buscar «Closures».
- **comp** · [Cornell CS4120 · Compilers](https://www.cs.cornell.edu/courses/cs4120/2023sp/) · EN · Buscar «compilers».
- **llvm** · [LLVM · My First Language Frontend](https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/index.html) · EN · Buscar «Code Generation».
- **formal** · [Software Foundations · Colección](https://softwarefoundations.cis.upenn.edu/) · EN · Buscar «Logical Foundations».
- **pl2** · [Programming Language Foundations in Agda](https://plfa.github.io/) · EN · Buscar «Properties».
- **tlab** · [Learn TLA+](https://learntla.com/) · EN · Buscar «Conceptual Overview».
- **os** · [Wisconsin · OSTEP](https://pages.cs.wisc.edu/~remzi/OSTEP/) · EN · Buscar «Paging».
- **os2** · [OSTEP · Homework](https://pages.cs.wisc.edu/~remzi/OSTEP/Homework/homework.html) · EN · Buscar «scheduling».
- **xv6** · [MIT 6.1810 · Calendario 2024](https://pdos.csail.mit.edu/6.1810/2024/schedule.html) · EN · Buscar «page tables».
- **h94** · [Linux · intro(2)](https://man7.org/linux/man-pages/man2/intro.2.html) · EN · Buscar «system calls».
- **h91** · [Linux · fork(2)](https://man7.org/linux/man-pages/man2/fork.2.html) · EN · Buscar «descriptors».
- **h93** · [Linux · pthreads(7)](https://man7.org/linux/man-pages/man7/pthreads.7.html) · EN · Buscar «threads».
- **conc** · [Downey · The Little Book of Semaphores](https://greenteapress.com/wp/semaphores/) · EN · Buscar «synchronization».
- **network** · [Bonaventure · Computer Networking, 3.ª ed.](https://beta.computer-networking.info/syllabus/default/index.html) · EN · Buscar «routing».
- **nw** · [Kurose y Ross · Interactive Problems](https://gaia.cs.umass.edu/kurose_ross/interactive/) · EN · Buscar «DNS».
- **sock2** · [Beej · Guide to Network Programming](https://beej.us/guide/bgnet/html/split/) · EN · Buscar «Sockets».
- **bs** · [Beej · System Calls or Bust, §5](https://beej.us/guide/bgnet/html/split/system-calls-or-bust.html) · EN · Buscar «listen».
- **tcp** · [IETF · RFC 9293](https://www.rfc-editor.org/rfc/rfc9293) · EN · Buscar «Sequence Numbers».
- **http** · [IETF · RFC 9110](https://www.rfc-editor.org/rfc/rfc9110) · EN · Buscar «Idempotent Methods».
- **dns** · [IETF · RFC 1034](https://www.rfc-editor.org/rfc/rfc1034.html) · EN · Buscar «Resolvers».
- **rfc** · [IETF · RFC 8200](https://www.rfc-editor.org/rfc/rfc8200.html) · EN · Buscar «IPv6 Header Format».
- **netlab** · [Stanford CS144 · Redes](https://cs144.github.io/) · EN · Buscar «network».
- **dist2** · [Cambridge · Distributed Systems](https://www.cl.cam.ac.uk/teaching/2122/ConcDisSys/dist-sys-notes.pdf) · EN · Buscar «logical clocks».
- **d3** · [MIT 6.5840 · Calendario de distribuidos](https://pdos.csail.mit.edu/6.824/schedule.html) · EN · Buscar «Raft».
- **hpc** · [LLNL · Introduction to Parallel Computing](https://hpc.llnl.gov/documentation/tutorials/introduction-parallel-computing-tutorial) · EN · Buscar «Amdahl».
- **parallel** · [Stanford CS149 · Parallel Computing](https://gfxcourses.stanford.edu/cs149/fall23/) · EN · Buscar «parallel».
- **openmp** · [LLNL · OpenMP](https://hpc-tutorials.llnl.gov/openmp/) · EN · Buscar «OpenMP».
- **gpu** · [NVIDIA · CUDA Programming Guide](https://docs.nvidia.com/cuda/cuda-programming-guide/) · EN · Buscar «programming model».
- **h96** · [PostgreSQL · Tutorial SQL](https://www.postgresql.org/docs/current/tutorial-sql.html) · EN · Buscar «Joins».
- **pp** · [PostgreSQL · Definición de datos](https://www.postgresql.org/docs/current/ddl.html) · EN · Buscar «Constraints».
- **sql2** · [PostgreSQL · Control de concurrencia](https://www.postgresql.org/docs/current/mvcc.html) · EN · Buscar «Transaction Isolation».
- **db1** · [CMU 15-445 · Database Systems, 2024](https://15445.courses.cs.cmu.edu/fall2024/schedule.html) · EN · Buscar «Indexes».
- **dbc** · [SQLite · Architecture](https://www.sqlite.org/arch.html) · EN · Buscar «Pager».
- **nosql** · [MongoDB · Data Modeling](https://www.mongodb.com/docs/manual/data-modeling/) · EN · Buscar «embedding».
- **dwh** · [Kimball Group · Modelado dimensional](https://www.kimballgroup.com/data-warehouse-business-intelligence-resources/kimball-techniques/dimensional-modeling-techniques/) · EN · Buscar «Grain».
- **beam** · [Apache Beam · Basics](https://beam.apache.org/documentation/basics/) · EN · Buscar «window».
- **bdat** · [Apache Spark · Quick Start](https://spark.apache.org/docs/latest/quick-start.html) · EN · Buscar «DataFrame».
- **bd** · [Stanford CS246 · Mining Massive Data Sets](https://cs246.stanford.edu/) · EN · Buscar «recommender».
- **p24** · [NIST · TREC](https://trec.nist.gov/) · EN · Buscar «retrieval».
- **p26** · [Sentence Transformers · Retrieve and Re-Rank](https://www.sbert.net/examples/sentence_transformer/applications/retrieve_rerank/README.html) · EN · Buscar «Cross-Encoder».
- **soft** · [MIT 6.031 · Software Construction](https://web.mit.edu/6.031/www/sp22/) · EN · Buscar «specifications».
- **soft2** · [Software Engineering at Google](https://abseil.io/resources/swe-book/html/toc.html) · EN · Buscar «Code Review».
- **arch** · [The Architecture of Open Source Applications](https://aosabook.org/en/) · EN · Buscar «Architecture».
- **arc2** · [Fowler · Software Architecture Guide](https://martinfowler.com/architecture/) · EN · Buscar «microservices».
- **test** · [pytest · How-to guides](https://docs.pytest.org/en/stable/how-to/index.html) · EN · Buscar «fixtures».
- **test2** · [Hypothesis · Property-based testing](https://hypothesis.readthedocs.io/en/latest/) · EN · Buscar «property».
- **ci** · [GitHub Actions · Inicio rápido](https://docs.github.com/es/actions/get-started/quickstart) · ES · Buscar «flujo de trabajo».
- **oss** · [Open Source Guides](https://opensource.guide/es/) · ES · Buscar «comunidad».
- **sre2** · [Google · Site Reliability Engineering](https://sre.google/sre-book/table-of-contents/) · EN · Buscar «Service Level Objectives».
- **sre3** · [Google · The Site Reliability Workbook](https://sre.google/workbook/table-of-contents/) · EN · Buscar «SLO».
- **cloud** · [Kubernetes · Conceptos](https://kubernetes.io/es/docs/concepts/) · ES · Buscar «Pods».
- **cost** · [FinOps Foundation · Framework](https://www.finops.org/framework/) · EN · Buscar «allocation».
- **earth** · [Green Software Foundation · SCI](https://sci.greensoftware.foundation/) · EN · Buscar «functional unit».
- **web** · [MDN · Aprende desarrollo web](https://developer.mozilla.org/es/docs/Learn_web_development) · ES · Buscar «HTML».
- **css** · [Universidad de Helsinki · Full Stack Open](https://fullstackopen.com/es/) · ES · Buscar «JavaScript».
- **ux** · [Stanford CS147 · Diseño centrado en personas](https://hci.stanford.edu/courses/cs147/2024/au/) · EN · Buscar «design project».
- **ux3** · [GOV.UK · User Research](https://www.gov.uk/service-manual/user-research) · EN · Buscar «usability».
- **w** · [W3C WAI · Introducción a la accesibilidad](https://www.w3.org/WAI/fundamentals/accessibility-intro/es) · ES · Buscar «discapacidad».
- **wcag** · [W3C · WCAG 2.2](https://www.w3.org/TR/WCAG22/) · EN · Buscar «Focus Not Obscured».
- **ax** · [W3C WAI · Tutorials](https://www.w3.org/WAI/tutorials/) · EN · Buscar «Forms».
- **ar** · [Android Basics with Compose](https://developer.android.com/courses/android-basics-compose/course?hl=es-419) · ES · Buscar «Kotlin».
- **webg** · [Godot · Tu primer juego 2D](https://docs.godotengine.org/es/stable/getting_started/first_2d_game/index.html) · ES · Buscar «jugador».
- **webxr** · [MDN · WebXR Device API](https://developer.mozilla.org/en-US/docs/Web/API/WebXR_Device_API) · EN · Buscar «XRSession».
- **see** · [SEBoK · Ingeniería de sistemas](https://sebokwiki.org/wiki/Guide_to_the_Systems_Engineering_Body_of_Knowledge_%28SEBoK%29) · EN · Buscar «Systems Engineering».
- **ns4** · [NASA · Systems Engineering Handbook, §4](https://www.nasa.gov/reference/4-0-system-design-processes/) · EN · Buscar «Logical Decomposition».
- **ns5** · [NASA · Systems Engineering Handbook, §5](https://www.nasa.gov/reference/5-0-product-realization/) · EN · Buscar «Product Validation».
- **ns6** · [NASA · Systems Engineering Handbook, §6](https://www.nasa.gov/reference/6-0-crosscutting-technical-management/) · EN · Buscar «Decision Analysis».
- **nspe** · [NSPE · Código de ética para ingeniería](https://www.nspe.org/resources/ethics/code-ethics) · EN · Buscar «Code of Ethics for Engineers».
- **eth2** · [IETF · RFC 8890](https://www.rfc-editor.org/rfc/rfc8890.html) · EN · Buscar «end users».
- **eths** · [UNESCO · Ética de la inteligencia artificial](https://www.unesco.org/es/artificial-intelligence/recommendation-ethics) · ES · Buscar «derechos humanos».
- **ccby** · [Creative Commons · Tipos de licencia](https://creativecommons.org/share-your-work/cclicenses/) · EN · Buscar «BY-NC».
- **priv2** · [AEPD · Privacidad desde el diseño](https://www.aepd.es/guias/guia-privacidad-desde-diseno.pdf) · ES · Buscar «minimizar».
- **priv** · [NIST · Privacy Framework](https://www.nist.gov/privacy-framework) · EN · Buscar «Privacy Framework».
- **dmz** · [NIST · Cybersecurity Framework](https://www.nist.gov/cyberframework) · EN · Buscar «CSF».
- **ssdf** · [NIST SP 800-218 · SSDF 1.1](https://nvlpubs.nist.gov/nistpubs/SpecialPublications/NIST.SP.800-218.pdf) · EN · Buscar «Prepare the Organization».
- **sec** · [OWASP · ASVS](https://owasp.org/www-project-application-security-verification-standard/) · EN · Buscar «Verification».
- **threat** · [OWASP · Threat Modeling](https://owasp.org/www-community/Threat_Modeling) · EN · Buscar «modeling».
- **safe** · [OWASP · Authorization](https://cheatsheetseries.owasp.org/cheatsheets/Authorization_Cheat_Sheet.html) · EN · Buscar «Least Privilege».
- **tls** · [Python · ssl](https://docs.python.org/3/library/ssl.html) · EN · Buscar «create_default_context».
- **evd** · [IETF · RFC 3227, histórico](https://www.rfc-editor.org/rfc/rfc3227.html) · EN · Buscar «chain of custody».
- **aim** · [NIST · AI RMF](https://www.nist.gov/itl/ai-risk-management-framework) · EN · Buscar «Risk Management Framework».
- **ia** · [Berkeley · CS188 Textbook](https://inst.eecs.berkeley.edu/~cs188/textbook/) · EN · Buscar «Minimax».
- **ml** · [James et al. · ISL](https://www.statlearning.com/) · EN · Buscar «classification».
- **ml3** · [Google · Curso intensivo de aprendizaje automático](https://developers.google.com/machine-learning/crash-course?hl=es) · ES · Buscar «regresión».
- **stats5** · [scikit-learn · Common Pitfalls](https://scikit-learn.org/stable/common_pitfalls.html) · EN · Buscar «Data leakage».
- **mlops** · [Google · Reglas del aprendizaje automático](https://developers.google.com/machine-learning/guides/rules-of-ml?hl=es) · ES · Buscar «métrica».
- **dl** · [Dive into Deep Learning](https://d2l.ai/) · EN · Buscar «Multilayer Perceptrons».
- **aln** · [D2L · Transformer](https://d2l.ai/chapter_attention-mechanisms-and-transformers/transformer.html) · EN · Buscar «attention».
- **nlp** · [Jurafsky y Martin · Speech and Language Processing](https://web.stanford.edu/~jurafsky/slp3/) · EN · Buscar «token».
- **transform** · [Hugging Face · Curso de modelos de lenguaje](https://huggingface.co/learn/llm-course/es/chapter1/1) · ES · Buscar «Transformers».
- **llm** · [Stanford CS336 · Language Modeling from Scratch, 2025](https://stanford-cs336.github.io/spring2025/) · EN · Buscar «tokenization».
- **rl** · [CMU 10-703 · Deep Reinforcement Learning](https://www.andrew.cmu.edu/course/10-703/) · EN · Buscar «policy».
- **mlsys** · [ML Systems · Libro de ingeniería](https://mlsysbook.ai/) · EN · Buscar «machine learning systems».
- **vision** · [MIT · Foundations of Computer Vision](https://visionbook.mit.edu/) · EN · Buscar «camera».
- **cv** · [Stanford CS231n · Visión](https://cs231n.stanford.edu/) · EN · Buscar «convolutional».
- **img** · [scikit-image · Ejemplos](https://scikit-image.org/docs/stable/auto_examples/index.html) · EN · Buscar «segmentation».
- **gfx** · [Shirley et al. · Ray Tracing in One Weekend](https://raytracing.github.io/) · EN · Buscar «Ray Tracing in One Weekend».
- **render** · [Pharr, Jakob y Humphreys · PBRT 4](https://pbr-book.org/4ed/contents) · EN · Buscar «Light Transport».
- **read** · [Keshav · How to Read a Paper](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf) · EN · Buscar «first pass».
- **lang** · [Google · Technical Writing One](https://developers.google.com/tech-writing/one) · EN · Buscar «audience».
- **bib** · [Zotero · The Basics](https://www.zotero.org/support/quick_start_guide) · EN · Buscar «collections».
- **op** · [OpenAlex · Guía de uso](https://docs.openalex.org/) · EN · Buscar «Quickstart».
- **prisma** · [PRISMA 2020 · Checklist](https://www.prisma-statement.org/prisma-2020-checklist) · EN · Buscar «expanded checklist».
- **ret** · [Center for Open Science · Prerregistro](https://www.cos.io/initiatives/prereg) · EN · Buscar «preregister».
- **ae** · [National Academies · Reproducibility and Replicability](https://www.nationalacademies.org/read/25303/chapter/2) · EN · Buscar «replicability».
- **tt** · [The Turing Way · Reproducible Research](https://book.the-turing-way.org/reproducible-research/reproducible-research/) · EN · Buscar «Reproducible Research with Make».
- **fair** · [GO FAIR · FAIR Principles](https://www.go-fair.org/fair-principles/) · EN · Buscar «Findable».
- **art** · [USENIX OSDI 2024 · Artifact Evaluation](https://www.usenix.org/conference/osdi24/call-for-artifacts) · EN · Buscar «artifacts».
- **mlrep** · [NeurIPS · Paper Checklist](https://neurips.cc/public/guides/PaperChecklist) · EN · Buscar «limitations».
- **zen2** · [Zenodo · Create new upload](https://help.zenodo.org/docs/deposit/create-new-upload/) · EN · Buscar «Fill in metadata».
- **taxa** · [arXiv · Taxonomía oficial](https://arxiv.org/category_taxonomy) · EN · Buscar «Hardware Architecture».
- **moda** · [arXiv · Moderación](https://info.arxiv.org/help/moderation/index.html) · EN · Buscar «peer-review process».
- **arga** · [arXiv · Identificadores](https://info.arxiv.org/help/arxiv_identifier.html) · EN · Buscar «version».
- **verst** · [arXiv · Version Availability](https://info.arxiv.org/help/versions.html) · EN · Buscar «versions».
- **api** · [arXiv · API User’s Manual](https://info.arxiv.org/help/api/user-manual.html) · EN · Buscar «search_query».
- **p29** · [PMLR · Actas de aprendizaje automático](https://proceedings.mlr.press/) · EN · Buscar «Proceedings».
- **p31** · [Schloss Dagstuhl · DROPS](https://drops.dagstuhl.de/) · EN · Buscar «LIPIcs».
- **p32** · [Proceedings of the VLDB Endowment](https://www.vldb.org/pvldb/) · EN · Buscar «VLDB».
- **p34** · [CVF · Actas abiertas de visión](https://openaccess.thecvf.com/menu) · EN · Buscar «CVPR».
- **p35** · [USENIX · Publicaciones](https://www.usenix.org/publications/proceedings) · EN · Buscar «USENIX».
- **p37** · [Theory of Computing · Revista abierta](https://theoryofcomputing.org/) · EN · Buscar «journal».
- **review** · [OpenReview · Foros y sedes](https://openreview.net/) · EN · Buscar «Venues».
- **p4** · [Lamport · Time, Clocks, and the Ordering of Events](https://www.microsoft.com/en-us/research/publication/time-clocks-ordering-events-distributed-system/) · EN · Buscar «ordering».
- **p1** · [Ongaro y Ousterhout · Raft, versión extendida](https://raft.github.io/raft.pdf) · EN · Buscar «Leader election».
- **p16** · [USENIX ATC 2014 · Raft](https://www.usenix.org/conference/atc14/technical-sessions/presentation/ongaro) · EN · Buscar «Ongaro».
- **p2** · [Dean y Ghemawat · MapReduce](https://research.google/pubs/mapreduce-simplified-data-processing-on-large-clusters/) · EN · Buscar «MapReduce».
- **p6** · [Dean y Barroso · The Tail at Scale](https://research.google/pubs/the-tail-at-scale/) · EN · Buscar «latency».
- **p19** · [Corbett et al. · Spanner](https://research.google/pubs/spanner-googles-globally-distributed-database/) · EN · Buscar «distributed».
- **p23** · [Stonebraker et al. · C-Store](https://web.stanford.edu/class/cs345d-01/rl/cstore.pdf) · EN · Buscar «column».
- **p13** · [USENIX OSDI 2022 · XRP](https://www.usenix.org/conference/osdi22/presentation/zhong) · EN · Buscar «storage».
- **p7** · [USENIX OSDI 2018 · Ray](https://www.usenix.org/conference/osdi18/presentation/moritz) · EN · Buscar «Ray».
- **p21** · [Harris et al. · Array programming with NumPy](https://doi.org/10.1038/s41586-020-2649-2) · EN · Buscar «NumPy».
- **p12** · [Sculley et al. · Hidden Technical Debt in ML Systems](https://research.google/pubs/hidden-technical-debt-in-machine-learning-systems/) · EN · Buscar «technical debt».
- **p9** · [NeurIPS 2017 · Attention Is All You Need](https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html) · EN · Buscar «attention».
- **p11** · [CVPR 2016 · Deep Residual Learning](https://openaccess.thecvf.com/content_cvpr_2016/html/He_Deep_Residual_Learning_CVPR_2016_paper.html) · EN · Buscar «residual».
- **pml2** · [ICML 2019 · EfficientNet](https://proceedings.mlr.press/v97/tan19a.html) · EN · Buscar «EfficientNet».
- **pml3** · [ICML 2021 · CLIP](https://proceedings.mlr.press/v139/radford21a.html) · EN · Buscar «natural language».
- **pml4** · [ICML 2018 · Aprendizaje distribuido robusto](https://proceedings.mlr.press/v80/yin18a.html) · EN · Buscar «Distributed Learning».
- **pml6** · [NeurIPS 2020 · Retrieval-Augmented Generation](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html) · EN · Buscar «Retrieval».
- **pml7** · [LIGO · GW150914, divulgación de la colaboración](https://www.ligo.org/science/Publication-GW150914/) · EN · Buscar «gravitational waves».
- **cal3** · [OpenStax · Cálculo 1, capítulo 2](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/2-introduccion) · ES · Buscar «El límite de una función».
- **cal4** · [OpenStax · Cálculo 1, capítulo 3](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/3-introduccion) · ES · Buscar «Definir la derivada».
- **cal5** · [OpenStax · Cálculo 1, capítulo 5](https://openstax.org/books/c%C3%A1lculo-volumen-1/pages/5-introduccion) · ES · Buscar «La integral definida».
- **mathat** · [Math Is Fun · Círculo unitario](https://www.mathsisfun.com/geometry/unit-circle.html) · EN · Buscar «radians».
- **alg4** · [Princeton · BinarySearch.java](https://algs4.cs.princeton.edu/11model/BinarySearch.java.html) · EN · Buscar «sorted».
- **aspect** · [Eclipse · Getting Started with AspectJ](https://eclipse.dev/aspectj/doc/latest/progguide/gettingstarted.html) · EN · Buscar «Pointcuts».
- **flow** · [Cornell · Dataflow analysis](https://www.cs.cornell.edu/courses/cs4120/2023sp/notes/dataflow/) · EN · Buscar «Control flow graphs».
- **prolog** · [The Power of Prolog](https://www.metalevel.at/prolog) · EN · Buscar «Prolog».
- **aimab** · [Poole y Mackworth · Artificial Intelligence, 3.ª ed.](https://artint.info/3e/html/ArtInt3e.html) · EN · Buscar «Deterministic Planning».
- **kern** · [Linux · Control Group v2](https://docs.kernel.org/admin-guide/cgroup-v2.html) · EN · Buscar «CPU».
- **kern2** · [Linux · Filesystems](https://docs.kernel.org/filesystems/index.html) · EN · Buscar «VFS».
- **tok** · [PostgreSQL · Privileges](https://www.postgresql.org/docs/current/ddl-priv.html) · EN · Buscar «grant».
- **tg** · [PostgreSQL · Row Security Policies](https://www.postgresql.org/docs/current/ddl-rowsecurity.html) · EN · Buscar «policy».
- **tls2** · [OWASP · Key Management](https://cheatsheetseries.owasp.org/cheatsheets/Key_Management_Cheat_Sheet.html) · EN · Buscar «Key Storage».
- **network2** · [IETF · RFC 9000](https://www.rfc-editor.org/rfc/rfc9000.html) · EN · Buscar «Connection Migration».
- **radio** · [ns-3 · Tutorial](https://www.nsnam.org/docs/tutorial/html/) · EN · Buscar «wireless».
- **mr** · [W3C · XR Accessibility User Requirements](https://www.w3.org/TR/xaur/) · EN · Buscar «accessibility».
- **ea1** · [IEA · Energy and AI](https://www.iea.org/reports/energy-and-ai) · EN · Buscar «electricity».
- **lca** · [EPA · Electronics Donation and Recycling](https://www.epa.gov/recycle/electronics-donation-and-recycling) · EN · Buscar «electronics».

## Puntos por ampliar frente a CS2023

Usa las páginas del PDF de la sección 3.1, clave cb. Los 134 vínculos restantes del cruce también necesitan evaluación pedagógica.
- [AL-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=33) → T6 · Estudiar el coste social de priorizar una métrica al asignar recursos escasos.
- [AR-Heterogeneity](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=45) → 34 · Modelar comunicación CPU, acelerador y memoria compartida.
- [AR-Security](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=45) → 26 · Documentar garantías de aislamiento y controles de privilegio de una arquitectura.
- [AR-Quantum](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=46) → 3H · Incorporar arquitectura física, conectividad y límites de escalado de qubits.
- [DM-Unstructured](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=60) → 2Q · Contrastar documentos, texto libre y datos semiestructurados en una misma búsqueda.
- [FPL-Scripting](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=72) → 1H · Probar funciones de shell y manejo de errores de un guion.
- [FPL-Constructs](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=82) → 2G · Contrastar evaluación perezosa, iteradores y continuaciones.
- [FPL-Pragmatics](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=82) → 28 · Medir consecuencias del modelo de ejecución al elegir lenguaje.
- [FPL-Design](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=84) → 28 · Justificar la coherencia y ergonomía de un minilenguaje.
- [FPL-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=85) → 2J · Evaluar mantenibilidad, inclusión y portabilidad al elegir lenguaje.
- [GIT-Modeling](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=96) → 2E · Añadir curvas, superficies y edición de mallas.
- [GIT-Animation](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=98) → 2M · Comparar interpolación temporal, esqueletos y simulación física.
- [GIT-Physical](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=102) → 3D · Validar la interacción sensor, controlador y respuesta física con medidas.
- [GIT-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=103) → T3 · Examinar consentimiento, atribución y procedencia de imágenes sintéticas.
- [NC-SingleHop](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=138) → 3F · Probar en papel arbitraje de medio y retransmisión de enlace.
- [NC-Security](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=138) → 2C · Comparar autenticación de servicio y control de acceso de red con datos ficticios.
- [NC-Mobility](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=139) → T5 · Modelar desplazamiento entre puntos de acceso y continuidad de sesión.
- [NC-Emerging](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=139) → T5 · Seleccionar una RFC reciente y contrastarla con el modelo clásico.
- [OS-Advanced-Files](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=150) → 27 · Incorporar réplicas, instantáneas y semántica de sistemas de archivos distribuidos.
- [OS-Virtualization](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=151) → 27 · Distinguir hipervisor, contenedor y aislamiento de recursos en un diagrama de ejecución.
- [OS-Faults](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=152) → 27 · Delimitar el modelo de fallos y mecanismos de recuperación del núcleo.
- [OS-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=153) → 2J · Analizar equidad de planificación y accesibilidad de servicios del sistema.
- [SDF-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=171) → 1K · Evaluar atribución de código, mantenibilidad y uso responsable de asistentes.
- [SEC-Crypto](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=198) → T4 · Añadir garantías de confidencialidad e integridad y gestión de claves mediante bibliotecas establecidas.
- [SEC-Forensics](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=200) → 2P · Contrastar custodia y admisibilidad con normativa local y revisión profesional.
- [SEP-Security](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=222) → 2P · Revisar obligaciones de notificación y límites jurídicos en la jurisdicción del estudiante.
- [SPD-Common](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=240) → 2M · Construir una matriz de restricciones por plataforma, accesibilidad y hardware.
- [SPD-SEP](https://csed.acm.org/wp-content/uploads/2024/04/3.1-Body-of-Knowledge-1.pdf#page=247) → T3 · Valorar permisos, impacto de sensores y bienestar en cada plataforma por separado.

# Del problema al artículo

## Estrategia de búsqueda

1. **Pregunta primero.** Ejemplo para la plataforma: «¿Mejora la recuperación de fichas de matemáticas cuando el estudiante formula la duda en lenguaje cotidiano?». Define corpus, consulta, comparación y métricas antes de elegir un modelo.
2. **Construye el vocabulario.** Entra por 3I y 36. Usa el texto de Stanford, el tutorial de recuperación y reordenación y las tareas TREC para diferenciar recuperación de generación. Escribe términos en español e inglés.
3. **Busca en arXiv.** Revisa [taxonomía](https://arxiv.org/category_taxonomy), [búsqueda avanzada](https://arxiv.org/search/advanced) y [manual de la API](https://info.arxiv.org/help/api/user-manual.html). Las expresiones del CSV usan sintaxis de API y son propuestas por ejecutar. Los enlaces de listas recientes son dinámicos y no se verificaron uno por uno. Separa categoría primaria de categorías cruzadas y comprueba los códigos que sean alias.
4. **Traza la literatura.** Lee un trabajo fundacional, otro que cambie un supuesto y una evaluación crítica o reproducción. Busca trabajos anteriores en la bibliografía y posteriores mediante OpenAlex. Para una revisión actual incluye un corte temporal reciente, documenta la fecha y conserva consultas con resultados negativos. El corpus del atlas es una selección pedagógica histórica, sin pretensión de cubrir las novedades del mes.
5. **Verifica identidad.** Guarda el identificador base para deduplicar y el sufijo vN para las afirmaciones. Comprueba título, autores, historial, enmiendas, editorial, evento y DOI. El DOI de depósito de arXiv no prueba publicación en una revista. La [moderación de arXiv](https://info.arxiv.org/help/moderation/index.html) no equivale al arbitraje científico. Una publicación puede diferir de la versión depositada.
6. **Lee en tres pasadas.** Usa [Keshav](https://web.stanford.edu/class/ee384m/Handouts/HowtoReadPaper.pdf). Primero pregunta, contribución y límites. Luego datos, ecuaciones y figuras. Finalmente reconstruye la prueba o el experimento y busca el supuesto más frágil. Solo después redacta una lección.
7. **Intenta refutar tu interpretación.** Controla los datos, presupuesto y métrica de comparación. Reproduce una cantidad pequeña y documenta desviaciones. Una réplica de juguete enseña el mecanismo, no valida una cifra a escala industrial.

## Tres seminarios listos para dirigir

| Pregunta | Lectura en orden | Producto y criterio |
|---|---|---|
| ¿Puede un modelo hacer el trabajo de un índice? | 1B → §14.2 de Morin → 29 y 2D → 1712.01208v3, pp. 3–5 y §3.4 → 33 | Sobre claves ordenadas uniformes y sesgadas, compara búsqueda exacta y predicción más corrección local. Exige igualdad de respuestas, compara error de posición, memoria y tiempo. Reporta actualizaciones y casos adversos de distribución. |
| ¿Cuándo acelera el hardware una misma operación? | 26 y 34 → 1704.04760v1, tabla 2 → 35 y 36 → 1706.03762v7, §3.2 → 2205.14135v2, algoritmos 0 y 1 | Cuenta operaciones y transferencias para tamaños pequeños. Compara resultados dentro de una tolerancia explícita. Distingue cota teórica de tiempo medido. |
| ¿Por qué falla una respuesta con documentos disponibles? | 2I → 1803.09010v8 → 3I → 2004.04906v3 → 36 → 2005.11401v4 | Fija veinte consultas originales y separa desarrollo y prueba. Contrasta recuperación léxica, densa y evidencia ideal. Separa falta de fuente, fuente mal elegida y cita no respaldada. Ese tamaño demuestra el método, no la generalización. |

## Plantilla de evidencia para Claude

Por afirmación registra pregunta, autores, arXiv con versión, publicación y enlace independiente si consta, sección y página, método, datos o hipótesis, comparador, unidad, resultado observado, limitaciones, contraevidencia, estado de réplica y fecha. Si el trabajo es teórico sustituye los campos empíricos por enunciado exacto, premisas, lemas y paso que no has podido reconstruir. Clasifica el apoyo como metadatos, resumen, pasaje, lectura completa o reproducción.

## Corpus anotado

Las preguntas y ejercicios son propuestas de estudio. En las fichas con pasaje se comprobó la página indicada del PDF de esa versión. En el resto se consultaron fichas y resúmenes. El primer nombre identifica al primer autor o colaboración, no la autoría completa.

### Datos y sociedad

#### [Datasheets for Datasets](https://arxiv.org/abs/1803.09010v8)

1803.09010v8 · Primer autor o colaboración · Timnit Gebru  
Áreas · cs.DB, cs.AI, cs.LG  
Revisar antes · 2I Ciencia de datos reproducible, 2J Sociedad, ética, derecho y economía

¿Qué debería revelar la ficha de un conjunto de datos para que otro equipo decida no usarlo? Diseña una ficha de un CSV público.

[PDF p. 4 · §3.1, motivación de un conjunto de datos](https://arxiv.org/pdf/1803.09010v8#page=4)  
Separa el propósito declarado de los usos posibles que los autores no evaluaron. Añade quién mantendrá los datos usando §3.7.

Publicación no comprobada.

#### [Model Cards for Model Reporting](https://arxiv.org/abs/1810.03993v2)

1810.03993v2 · Primer autor o colaboración · Margaret Mitchell  
Áreas · cs.LG, cs.AI  
Revisar antes · 2D Inteligencia artificial y aprendizaje, 2J Sociedad, ética, derecho y economía

¿En qué poblaciones fallaría un modelo con una buena métrica agregada? Redacta una ficha con usos excluidos.

Publicación no comprobada.

#### [Green AI](https://arxiv.org/abs/1907.10597v3)

1907.10597v3 · Primer autor o colaboración · Roy Schwartz  
Áreas · cs.CY, cs.CL, cs.CV, cs.LG, stat.ME  
Revisar antes · 2N Arquitectura de software, equipo y sostenibilidad, 2D Inteligencia artificial y aprendizaje

¿Cómo cambia una comparación si además de calidad registras tiempo y energía? Reordena tres resultados hipotéticos.

Publicación no comprobada.

#### [On the Opportunities and Risks of Foundation Models](https://arxiv.org/abs/2108.07258v3)

2108.07258v3 · Primer autor o colaboración · Rishi Bommasani  
Áreas · cs.LG, cs.AI, cs.CY  
Revisar antes · 2J Sociedad, ética, derecho y economía, 35 Optimización y aprendizaje profundo

Separa tres capacidades medidas de tres proyecciones sociales. Anota qué habría que contrastar hoy.

Publicación no comprobada.

### Matemática y experimentación

#### [D-optimal Factorial Designs under Generalized Linear Models](https://arxiv.org/abs/1301.3581v2)

1301.3581v2 · Primer autor o colaboración · Jie Yang  
Áreas · math.ST  
Revisar antes · 22 Estadística inferencial, 2U Optimización e investigación de operaciones

¿Por qué importa la familia de respuesta al diseñar un experimento? Compara diseños para una respuesta binaria y una continua.

Publicación no comprobada.

#### [Finding structure with randomness: Probabilistic algorithms for constructing approximate matrix decompositions](https://arxiv.org/abs/0909.4061v2)

0909.4061v2 · Primer autor o colaboración · Nathan Halko  
Áreas · math.NA, math.PR  
Revisar antes · 21 Álgebra lineal y cálculo multivariable, 22 Estadística inferencial, 23 Computación científica

¿Qué ahorra proyectar antes de factorizar? Compara error y tiempo de una aproximación de rango bajo con SVD exacta.

[PDF p. 6 · Esquema de construcción de una base aleatoria](https://arxiv.org/pdf/0909.4061v2#page=6)  
Identifica las dimensiones de la matriz de prueba, del producto y de la base ortonormal. Calcula el residuo de proyección en una matriz pequeña.

Publicación no comprobada.

#### [Achieving Competitiveness in Online Problems](https://arxiv.org/abs/2001.03015v1)

2001.03015v1 · Primer autor o colaboración · Mustafa Safa Ozdayi  
Áreas · cs.DS  
Revisar antes · 24 Diseño de algoritmos, 3A Algoritmos y complejidad avanzada

¿Qué información conoce un algoritmo en línea? Construye una secuencia diminuta y compárala con el óptimo que conoce el futuro.

Publicación no comprobada.

#### [Uncertainty Quantification of Tunable Elastic Metamaterials using Polynomial Chaos](https://arxiv.org/abs/1909.07883v1)

1909.07883v1 · Primer autor o colaboración · H. Al Ba'ba'a  
Áreas · physics.app-ph  
Revisar antes · 2V Mecánica, termodinámica y materiales, 23 Computación científica, 22 Estadística inferencial

¿Qué parámetros físicos inciertos alteran más la respuesta? Dibuja entrada, simulador y salida de interés.

Publicación no comprobada.

### Física, señales y control

#### [Observation of Gravitational Waves from a Binary Black Hole Merger](https://arxiv.org/abs/1602.03837v1)

1602.03837v1 · Primer autor o colaboración · LIGO Scientific Collaboration  
Áreas · gr-qc, astro-ph.HE  
Revisar antes · 2Y Señales y procesamiento digital, 22 Estadística inferencial

Distingue observación instrumental, inferencia estadística y modelo físico. ¿Qué aporta contrastar dos detectores?

[PDF p. 2 · Figura 1, señal de GW150914 en dos detectores](https://arxiv.org/pdf/1602.03837v1#page=2)  
Separa lo observado de la forma de onda ajustada y de los residuos. La figura por sí sola no cuantifica la significancia.

Divulgación relacionada · [LIGO · GW150914, divulgación de la colaboración](https://www.ligo.org/science/Publication-GW150914/).

#### [Quantum Computing in the NISQ era and beyond](https://arxiv.org/abs/1801.00862v3)

1801.00862v3 · Primer autor o colaboración · John Preskill  
Áreas · quant-ph, cond-mat.str-el  
Revisar antes · 3H Computación cuántica y física

Clasifica los límites descritos y las previsiones históricas para dispositivos con ruido. Verifica una previsión con literatura posterior.

Publicación no comprobada.

#### [Adaptive Model Predictive Control for A Class of Constrained Linear Systems with Parametric Uncertainties](https://arxiv.org/abs/1901.03930v3)

1901.03930v3 · Primer autor o colaboración · Kunwu Zhang  
Áreas · math.OC  
Revisar antes · 3C Control automático, 2U Optimización e investigación de operaciones

¿Qué parte del modelo lineal es desconocida y qué se mantiene restringido? Traza un horizonte de predicción.

Publicación no comprobada.

#### [Robust Reactive Power Optimization and Voltage Control Method for Active Distribution Networks via Dual Time-scale Coordination](https://arxiv.org/abs/1608.04879v1)

1608.04879v1 · Primer autor o colaboración · Weiye Zheng  
Áreas · eess.SY  
Revisar antes · 3C Control automático, 2W Electromagnetismo y circuitos analógicos

¿Por qué separar actuaciones lentas y rápidas en un modelo de regulación? Esboza un esquema temporal simulado.

Publicación no comprobada.

#### [Leveraging Robotic Prior Tactile Exploratory Action Experiences For Learning New Objects's Physical Properties](https://arxiv.org/abs/1807.00956v1)

1807.00956v1 · Primer autor o colaboración · Di Feng  
Áreas · cs.RO  
Revisar antes · 3E Robótica y percepción física, 2D Inteligencia artificial y aprendizaje

¿Qué se transfiere entre objetos explorados y nuevos? Diseña una comparación sin conocimiento táctil previo.

Publicación no comprobada.

#### [X-Vision: An augmented vision tool with real-time sensing ability in tagged environments](https://arxiv.org/abs/1806.00567v2)

1806.00567v2 · Primer autor o colaboración · Yongbin Sun  
Áreas · cs.HC  
Revisar antes · 2M Plataformas móviles e interactivas, 3D Sistemas empotrados y tiempo real

Identifica las fuentes de error entre señal, posición y superposición en pantalla. Esboza una prueba de latencia.

Publicación no comprobada.

### Sistemas y lenguajes

#### [In-Datacenter Performance Analysis of a Tensor Processing Unit](https://arxiv.org/abs/1704.04760v1)

1704.04760v1 · Primer autor o colaboración · Norman P. Jouppi  
Áreas · cs.AR, cs.LG, cs.NE  
Revisar antes · 26 Arquitectura de computadores, 34 Computación paralela y rendimiento

¿Qué carga de trabajo y qué plataforma base sostienen la comparación de un acelerador? Construye un cuadro de recursos y supuestos.

[PDF p. 5 · Tabla 2, plataformas de referencia](https://arxiv.org/pdf/1704.04760v1#page=5)  
Extrae las diferencias de memoria y cómputo antes de comparar velocidad. Lee después la tabla 3 sobre factores limitantes.

Publicación no comprobada.

#### [Fast and Precise Type Checking for JavaScript](https://arxiv.org/abs/1708.08021v2)

1708.08021v2 · Primer autor o colaboración · Avik Chaudhuri  
Áreas · cs.PL  
Revisar antes · 28 Lenguajes y compiladores, 2B Web e interacción persona-computador

¿Qué compromisos surgen entre precisión e interactividad en un verificador de tipos? Formula dos programas mínimos para discutirlo.

[PDF p. 3 · Figura 1, programas ilustrativos](https://arxiv.org/pdf/1708.08021v2#page=3)  
Predice qué información de tipo se deduce en cada rama. Contrasta con la definición de sintaxis en la figura 2.

Publicación no comprobada.

#### [The Case for Learned Index Structures](https://arxiv.org/abs/1712.01208v3)

1712.01208v3 · Primer autor o colaboración · Tim Kraska  
Áreas · cs.DB, cs.DS, cs.NE  
Revisar antes · 29 Bases de datos, 1B Algoritmos y estructuras de datos, 2D Inteligencia artificial y aprendizaje

¿Cómo se transforma una búsqueda en una predicción de posición? Compara memoria y corrección sobre datos ordenados con cambios de distribución.

[PDF p. 5 · §2.2 y figura 2, índices como distribuciones acumuladas](https://arxiv.org/pdf/1712.01208v3#page=5)  
Haz una predicción imperfecta y recupera la posición exacta. Revisa la estrategia de búsqueda en §3.4.

Publicación no comprobada.

#### [Byzantine-Robust Distributed Learning: Towards Optimal Statistical Rates](https://arxiv.org/abs/1803.01498v2)

1803.01498v2 · Primer autor o colaboración · Dong Yin  
Áreas · cs.LG, cs.CR, cs.DC, stat.ML  
Revisar antes · 32 Sistemas distribuidos, 22 Estadística inferencial, 35 Optimización y aprendizaje profundo

¿Qué supuestos sobre fallos permiten la garantía estadística? Separa error de muestreo y de coordinación.

Actas localizadas · [ICML 2018 · Aprendizaje distribuido robusto](https://proceedings.mlr.press/v80/yin18a.html).

#### [FlashAttention: Fast and Memory-Efficient Exact Attention with IO-Awareness](https://arxiv.org/abs/2205.14135v2)

2205.14135v2 · Primer autor o colaboración · Tri Dao  
Áreas · cs.LG  
Revisar antes · 34 Computación paralela y rendimiento, 36 Lenguaje natural y modelos de lenguaje

¿Qué transferencias de memoria evita el procesamiento por bloques? Cuenta accesos para una matriz pequeña sin requerir GPU.

[PDF p. 4 · Algoritmo 0 y §3.1, algoritmo 1 en la página siguiente](https://arxiv.org/pdf/2205.14135v2#page=4)  
Cuenta lecturas y escrituras de la versión convencional. Compara con las teselas de la variante exacta separando E/S y aritmética.

Publicación no comprobada.

### Aprendizaje y optimización

#### [A Brief Introduction to Machine Learning for Engineers](https://arxiv.org/abs/1709.02840v3)

1709.02840v3 · Primer autor o colaboración · Osvaldo Simeone  
Áreas · cs.LG, cs.IT, stat.ML  
Revisar antes · 21 Álgebra lineal y cálculo multivariable, 22 Estadística inferencial

Localiza una distinción entre ajuste y generalización. Propón una comprobación de validación en un problema de sensores.

Publicación no comprobada.

#### [XGBoost: A Scalable Tree Boosting System](https://arxiv.org/abs/1603.02754v3)

1603.02754v3 · Primer autor o colaboración · Tianqi Chen  
Áreas · cs.LG  
Revisar antes · 2D Inteligencia artificial y aprendizaje, 24 Diseño de algoritmos

¿Qué decisiones de sistema vuelven escalable el aprendizaje con árboles? Controla el tamaño de datos antes de comparar tiempos.

Publicación no comprobada.

#### [Adam: A Method for Stochastic Optimization](https://arxiv.org/abs/1412.6980v9)

1412.6980v9 · Primer autor o colaboración · Diederik P. Kingma  
Áreas · cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

¿Cómo afectan ambos momentos al primer paso? Reproduce tres iteraciones sobre una función cuadrática.

Publicación no comprobada.

#### [Batch Normalization: Accelerating Deep Network Training by Reducing Internal Covariate Shift](https://arxiv.org/abs/1502.03167v3)

1502.03167v3 · Primer autor o colaboración · Sergey Ioffe  
Áreas · cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

Distingue el resultado medido y la explicación propuesta. Dibuja el cálculo en entrenamiento y en inferencia.

Publicación no comprobada.

#### [Layer Normalization](https://arxiv.org/abs/1607.06450v1)

1607.06450v1 · Primer autor o colaboración · Jimmy Lei Ba  
Áreas · stat.ML, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

¿Sobre qué ejes se calculan las estadísticas? Contrasta con normalización por lotes para un lote de un ejemplo.

Publicación no comprobada.

#### [Semi-Supervised Classification with Graph Convolutional Networks](https://arxiv.org/abs/1609.02907v4)

1609.02907v4 · Primer autor o colaboración · Thomas N. Kipf  
Áreas · cs.LG, stat.ML  
Revisar antes · 1B Algoritmos y estructuras de datos, 35 Optimización y aprendizaje profundo

Traza una operación de agregación en cuatro nodos. ¿Qué información de vecinos está disponible durante el entrenamiento?

Publicación no comprobada.

#### [Inductive Representation Learning on Large Graphs](https://arxiv.org/abs/1706.02216v4)

1706.02216v4 · Primer autor o colaboración · William L. Hamilton  
Áreas · cs.SI, cs.LG, stat.ML  
Revisar antes · 1B Algoritmos y estructuras de datos, 35 Optimización y aprendizaje profundo

¿Qué cambia al recibir nodos no vistos? Diseña una partición inductiva y compárala con ocultar solo etiquetas.

Publicación no comprobada.

#### [Deep Sets](https://arxiv.org/abs/1703.06114v3)

1703.06114v3 · Primer autor o colaboración · Manzil Zaheer  
Áreas · cs.LG, stat.ML  
Revisar antes · 14 Matemáticas discretas, 35 Optimización y aprendizaje profundo

¿Debe cambiar la predicción al permutar los datos? Compruébalo con un conjunto de tres vectores.

Publicación no comprobada.

#### [Speeding Up the Convergence of Value Iteration in Partially Observable Markov Decision Processes](https://arxiv.org/abs/1106.0251v1)

1106.0251v1 · Primer autor o colaboración · N. L. Zhang  
Áreas · cs.AI  
Revisar antes · 3N Procesos estocásticos y decisión

¿Cómo se representa lo que el agente desconoce? Contrasta dos esquemas de actualización de valor.

Publicación no comprobada.

#### [IMPALA: Scalable Distributed Deep-RL with Importance Weighted Actor-Learner Architectures](https://arxiv.org/abs/1802.01561v3)

1802.01561v3 · Primer autor o colaboración · Lasse Espeholt  
Áreas · cs.LG, cs.AI  
Revisar antes · 3N Procesos estocásticos y decisión, 32 Sistemas distribuidos, 35 Optimización y aprendizaje profundo

¿Qué ocurre si actores y aprendiz usan distintas versiones de la política? Representa el desfase en una línea de tiempo.

Publicación no comprobada.

### Visión y generación

#### [Deep Residual Learning for Image Recognition](https://arxiv.org/abs/1512.03385v1)

1512.03385v1 · Primer autor o colaboración · Kaiming He  
Áreas · cs.CV  
Revisar antes · 35 Optimización y aprendizaje profundo, 2E Gráficos por computador

¿Qué añade un atajo residual al bloque? Distingue el cambio de arquitectura del aumento de parámetros.

[PDF p. 5 · Tablas 1 y 2, ImageNet](https://arxiv.org/pdf/1512.03385v1#page=5)  
Compara redes planas y residuales a profundidad fija antes de variar el número de capas. Comprueba qué se mantiene constante.

Actas localizadas · [CVPR 2016 · Deep Residual Learning](https://openaccess.thecvf.com/content_cvpr_2016/html/He_Deep_Residual_Learning_CVPR_2016_paper.html).

#### [EfficientNet: Rethinking Model Scaling for Convolutional Neural Networks](https://arxiv.org/abs/1905.11946v5)

1905.11946v5 · Primer autor o colaboración · Mingxing Tan  
Áreas · cs.LG, cs.CV, stat.ML  
Revisar antes · 37 Visión y síntesis de imágenes

Compara profundidad, anchura y resolución bajo presupuesto fijo. ¿Qué se conserva al escalar?

Actas localizadas · [ICML 2019 · EfficientNet](https://proceedings.mlr.press/v97/tan19a.html).

#### [A Simple Framework for Contrastive Learning of Visual Representations](https://arxiv.org/abs/2002.05709v3)

2002.05709v3 · Primer autor o colaboración · Ting Chen  
Áreas · cs.LG, cs.CV, stat.ML  
Revisar antes · 37 Visión y síntesis de imágenes

Diseña dos vistas de una imagen que conserven la identidad relevante. ¿Cuándo la transformación cambia la clase?

Publicación no comprobada.

#### [An Image is Worth 16x16 Words: Transformers for Image Recognition at Scale](https://arxiv.org/abs/2010.11929v2)

2010.11929v2 · Primer autor o colaboración · Alexey Dosovitskiy  
Áreas · cs.CV, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 37 Visión y síntesis de imágenes

¿Cómo varía la longitud de secuencia cuando se reduce a la mitad el lado del parche? Estima el coste de atención.

Publicación no comprobada.

#### [Learning Transferable Visual Models From Natural Language Supervision](https://arxiv.org/abs/2103.00020v1)

2103.00020v1 · Primer autor o colaboración · Alec Radford  
Áreas · cs.CV, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 37 Visión y síntesis de imágenes

¿Cómo cambia una predicción al variar la descripción de una clase? Separa sensibilidad al texto y capacidad visual.

Actas localizadas · [ICML 2021 · CLIP](https://proceedings.mlr.press/v139/radford21a.html).

#### [NeRF: Representing Scenes as Neural Radiance Fields for View Synthesis](https://arxiv.org/abs/2003.08934v2)

2003.08934v2 · Primer autor o colaboración · Ben Mildenhall  
Áreas · cs.CV, cs.GR  
Revisar antes · 2E Gráficos por computador, 35 Optimización y aprendizaje profundo

Dibuja el recorrido de un rayo y las cantidades que la red estima. Contrasta con una malla explícita.

Publicación no comprobada.

#### [Auto-Encoding Variational Bayes](https://arxiv.org/abs/1312.6114v11)

1312.6114v11 · Primer autor o colaboración · Diederik P Kingma  
Áreas · stat.ML, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo, 22 Estadística inferencial

¿Qué objeto probabilístico se aproxima? Descompón la función objetivo y justifica cómo se estima un gradiente.

Publicación no comprobada.

#### [Denoising Diffusion Probabilistic Models](https://arxiv.org/abs/2006.11239v2)

2006.11239v2 · Primer autor o colaboración · Jonathan Ho  
Áreas · cs.LG, stat.ML  
Revisar antes · 35 Optimización y aprendizaje profundo, 3N Procesos estocásticos y decisión

¿Qué distingue el proceso de ruido del proceso aprendido? Simula el primer proceso en una variable escalar.

Publicación no comprobada.

### Lenguaje y búsqueda

#### [Attention Is All You Need](https://arxiv.org/abs/1706.03762v7)

1706.03762v7 · Primer autor o colaboración · Ashish Vaswani  
Áreas · cs.CL, cs.LG  
Revisar antes · 35 Optimización y aprendizaje profundo

Traza consultas, claves y valores en tres vectores. ¿Por qué se divide por la raíz de la dimensión?

[PDF p. 4 · §§3.2.1–3.2.2 y figura 2](https://arxiv.org/pdf/1706.03762v7#page=4)  
Anota la forma de Q, K y V. Calcula a mano el resultado con tres vectores y explica qué se normaliza en cada fila.

Actas localizadas · [NeurIPS 2017 · Attention Is All You Need](https://proceedings.neurips.cc/paper/2017/hash/3f5ee243547dee91fbd053c1c4a845aa-Abstract.html).

#### [BERT: Pre-training of Deep Bidirectional Transformers for Language Understanding](https://arxiv.org/abs/1810.04805v2)

1810.04805v2 · Primer autor o colaboración · Jacob Devlin  
Áreas · cs.CL  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje

Compara preentrenamiento enmascarado y predicción causal. ¿Qué contexto observa cada posición?

Publicación no comprobada.

#### [RoBERTa: A Robustly Optimized BERT Pretraining Approach](https://arxiv.org/abs/1907.11692v1)

1907.11692v1 · Primer autor o colaboración · Yinhan Liu  
Áreas · cs.CL  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje

¿Se comparan arquitecturas o recetas de entrenamiento? Enumera tres variables que deben controlarse al contrastar con BERT.

Publicación no comprobada.

#### [Dense Passage Retrieval for Open-Domain Question Answering](https://arxiv.org/abs/2004.04906v3)

2004.04906v3 · Primer autor o colaboración · Vladimir Karpukhin  
Áreas · cs.CL  
Revisar antes · 3I Recuperación de información y recomendación, 36 Lenguaje natural y modelos de lenguaje

Compara recuperación por vectores y por coincidencia léxica. Diseña cinco consultas con paráfrasis.

Publicación no comprobada.

#### [Retrieval-Augmented Generation for Knowledge-Intensive NLP Tasks](https://arxiv.org/abs/2005.11401v4)

2005.11401v4 · Primer autor o colaboración · Patrick Lewis  
Áreas · cs.CL, cs.LG  
Revisar antes · 3I Recuperación de información y recomendación, 36 Lenguaje natural y modelos de lenguaje

Distingue fallo de recuperación y fallo de generación. Diseña una evaluación con evidencias irrelevantes y con la fuente correcta.

[PDF p. 3 · §§2.1–2.4, recuperación y generación](https://arxiv.org/pdf/2005.11401v4#page=3)  
Aísla la etapa que elige el texto de la que redacta la respuesta. Contrasta con las métricas de la tabla 1 en la página 6.

Actas localizadas · [NeurIPS 2020 · Retrieval-Augmented Generation](https://proceedings.neurips.cc/paper/2020/hash/6b493230205f780e1bc26945df7481e5-Abstract.html).

#### [LoRA: Low-Rank Adaptation of Large Language Models](https://arxiv.org/abs/2106.09685v2)

2106.09685v2 · Primer autor o colaboración · Edward J. Hu  
Áreas · cs.CL, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 21 Álgebra lineal y cálculo multivariable

¿Cuántos parámetros ahorra una actualización factorizada? Calcula dos rangos con la misma matriz.

[PDF p. 4 · §4.1, actualización de rango bajo](https://arxiv.org/pdf/2106.09685v2#page=4)  
Usa una matriz de d por k. Calcula dk frente a r(d+k) y distingue parámetros entrenables de la memoria de inferencia.

Publicación no comprobada.

#### [Scaling Laws for Neural Language Models](https://arxiv.org/abs/2001.08361v1)

2001.08361v1 · Primer autor o colaboración · Jared Kaplan  
Áreas · cs.LG, stat.ML  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 22 Estadística inferencial

¿En qué intervalo de cómputo se ajusta la relación? Separa observación e inferencia fuera de muestra.

Publicación no comprobada.

#### [Training Compute-Optimal Large Language Models](https://arxiv.org/abs/2203.15556v1)

2203.15556v1 · Primer autor o colaboración · Jordan Hoffmann  
Áreas · cs.CL, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 2U Optimización e investigación de operaciones

Bajo un mismo presupuesto, ¿cómo cambia la relación datos-parámetros? Contrasta con la hipótesis del artículo de escalado anterior.

[PDF p. 8 · Tablas 2 y 3, asignación de cómputo](https://arxiv.org/pdf/2203.15556v1#page=8)  
Distingue estimaciones y mediciones. Elige un presupuesto y revisa la sensibilidad de las predicciones a la función de ajuste.

Publicación no comprobada.

#### [Training language models to follow instructions with human feedback](https://arxiv.org/abs/2203.02155v1)

2203.02155v1 · Primer autor o colaboración · Long Ouyang  
Áreas · cs.CL, cs.AI, cs.LG  
Revisar antes · 36 Lenguaje natural y modelos de lenguaje, 3N Procesos estocásticos y decisión, 2J Sociedad, ética, derecho y economía

¿Qué preferencias recoge el protocolo y cuáles quedan fuera? Separa los pasos de ajuste, recompensa y evaluación humana.

Publicación no comprobada.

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
