# 05 · Progreso y repasos

[[00 · Guía completa|Índice]] · [[04 · Laboratorio de compilación|Anterior]] · [[06 · Cuaderno, hojas y Post-it|Siguiente]] · [[Hoy]]

## Después de cada intento

Usa F1 a F7 para las sesiones de [[Antes de programar]]. Por ejemplo, `python3 estudio.py listo F1 "folio 2, distinguí obra y ejemplar"`. Usa los números 1 a 15 para los retos posteriores. Si ya tenías progreso numérico se conserva. Los repasos vencidos siguen teniendo prioridad sobre las bases nuevas.

Vuelve a la carpeta que contiene estudio.py. Elige **una** de las dos órdenes según tu resultado y reemplaza el texto por tu evidencia real.

```bash
python3 -B estudio.py listo 1 "Cuaderno 1 p. 12. Reconstruí el bucle y expliqué el límite cero"
```

```bash
python3 -B estudio.py reintentar 1 "Todavía confundo el objeto y el ejecutable. Repetir con otro mensaje"
```

El número es el del reto. Cada ejecución cuenta como un intento. Si simplemente interrumpiste la sesión, deja una nota y continúa mañana sin enviar ningún resultado.

## Qué cuenta como prueba

Reconocer una explicación es el primer paso. Para avanzar, intenta explicarla, resolver un caso nuevo, implementar una solución y localizar un defecto. Para profundizar, transfiere la idea a otra situación, enséñala e investiga sus límites. Apunta el nivel alcanzado y la ayuda utilizada junto con la evidencia. El programa registra tu decisión y no corrige el ejercicio.

## Cómo se calcula el próximo día

Tras éxitos sucesivos se esperan 1, 3, 7, 14 y 30 días desde cada intento. Después se mantiene el intervalo de 30 días. Si aciertas el día 1 y vuelves a acertar el día 2, la siguiente cita cae el día 5. Si fallas el día 5, vuelves el día 6 y se reinicia la secuencia.

```bash
python3 -B estudio.py progreso
python3 -B estudio.py repasar
```

El primer repaso vencido tiene prioridad sobre un reto nuevo. El panel cuenta retos cuya última prueba fue satisfactoria. Si te atrasas, atiende el más antiguo y evita marcar el resto sin practicarlos.

## Dónde se guarda

El historial se guarda en la base privada progreso.db. El registro anterior aula/avance.json se importa una sola vez. Lee [[Atlas 2]] para exportar o sincronizar. Haz una copia privada antes de cambiar de equipo. El estado de [[Rutas.base]] y [[Progreso.base]] se gestiona aparte. Si prefieres papel, anota número de reto, intento, resultado y próxima fecha. Esos registros manuales no se importan automáticamente.

[[00 · Guía completa|Índice]] · [[04 · Laboratorio de compilación|Anterior]] · [[06 · Cuaderno, hojas y Post-it|Siguiente]] · [[Hoy]]
