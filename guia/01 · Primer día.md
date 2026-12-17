# 01 · Primer día

[[00 · Guía completa|Índice]] · [[02 · Dónde está cada cosa|Siguiente]] · [[Hoy]]

**Meta de hoy** · poder explicar por qué un programa antiguo sigue funcionando aunque el código nuevo tenga un error.

## Preparación única

Abre en Obsidian la carpeta completa que contiene Inicio.md y estudio.py. En el explorador entra en guia y marca el índice como favorito. Activa Vista previa de página en los complementos principales. Los enlaces funcionan también sin complementos comunitarios.

En una terminal situada en esa misma raíz, comprueba el entorno.

```bash
pwd
python3 --version
cc --version
python3 -B estudio.py validar
python3 -B estudio.py hoy
```

Necesitas Python 3.10 o posterior para el panel y un compilador de C para el primer laboratorio. Los ejemplos de sistemas usan una terminal tipo Unix. En Windows puedes usar WSL. Con solo Obsidian y papel ya puedes leer, predecir y llevar un registro manual.

## Elige tu entrada

- **Nunca he programado.** Abre [[Ruta - Primeros programas]]. Dibuja el valor de una variable en cada vuelta de un bucle antes de pasar al laboratorio.
- **Puedo leer un bucle.** Abre [[01 · Terminal y primer programa]]. Predice qué imprime el programa cuando el límite vale 4, 1 y 0.
- **Ya programo.** Intenta sin ayuda las pruebas de los tres primeros retos de [[Itinerario]]. Si consigues explicar cada resultado, guarda evidencias reales y avanza hasta la primera dificultad.
- **Hoy necesito otra materia.** Ve directamente a [[13 · Prueba matemática]], [[14 · Física y simulación]] o [[15 · Aprendizaje automático]]. El panel seguirá su propio orden.

## Primera sesión de 20 minutos

Dedica cinco minutos a dibujar la tabla de i y total. En los diez siguientes copia el ejemplo del primer reto a cuenta.c dentro de una carpeta de práctica y compílalo allí. Reserva cinco para cerrar las notas, reconstruir el bucle y explicar los resultados.

> [!tip]- Resultados para contrastar después
> Con límite 4 se suman 0, 1, 2 y 3. El resultado es 6. Con 1 solo se suma 0. Con 0 el cuerpo nunca se ejecuta. Las dos últimas salidas coinciden por razones diferentes.

Si te queda tiempo, haz [[04 · Laboratorio de compilación]]. Para registrar el intento, vuelve a la raíz y consulta [[05 · Progreso y repasos]].

[[00 · Guía completa|Índice]] · [[02 · Dónde está cada cosa|Siguiente]] · [[Hoy]]
