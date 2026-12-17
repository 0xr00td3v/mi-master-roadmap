[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Sistemas y bajo nivel]]

# ¿Cómo demuestra un parche pequeño que resuelve un problema?

**Base sugerida** · [[11 · Laboratorio xv6]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
El historial explica decisiones que el código actual oculta. Una revisión necesita contexto, un cambio acotado y evidencia reproducible.

Identifica un [[Def · Subsistema|subsistema]] y el [[Def · Commit|commit]] que introdujo una línea que te interese. ¿Qué explicación aporta el mensaje frente al [[Def · Parche|parche]] aislado?

**Lectura focal** · [Linux · preparar cambios](https://docs.kernel.org/process/submitting-patches.html). Busca el mecanismo que explica tu predicción.

## Laboratorio
En una copia local del [[Def · Núcleo|kernel]] sigue una llamada por git grep y git log -p. Contrasta una sección de Documentation con el comportamiento de tu versión en una VM.

## Prueba sin ayuda
¿Qué prueba refutaría tu explicación? Si detectas una discrepancia real, prepara una corrección local y ejecuta la comprobación pertinente.

> [!tip]- Contraste y criterio de salida
> Entrega un informe con commit base, pasos, resultado esperado y real. Revisa MAINTAINERS y scripts/checkpatch.pl para un parche. Si todo coincide, documenta el recorrido sin inventar un fallo.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 12 en [[Manual de estudio]].
