"""Ejecuta este archivo con Python 3. Usa cantidades enteras iguales o mayores que cero."""
personas = 2
tazas = 5
if personas > tazas:
    print(personas - tazas)
else:
    print(0)

# Para probar la misma regla varias veces le damos un nombre.
def faltan(personas, tazas):
    if personas > tazas:
        return personas - tazas
    return 0

# En cada fila escribimos personas, tazas y resultado esperado.
casos = [(0, 0, 0), (4, 0, 4), (3, 3, 0), (4, 3, 1), (2, 5, 0)]
for personas, tazas, esperado in casos:
    resultado = faltan(personas, tazas)
    if resultado != esperado:
        raise AssertionError((personas, tazas, esperado, resultado))
    print(personas, "personas y", tazas, "tazas. Faltan", resultado)
