# 01 · Primer día

[[00 · Guía completa|Índice]] · [[02 · Dónde está cada cosa|Siguiente]] · [[Hoy]]

**Meta de hoy** · decidir qué estás contando y defenderlo con un ejemplo que ponga en aprietos tu primera definición.

## Una sesión en papel

1. **Minutos 0–5**. Abre [[F1 · Objeto e identidad]]. Dibuja dos ejemplares de un mismo libro. Escribe qué significa «el mismo» para el préstamo y para la traducción.
2. **Minutos 5–15**. Presta un ejemplar. Cambia su etiqueta. Intenta seguir su historia usando solo el título. Anota exactamente en qué momento se pierde información.
3. **Minutos 15–20**. Cierra la nota y prueba tu criterio con una foto y dos copias. Abre el contraste al terminar. Deja el dibujo, un contraejemplo y una conclusión en tu cuaderno.

Si te falta una idea, anota la pregunta y la página en la hoja 1 de [[Capas.pdf]]. Baja un nivel en [[Atlas por capas]] o en el [explorador](../campus/Capas.html) y vuelve al mismo paso. [[Estudiar por capas]] explica cómo repetirlo en otras materias.

## Preparación única

Abre en Obsidian la carpeta completa que contiene Inicio.md y estudio.py. En el explorador entra en guia y marca el índice como favorito. Activa Vista previa de página en los complementos principales. Los enlaces funcionan también sin complementos comunitarios.

En una terminal situada en esa misma raíz, comprueba el entorno.

```bash
pwd
python3 --version
python3 -B estudio.py validar
python3 -B estudio.py hoy --privado
```

El panel requiere Python 3.10 o posterior. Abre aula/privado/Mi día.md y márcalo como favorito. Tras la defensa, sustituye el ejemplo por tu resultado real en `python3 estudio.py listo F1 "folio y conclusión"`. Si todavía falta justificar un paso, usa `reintentar`. Puedes seguir [[Antes de programar]] y llevar el registro íntegramente en papel.

## Elige tu entrada después de F7

Para el laboratorio de programación comprueba `cc --version`. Los ejemplos usan una terminal tipo Unix. En Windows puedes usar WSL.

- **Nunca he programado.** Abre [[Ruta - Primeros programas]]. Dibuja el valor de una variable en cada vuelta de un bucle antes de pasar al laboratorio.
- **Puedo leer un bucle.** Abre [[01 · Terminal y primer programa]]. Predice qué imprime el programa cuando el límite vale 4, 1 y 0.
- **Ya programo.** Intenta sin ayuda las pruebas de los tres primeros retos de [[Itinerario]]. Si consigues explicar cada resultado, guarda evidencias reales y avanza hasta la primera dificultad.
- **Hoy necesito otra materia.** Ve directamente a [[13 · Prueba matemática]], [[14 · Física y simulación]] o [[15 · Aprendizaje automático]]. El panel seguirá su propio orden.

## Primer laboratorio de C en 20 minutos

Dedica cinco minutos a dibujar la tabla de i y total. En los diez siguientes copia el ejemplo del primer reto a cuenta.c dentro de una carpeta de práctica y compílalo allí. Reserva cinco para cerrar las notas, reconstruir el bucle y explicar los resultados.

> [!tip]- Resultados para contrastar después
> Con límite 4 se suman 0, 1, 2 y 3. El resultado es 6. Con 1 solo se suma 0. Con 0 el cuerpo nunca se ejecuta. Las dos últimas salidas coinciden por razones diferentes.

Si te queda tiempo, haz [[04 · Laboratorio de compilación]]. Para registrar el intento, vuelve a la raíz y consulta [[05 · Progreso y repasos]].

[[00 · Guía completa|Índice]] · [[02 · Dónde está cada cosa|Siguiente]] · [[Hoy]]
