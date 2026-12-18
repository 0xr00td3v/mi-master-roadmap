# Construir sin atajos

[[Estudiar por capas]] · [[Proyectos externos y Git]] · [[Laboratorios de sistemas]] · [[Réplica y publicación]]

Para cada entrega selecciona una sola abstracción que quieras entender. Enumera las demás herramientas que seguirás usando y explica por qué. Un proyecto de matemáticas puede terminar en una demostración. Una pregunta histórica puede terminar en una cronología comentada. En un sistema necesitas recorrer la ejecución.

## Elegir y documentar un proyecto

```bash
python3 estudio.py proyecto-desde-cero "Base de datos"
python3 estudio.py proyecto-desde-cero "Derivada" --destino ../pendiente
```

La primera orden imprime una propuesta. La segunda crea un README en una carpeta nueva fuera de la bóveda. Admite las ideas del atlas y códigos de unidad. No publica ni crea un remoto. Dentro de la carpeta puedes usar `git init -b main`, añadir evidencias, revisar con `git diff --cached` tras preparar los archivos y confirmar una primera versión. Para un repositorio de C con pruebas usa `python3 estudio.py proyecto ../contador`.

| Objeto que quieres abrir | Construcción mínima | Cómo contrastar y dónde parar |
|---|---|---|
| Aritmética | Multiplica por duplicaciones y sumas | Explica por qué funciona con un factor impar. Documenta los signos admitidos. |
| Álgebra lineal | Implementa la acción de una matriz usando solo sus columnas | Verifica con dos vectores de base y su suma. Una traslación rompe la linealidad. |
| Geometría y gráficos | Proyecta un cubo sobre una cuadrícula | Identifica dos puntos con la misma proyección y explica qué dato falta. |
| Oscilador | Traza cuatro pasos de Euler en papel | Compara energía con [[Cómo contrastar un modelo]] y declara el tamaño de paso. |
| Electrónica | Construye un sumador de un bit con puertas lógicas en papel | Prueba las ocho entradas posibles incluyendo acarreo. Separa nivel lógico de voltaje. |
| CPU | Ejecuta cuatro instrucciones de una CPU ficticia | Registra contador, acumulador y memoria en cada paso. [[06 · Procesador de juguete]]. |
| Memoria | Reserva secciones de una hoja numerada con un cursor | Mide fragmentación, alineación y agotamiento antes de diseñar memoria dinámica. |
| Lenguaje | Analiza sumas y productos en un árbol | Compara 2+3×4 con (2+3)×4 y rechaza entradas incompletas. |
| Datos | Crea un índice con fichas | Verifica el mismo resultado mediante dos planes en [[Del préstamo al disco]]. |
| Redes | Dibuja una solicitud HTTP y sepárala en dos fragmentos | Explica por qué una lectura puede contener media petición. Contrasta con [RFC 9112 §2](https://www.rfc-editor.org/rfc/rfc9112.html#section-2). |
| Unix | Traza proceso padre, hijo y descriptores | Distingue crear un proceso de reemplazar su programa en [[08 · Procesos y shell]]. |
| Control de versiones | Guarda instantáneas de texto y referencias a sus padres | Dibuja dos ramas y una fusión. Compara con [Pro Git, objetos](https://git-scm.com/book/en/v2/Git-Internals-Git-Objects). |
| Aprendizaje automático | Calcula una actualización de un peso a mano | Reconstruye la derivada y contrasta con [[El tamaño de un paso]]. |
| Atención | Multiplica una consulta por dos claves y normaliza | Prueba pesos iguales y explica la escala en [[Del PDF a la ecuación]]. |
| Diseño inclusivo | Reconstruye el préstamo sin ratón ni color | Comprueba que confirmar y cancelar sigan distinguiéndose. Documenta qué quedaría por validar con usuarios. |

## Laboratorio doméstico de tres réplicas

¿Puede la biblioteca prestar dos veces el mismo ejemplar si el estado llega tarde a una sede? Dibuja tres columnas A, B y C. Parten de versión 0, libre. Un único escritor envía versión 1, prestado, a A y B. C está retrasada. No hay nuevas escrituras. Se leen las primeras respuestas disponibles y se toma la de mayor versión.

1. Antes de ejecutar, predice qué ocurre si responde C primero y te basta una respuesta. Repite exigiendo dos. Enumera los tres pares.
2. Ejecuta `python3 campus/laboratorios/replicas.py`. Contrasta las permutaciones. Interpreta «sin suficientes respuestas» cuando solo contesta C.
3. Dibuja dos subconjuntos de tres elementos. Demuestra por contradicción que si cada uno tiene dos miembros deben compartir al menos uno. ¿Por qué una lectura de uno puede observar un estado anterior?
4. Cambia el experimento en una copia. Deja la actualización únicamente en A. Predice qué aserción fallará y qué par lo demuestra. Conserva la traza anterior y la nueva.

> [!tip]- Límite del resultado
> Tras escribir en A y B, cualquier par contiene una copia nueva. Una lectura que solo recibe C puede devolver la versión antigua. La intersección de conjuntos bajo esos supuestos no garantiza por sí sola consenso, orden global ni seguridad frente a escritores simultáneos.

**Extensión con equipo propio**. En tres terminales de laboratorio aisladas representa cada copia con un archivo de texto independiente. Actualiza dos, registra el orden de lectura con un reloj común y simula una ausencia omitiendo una terminal. Para estudiar fallos de red reales diseña otro experimento. Este programa modela el orden de respuestas sin abrir puertos, medir la red ni implementar un sistema distribuido. Compara con [[lamport-1978]].

## Historia, ética y filosofía

Investiga por qué se separó la descripción de una consulta de su ejecución. Busca en [[codd-1970]] un problema que el autor declara, en la documentación de SQLite un ejemplo moderno y en tu laboratorio una observación. Etiqueta por separado **testimonio histórico**, **descripción técnica** e **inferencia propia**. No atribuyas a Codd una decisión particular de SQLite.

Ahora compara dos políticas de préstamo. Una conserva todos los títulos por persona para futuros informes. Otra elimina el vínculo al devolver y conserva totales. Construye una tabla con fines, personas afectadas, beneficios, riesgos y opciones de reclamación. Escribe una objeción fuerte contra tu postura. Explica qué hechos se podrían medir y qué juicio moral seguiría haciendo falta aun con datos perfectos.

**Defensa final** · Graba 90 segundos. Presenta el problema sin jerga, dibuja una capa, introduce el término técnico, muestra una excepción y una pregunta pendiente. Si usas una analogía, di dónde falla. Conserva las fuentes, archivos y condiciones para que alguien pueda repetirlo.
