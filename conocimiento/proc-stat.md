# ¿Cómo se obtiene un porcentaje instantáneo a partir de contadores acumulados?

Observa dos capturas. En el intervalo user aumenta 30, system 10, idle 50 e iowait 10. Los demás campos no cambian. Calcula dos indicadores según el tratamiento de la espera.

## Ventana de observación

Los campos de la línea cpu acumulan tiempo desde el arranque. Resta dos lecturas de la misma línea y suma las diferencias desde user hasta steal. guest y guest_nice ya están incluidos en user y nice. Sumarlos otra vez sesgaría el denominador. Evita sumar a la vez la línea global y las de cada procesador.

## Elección de la métrica

Con 100 unidades totales y 50 de idle, el tiempo distinto de idle representa 50 %. Si excluyes además iowait resulta 40 %. Expón la definición y el tiempo de espera por separado. El kernel advierte que iowait puede disminuir y que su interpretación por CPU es ambigua.

## Casos límite

Si el total no avanza, declara la muestra insuficiente. Comprueba los retrocesos antes de restar contadores sin signo. Ante una discontinuidad vuelve a establecer la línea base y registra el motivo. Una única lectura inicial no mide el último intervalo.

## Evidencia de dominio

Guarda el intervalo, la convención de inactividad y pruebas de reinicio, entrada truncada y dos muestras idénticas.
