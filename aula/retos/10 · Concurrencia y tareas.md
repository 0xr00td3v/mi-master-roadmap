[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Concurrencia]]

# ¿Cómo se pierde una actualización?

**Base sugerida** · [[09 · Páginas y traducción]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Leer, incrementar y guardar son pasos separados. Dos trabajadores pueden leer el mismo valor. En C una [[Def · Carrera de datos|carrera]] sobre un entero ordinario tiene [[Def · Comportamiento indefinido|comportamiento indefinido]].

Cada [[Def · Hilo|hilo]] debe usar el mismo [[Def · Mutex|mutex]] al consultar o modificar el estado compartido. Compara el acceso al contador con el acceso al [[Def · Búfer|búfer]].

**Lectura focal** · [OSTEP 28 · locks](https://pages.cs.wisc.edu/~remzi/OSTEP/threads-locks.pdf). Busca el mecanismo que explica tu predicción.

## Laboratorio
Intercala dos incrementos en papel. Implementa una cola de tareas con mutex y dos consumidores con pthreads. Compila con -pthread.

## Prueba sin ayuda
¿Puede quedar un consumidor esperando al cerrar la cola?

> [!tip]- Contraste y criterio de salida
> Usa un predicado en bucle y notifica el cierre. Verifica que cada identificador se procesa exactamente una vez, también con cero tareas.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 10 en [[Manual de estudio]].
