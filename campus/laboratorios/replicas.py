"""Modelo local de tres copias, un cliente escritor y números de versión crecientes."""
from itertools import combinations


def consultar(copias, disponibles, minimo):
    if len(disponibles) < minimo:
        return "sin suficientes respuestas"
    version, estado = max(copias[k] for k in disponibles[:minimo])
    return f"v{version} · {estado}"


def prueba():
    copias = dict.fromkeys("ABC", (0, "libre"))
    for k in "AB":
        copias[k] = (1, "prestado")
    for orden in ("CAB", "ABC", "BC", "C"):
        for minimo in (1, 2):
            print(orden, "mínimo", minimo, consultar(copias, orden, minimo))
    for par in combinations(copias, 2):
        assert consultar(copias, par, 2) == "v1 · prestado"
    assert consultar(copias, "C", 1) == "v0 · libre"
    assert consultar(copias, "C", 2) == "sin suficientes respuestas"


if __name__ == "__main__":
    prueba()
