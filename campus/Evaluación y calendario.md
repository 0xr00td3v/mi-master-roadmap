# Evaluación y calendario

[[Campus]] · [[05 · Progreso y repasos]] · [[03 · Rutina y semana]]

## Diagnóstico inicial

Intenta una prueba sin apuntes por disciplina. Escribe tu predicción y explica el porqué antes de desplegar el contraste.

| Tema | Prueba | Si necesitas base |
|---|---|---|
| Identidad | Distingue ejemplares de una obra y justifica tu criterio | [[F1 · Objeto e identidad]] |
| Evidencia | Inventa dos explicaciones de una ausencia y un dato que las separe | [[F2 · Evidencia y modelos]] |
| C | Traza total=0 sumando i desde 0 mientras i sea menor que 4 | [[bucle|Bucle]] |
| Memoria | Con páginas de 16, página 2 en marco 5, traduce 35 | [[desplazamiento|Desplazamiento]] |
| Lógica | Construye la tabla de XOR y explica en qué fila difiere de OR | [[07 · Lógica digital]] |
| Matemáticas | Estima el cambio de x² en x=3 con paso 0,1 | [[derivada|Derivada]] |
| Física | Energía de un resorte de 2 N/m estirado 3 m | [[energia|Energía]] |
| ML | Da un paso desde w=0 para minimizar (w−3)² con tasa 0,25 | [[grad|Gradiente]] |

> [!tip]- Corrección orientativa
> C suma 0+1+2+3=6. Memoria conserva el resto 3 y obtiene 5×16+3=83. XOR difiere de OR en 11. La derivada predice 0,6 frente a 0,61 real. La energía es ½×2×3²=9 J. El gradiente inicial es −6, así que w pasa a 1,5.

## Cada sesión

Puntúa 0 si no puedes empezar, 1 si necesitas una pista, 2 si lo resuelves solo y 3 si además justificas una variante nueva. Anota una sola sesión por tiempo real. Usa el mismo nombre de tema en intentos sucesivos.

```bash
python3 estudio.py sesion "Memoria" 35 1 "Confundí marco y página. Rehacer con 32 bytes"
python3 estudio.py estadisticas
python3 estudio.py semana 45,60,0,75,30,120,20 --curso "Platzi Git"
```

La última línea usa minutos desde **hoy** durante siete días consecutivos. Cero es descanso. Sin argumentos se reservan 60,60,60,60,60,90,0 minutos. Abre aula/privado/Semana.md o importa Semana.ics en un calendario personal de prueba. Cada día activo es un evento de día completo con el presupuesto en el título. Elige tú la hora. Sustituye la importación previa antes de importar otra semana para evitar duplicados.

Primero entran los repasos pendientes por fecha, hasta 15 minutos por reto y 10 por [[Práctica por unidad|pregunta]]. Si quedan diez minutos entra una duda alta o media de [[Estudiar por capas]], como máximo una al día. El título figurará en el calendario exportado. Después se atiende un tema con última nota inferior a 2 durante un máximo de 25 minutos.

Si faltan fundamentos y quedan al menos 15 minutos, se dedican entre 15 y 25 minutos a una sesión en papel. Tras completar F1–F7, con --curso se reservan hasta 20 minutos del saldo para el curso antes de asignar un reto numérico. Si aún quedan 30 minutos libres se propone un reto de hasta 45 minutos. El resto va al curso o a proyecto libre. Si los repasos agotan el día, el curso tendrá que esperar. El plan es una simulación, no marca resultados. Las sesiones registran horas y dificultades en aula/privado/sesiones.json. Para programar un intervalo de repaso de un reto usa también listo o reintentar. Regenerar semana reemplaza el plan y sus casillas. Conserva resultados en el diario.

## Semestre de doce semanas

- 1–2 · [[Antes de programar]]. Defiende el modelo de préstamo, una tabla de verdad y el argumento que asegura que tu procedimiento termina.
- 3–4 · Terminal, representación y álgebra. Entrega un contador de bytes con pruebas y un diagrama de memoria.
- 5–6 · Estructuras y compilación. Presenta la traza de un analizador.
- 7–8 · Arquitectura, procesos y memoria. Explica una llamada al sistema.
- 9–10 · Modelos y simulación. Contrasta predicciones con mediciones.
- 11 · Lee un repositorio real. Prepara una réplica con versión fijada.
- 12 · Defensa sin notas, revisión por otra persona y artículo con resultados.

Amplía una fase según los prerrequisitos pendientes. Una evidencia completa incluye hipótesis, método, resultado repetible y caso nuevo. Si falla uno, registra cuál y diseña el siguiente intento alrededor de ese fallo.
