[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Ruta - Sistemas operativos en profundidad]]

# ¿Cómo entra una llamada al sistema en el kernel?

**Base sugerida** · [[10 · Concurrencia y tareas]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
El programa usa un stub que prepara registros. Una trampa transfiere el control al núcleo y un despachador selecciona el manejador.

**Lectura focal** · [MIT · código de xv6](https://github.com/mit-pdos/xv6-riscv). Busca el mecanismo que explica tu predicción.

## Laboratorio
Con la versión y herramientas RISC-V del curso arranca make qemu. Sigue getpid por user/usys.pl, kernel/trap.c, kernel/syscall.c y kernel/sysproc.c.

## Prueba sin ayuda
Predice el resultado de getpid antes y después de fork. Escribe un programa de usuario para probarlo.

> [!tip]- Contraste y criterio de salida
> Entrega un diagrama con el registro del número de llamada y el del retorno, versión de Git y salida. Distingue padre e hijo.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 11 en [[Manual de estudio]].
