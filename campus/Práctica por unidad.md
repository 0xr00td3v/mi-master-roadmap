# Práctica por unidad

[[Campus]] · [[Seminarios por área]] · [[Evaluación y calendario]] · [[Preguntas.pdf|Preguntas en papel]] · [[Contrastes.pdf|Clave de respuestas]]

En cada unidad encontrarás también una pregunta para desmontar una idea, un problema del área y una referencia de la biblioteca. Usa [[Estudiar por capas]] para reconstruir el mecanismo antes del examen. El comando examen usa su propio banco de preguntas.

## Tu primera prueba

Con una hoja en blanco, elige una materia y cierra los apuntes. Desde la raíz del repositorio ejecuta una orden.

```bash
python3 estudio.py examen --tema "sistemas operativos" --cantidad 3
python3 estudio.py examen --tema OS-Memory --cantidad 1
python3 estudio.py examen --tema "álgebra lineal" --papel
```

1. Escribe la predicción y sus supuestos. La terminal muestra la ruta de la unidad por si quieres volver a estudiar.
2. Pulsa Intro después del intento para comparar. En Obsidian despliega el recuadro de contraste del taller. Para una pregunta abierta puede haber otras respuestas válidas.
3. Marca 0 si no pudiste empezar, 1 si necesitaste ayuda, 2 si justificaste la respuesta solo o 3 si resolviste además una variante. Usa s para salir sin registrar la pregunta actual. La modalidad --papel solo muestra preguntas y no escribe resultados.
4. Cambia una cifra o un supuesto. Intenta encontrar un caso donde tu razonamiento deje de funcionar. En el diario conserva tu solución y la corrección.

## Cómo vuelve una pregunta

```bash
python3 estudio.py examen --resumen
python3 estudio.py examen
python3 estudio.py semana 45,60,0,60,45,90,30 --curso "Platzi Git"
```

Sin filtro aparecen primero las vencidas y luego preguntas sin intentar, mezcladas dentro de la misma prioridad. Si especificas un tema puedes adelantar repasos. Para practicar solo una ficha pide su identificador exacto y cantidad 1. Tras 0 o 1 vuelve mañana. Con autonomía sostenida los intervalos son 3, 7, 14 y 30 días. El calendario incluye los vencimientos conocidos cuando lo generas. Vuelve a generarlo si cambian las prioridades.

Los datos de aula/privado/examen.json conservan último intento, puntuación, racha, número de intentos y fecha de repaso por unidad. No guardan tus respuestas en papel. El tiempo se registra aparte con sesion. Una pregunta bien contestada solo acredita ese ejercicio. Para demostrar dominio de la unidad entrega también el laboratorio y una prueba de transferencia.

## En papel

Busca el área en la primera página de [[Preguntas.pdf]]. Imprime el intervalo correspondiente. Resuelve una fila por vez y usa [[Cuaderno.pdf|las hojas de trabajo]] cuando necesites más espacio. La misma página y número de pregunta en [[Contrastes.pdf]] contienen la orientación de corrección. Para guardar una autoevaluación después, usa el código de la unidad en el comando examen.

## Mantenimiento

Mantén también aula/capas/unidades.tsv con una actividad por unidad y aula/capas/raices.tsv con una motivación, una lectura y un método por área. Estas tablas usan barras verticales. Sigue las instrucciones de [[Estudiar por capas]].

Cada fila de campus/preguntas.tsv contiene el id de unidad, el enunciado y el contraste, separados por tabulaciones. Para ampliar el atlas conserva los identificadores, aporta una fila nueva por unidad y evita tabulaciones dentro del texto. Ejecuta `python3 -B sistema/talleres.py` y después `python3 -B campus/papel/examenes.py` con ReportLab y las fuentes DejaVu instaladas. El contenido del bloque taller se regenera. Las secciones personales quedan fuera. Los ejercicios son originales y no representan preguntas oficiales de certificación.
