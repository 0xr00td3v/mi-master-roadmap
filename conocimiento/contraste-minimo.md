# ¿Dos colores que parecen distintos mantienen el texto legible?

Compara texto con luminancia relativa 0,20 sobre fondos de luminancia 1 y 0. Decide qué combinación supera 4,5 a 1.

## Razón de luminancia

Ordena las luminancias de mayor a menor y divide la mayor más 0,05 por la menor más 0,05. Resultan 4,2 y 5. Para texto normal sujeto al criterio AA, la segunda combinación alcanza 4,5 y la primera queda debajo. No redondees un valor insuficiente para aprobarlo.

## Del color al número

En sRGB hay que normalizar y linealizar los canales antes de ponderarlos por 0,2126, 0,7152 y 0,0722. Evalúa el color efectivo tras la transparencia. Un enlace con subrayado conserva otra señal además del color. El foco requiere su propia revisión de accesibilidad.

## Evidencia de dominio

Adjunta la relación calculada para texto, enlace, texto secundario y foco. Revisa también en escala de grises.
