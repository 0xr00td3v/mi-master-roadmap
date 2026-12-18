# Estudiar por capas

[[Antes de programar]] · [[Atlas por capas]] · [[Capas.pdf|Hojas de trabajo]] · [[Construir sin atajos]] · [[Registro de un bloqueo]]

## Si solo tienes veinte minutos

Escoge una pregunta que te importe. Prueba **¿cómo sé que una curva tiene pendiente donde quiero medirla?** Haz un dibujo, indica qué observas y escribe una predicción. Si aparece un término que te impide avanzar, conserva la página y la frase a la que quieres volver. Consulta una sola capa. Cierra la explicación y vuelve a probar el caso original.

Tienes tres puertas de entrada.

- **Papel** · [[Capas.pdf]] incluye el punto de retorno y hojas de matemáticas, ciencias, sistemas, argumentación, defensa y transferencia.
- **Obsidian** · abre [[Atlas por capas#Derivada|Derivada]], sigue [[Atlas por capas#Límite|Límite]] y vuelve con Atrás. En cada una de las 302 unidades hay una actividad específica antes del contraste.
- **Navegador** · abre el archivo [Capas.html](Capas.html) desde el explorador de archivos de tu equipo. Funciona localmente. Filtra por materia, nombre o código. Haz clic en una idea y luego en «Empezar aquí un nuevo recorrido». Puedes retroceder un paso, volver al origen o guardar la dirección en favoritos. El enlace «Buscar este término en Wikipedia» admite también palabras que todavía no figuran en el atlas. Solo al abrir el enlace se envía la búsqueda externa y hace falta conexión.

## Entrar por un tema concreto

El explorador permite buscar también los 1.872 temas originales. Algunos títulos de las fuentes están en inglés. En cualquier unidad despliega «Explorar temas de esta unidad». Elige un tema para ver el método de comprobación de su área. Puedes volver a su unidad y hacer la actividad específica. Cada tema conserva el título de la fuente, comparte la pauta de su disciplina y tiene un código que funciona también en la terminal.

Para estudiar la multiplicación desde objetos, abre `python3 estudio.py explicar "MEL-01.t04"`. Elige tres grupos de cuatro piezas. Cuenta las piezas una por una, suma el tamaño de los grupos y gira el rectángulo. Explica qué permanece igual. Predice qué ocurre con cero grupos. La pregunta sobre número natural que aparece al final sirve para revisar una base de la unidad.

En Obsidian busca el bloque ^t04 de [[MEL-01 - Números y operaciones]]. Combina código de unidad, punto e identificador sin ^ para cualquier otro tema. Puedes usar este código también con requisitos, profundidad y proyecto-desde-cero. El contraste de explicar corresponde a la idea de partida de la unidad.

## Cómo elegir qué hay debajo

Una raíz histórica, una premisa lógica y una realización física responden preguntas diferentes. Usa las seis preguntas que aporten algo a tu caso. Si algo no aplica, justifica por qué.

| Pregunta | Qué escribir | Error que evita |
|---|---|---|
| ¿Qué problema motivó la idea? | Reconstruye la necesidad y busca después una fuente de época | Confundir tu motivación con la historia real |
| ¿Qué objetos distingo? | Dominio, igualdad, unidad de medida y representación | Confundir objeto y etiqueta |
| ¿Qué acepto al empezar? | Definiciones, axiomas, supuestos y restricciones | Usar la conclusión como premisa |
| ¿Qué transforma qué? | Deducción, mecanismo, diagrama o regla | Nombrar una operación sin poder reconstruirla |
| ¿Cómo podría equivocarme? | Contraejemplo, medición, incertidumbre o perspectiva omitida | Defender una idea solo por familiaridad |
| ¿Qué puedo explicar ahora? | Resuelve otra variante sin apuntes y vuelve a la pregunta inicial | Acumular desvíos sin completar el trabajo |

Una **base** aporta lo que usa el ejemplo. Una **ayuda** es opcional. **Por debajo** abre el mecanismo, representación o construcción que elegimos explorar. Por ejemplo, puedes justificar una tabla booleana con lógica antes de estudiar cómo fabricarla con transistores. Un enlace de búsqueda puede llevar a un tema vecino. Consulta el título de la idea antes de tratar dos palabras como sinónimos.

## Aplicaciones con soluciones razonadas

- [[Del conteo al límite]] · de una definición a una prueba, la geometría y el cálculo.
- [[Cómo contrastar un modelo]] · física, medición, señales, estadística, aprendizaje automático y sesgo.
- [[Del préstamo al disco]] · relación, consulta, índice, páginas, sistema operativo y representación.
- [[Construir sin atajos]] · herramientas, simulación, decisiones de ingeniería, historia, ética y publicación.

## Cómo consultar el vocabulario

```bash
python3 estudio.py definir "derivada"
python3 estudio.py detectar "La derivada usa un límite. ¿Qué significa distancia?"
python3 estudio.py requisitos derivada --niveles 2
python3 estudio.py profundidad SQL --niveles 5
python3 estudio.py profundidad OS-Memory --niveles 1
python3 estudio.py explicar "límite"
python3 estudio.py explicar "límite" --contraste
```

Detectar reconoce coincidencias literales del glosario y del atlas, sin distinguir tildes ni mayúsculas. Devuelve enlaces candidatos para pegar en tu nota. Tú eliges los que te resultan desconocidos. Para una palabra nueva usa `python3 estudio.py wiki "nombre del concepto"` o [[07 · Consultar y ampliar la wiki]]. Los términos externos no se importan automáticamente. El contraste de explicar corresponde a la idea de base. Para una prueba adicional de la unidad, usa [[Práctica por unidad]].

## Interrumpir una pregunta sin perderla

Este ejemplo modifica tu registro privado. Sustituye los títulos y las preguntas por las tuyas.

```bash
python3 estudio.py bloqueo "Pendiente en una esquina" --punto "Cuaderno 2, p. 8, dibujo de |x|" --pregunta "¿Hay una sola pendiente en cero?"
python3 estudio.py gap "Límite lateral" --prioridad alta --pregunta "¿Qué pasos negativos puedo probar?"
python3 estudio.py bloqueo "Límite lateral" --punto "Del conteo al límite, caso 3"
python3 estudio.py profundidad limite --niveles 1
python3 estudio.py retomar
```

**Retomar** muestra el recorrido y la última parada sin modificar nada. Guarda tantos puntos como necesites con bloqueo. Al recuperar el hilo, cierra solo el último escalón. La pregunta anterior reaparece con su propia página y sus dudas.

```bash
python3 estudio.py retomar --cerrar "Probé pasos positivos y negativos por separado"
python3 estudio.py deudas
```

Lee el identificador que aparece junto a tu duda. Si fue 1 y la resolviste, registra tu evidencia real.

```bash
python3 estudio.py resolver 1 "Fol. 8. Los cocientes laterales valen −1 y 1"
python3 estudio.py retomar --cerrar "Justifiqué por qué la pendiente bilateral no existe"
python3 estudio.py deudas --todas
```

Cerrar una lectura deja abiertas las dudas sin resolver. Puedes anotar dudas sueltas sin bloqueo. Con `gap` usa **alta** para algo que impide avanzar, **media** para investigar luego y **baja** para curiosidad. La prioridad predeterminada es media. En la pared conserva el número, el folio y una acción pequeña.

**Parada práctica**. Intenta explicarlo con un ejemplo tras diez minutos. Si ya puedes continuar, vuelve. Si no, cambia de fuente, resuelve un caso más pequeño y registra qué sigue faltando. El tiempo es una sugerencia. Para una demostración, vuelve al primer paso sin justificar aunque reconozcas el resultado.

El historial vive en aula/privado/pausas.json. Usa `hoy --privado` para verlo en Mi día.md al regenerar. El panel compartido omite las dudas privadas. El plan semanal de [[Evaluación y calendario]] reserva hasta una duda alta o media al día después de los repasos, si hay diez minutos. El título aparece en el calendario exportado. Revisa qué compartes. Nada se da por aprendido automáticamente.

## Fuentes y defensa

El método de detectar vacíos, volver, construir con menos abstracciones y explicar parte del [video en portugués](https://www.youtube.com/watch?v=ygkJ67aGIq8) según la transcripción aportada. El autor cuenta su experiencia personal. El grafo, las siete sesiones y estos experimentos son propuestas de estudio propias. Contrasta la autoexplicación con [[bisra-2018]] y la práctica de recuperación con [[roediger-karpicke-2006]].

Usa un curso de Platzi, una clase universitaria o un vídeo para situarte. Una entrada de Wikipedia o [GeeksforGeeks](https://www.geeksforgeeks.org/) puede aclarar una palabra. Contrasta las afirmaciones de artículos de opinión con el libro, norma, dato o implementación que citan. Para una afirmación reciente comprueba versión y posible revisión en [[Observatorio arXiv]]. Documenta la cita que cambió tu explicación.

**Prompt de defensa**. «Esta es mi pregunta, esta es mi explicación y este es mi intento. Identifica una sola premisa que no he justificado. Haz una pregunta que distinga dos interpretaciones. Espera mi respuesta. Si pido ayuda, da una pista. Al final pídeme una variante y que vuelva al problema original». Con NotebookLM añade «indica qué párrafo de mis documentos contradice o limita mi explicación y deja lo que no esté documentado como pendiente».

### Estado de las referencias

Las 17 direcciones externas citadas directamente en las bases, los laboratorios y esta guía quedan pendientes de comprobación en línea. El proxy de la revisión devolvió 403 antes de conectar con los sitios. Esto deja su disponibilidad sin confirmar. Para evaluar una fuente anota la edición y sección consultadas y la afirmación que respaldan. El explorador, las fichas y las prácticas locales funcionan sin esas consultas.

## Ampliar el atlas

1. En aula/capas/ideas.tsv añade una línea siguiendo la cabecera. El separador es una barra vertical. Usa un id nuevo en minúsculas, términos de búsqueda separados por punto y coma y referencias por id separadas por espacios. Las listas base, ayuda y debajo pueden quedar vacías. Evita símbolos especiales de enlaces en el nombre.
2. En aula/capas/unidades.tsv vincula el id de cada unidad a una idea y una actividad exclusiva. En aula/capas/raices.tsv indica por cada área su id, una pregunta motivadora, el nombre de una ficha de biblioteca/ sin la extensión .md y un método de comprobación apropiado para los temas de esa materia. Usa barras verticales en ambas tablas. La lectura sirve para investigar el problema. Para atribuir su origen a una persona o fecha, localiza y contrasta la fuente histórica. Si incorporas una unidad nueva, añade también su pregunta y contraste según [[Práctica por unidad]].
3. Ejecuta `python3 -B sistema/talleres.py`, `python3 -B estudio.py hoy --privado` y `python3 -B sistema/comprobar.py`. En caso de cambiar la estructura de unidades regenera mapas e impresos según [[11 · Comandos, mantenimiento y Git]].
4. El atlas Markdown, el HTML, el glosario y los bloques de taller son generados. Las explicaciones propias van en las fuentes editables o en notas separadas. Conserva una copia de tus datos privados al cambiar de equipo.
