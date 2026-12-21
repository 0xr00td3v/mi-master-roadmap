# ¿Por qué una alarma precisa puede generar tantas falsas alertas?

De 1000 sucesos, 10 son incidentes. Una alarma identifica 9 incidentes y marca también 99 sucesos normales. Estima la proporción de alertas que son incidentes reales.

## Cambiar el denominador

El detector reconoce 9 de 10 incidentes. Al observar una alarma ya no eliges entre los diez incidentes, sino entre 108 alertas. La fracción relevante es 9/108, alrededor del 8,33 %. El condicionamiento restringe el conjunto de referencia.

## Prueba de sensibilidad

Eleva los incidentes a 100 de 1000 conservando sensibilidad de 90 % y tasa de falsas alarmas de 10 %. Obtendrás 90 verdaderas y 90 falsas. El valor predictivo sube al 50 %. Mide por separado el coste de ignorar un incidente y de investigar una falsa alarma.

## Evidencia de dominio

Reconstruye la tabla de contingencia y explica el efecto de cambiar la prevalencia sin cambiar las tasas condicionales.
