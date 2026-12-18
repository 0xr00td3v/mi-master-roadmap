# Archivo físico y pared

[[Campus]] · [[Cuaderno.pdf|Abrir las 30 plantillas]] · [[06 · Cuaderno, hojas y Post-it]]

Imprime en blanco y negro, A4 y tamaño real. Para medir 5 mm usa la página 11 y comprueba que diez divisiones den 5 cm. Para carta o media hoja ajusta al papel y vuelve a medir. Deja a la izquierda el margen para perforar. El índice es la página 1.

| Páginas | Uso |
|---|---|
| 2–3 | Inventario y separador de cada carpeta |
| 4–5 | Cuaderno cronológico y bloc dividido en claves, explicación y cierre |
| 6–9 | Recuerdo, ejercicio, error y concepto bilingüe |
| 10–12 | Prueba matemática, cálculo y gráfica |
| 13–16 | Diseño, mediciones, circuitos y modelos |
| 17–21 | Memoria, trazas, arquitectura, secuencias y dibujo libre |
| 22–24 | Expediente de curso, clase y fuente |
| 25–28 | Réplica, proyecto, revisión y publicación |
| 29–31 | Semana, mural y tarjetas de doble cara para completar a mano |

Para investigar imprime [[Articulos.pdf]]. Usa la primera hoja para la referencia y tu hipótesis, la segunda para símbolos y ecuaciones y la tercera para resultados. Las páginas 4 y 5 contienen el ejercicio y su solución. Para regenerarlo ejecuta `python3 campus/papel/articulos.py` con ReportLab y DejaVu Sans.

## Hojas para entender una idea

Imprime [[Capas.pdf]] a una cara y a tamaño real. Guarda la primera hoja a la vista con el punto de retorno. En el cuaderno apunta el folio y la pregunta. Elige la hoja 2 para una definición, 3 para demostrar, 4 para medir, 5 para reconstruir un mecanismo y 6 para evaluar un argumento. Termina con la 7 al defender tu explicación.

Ejemplo de archivo · En la carpeta Matemáticas guarda la demostración detrás de MAT-014. Pega en la pared «MAT-014 · ¿qué sucede si h vale cero?». Registra el mismo folio en [[Registro de un bloqueo]]. Cuando puedas defender la variante, retira el recordatorio y archiva juntas prueba y defensa. Para regenerar las fichas usa `python3 campus/papel/fichas.py` con ReportLab y DejaVu Sans.

## Archivo

Numera las carpetas 01 matemáticas, 02 física y electrónica, 03 programación, 04 sistemas, 05 IA, 06 investigación y 07 proyectos. Dentro coloca separadores de teoría, ejercicios, laboratorio y pruebas. Identifica cada hoja por carpeta, sección y folio, por ejemplo 04-L-012. Conserva los folios aunque cambies su posición. En tu cuaderno numera en orden continuo, fecha las correcciones y apunta la referencia física en [[Bitácora de laboratorio]].

## Disposición de la pared

Pega a la izquierda la semana con un objetivo, en el centro el tablero de tres columnas y a la derecha un diagrama de la pregunta actual. Coloca como máximo dos notas activas. Amarillo para preguntas, rojo para errores, azul para proyectos, morado para investigación y verde para una demostración superada. Escribe también el tipo y el código del folio.

Ejemplo de tarjeta · «04-L-012. ¿Qué cambia al duplicar el tamaño de página?». Atrás anota cálculo, contraejemplo y próxima fecha. Cada domingo archiva lo demostrado y conserva una duda para el lunes.

Para regenerar el PDF si editas el catálogo de hojas, ejecuta `python3 campus/papel/imprimir.py` con ReportLab instalado. El PDF ya incluido se puede imprimir sin Python.
