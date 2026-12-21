"""Oráculos para contrastar una solución propia. Solo datos sintéticos y memoria local."""
from math import exp, sqrt
from collections import OrderedDict


def sumar(a, b, ancho=4):
    resultado = acarreo = 0
    for i in range(ancho):
        x, y = (a >> i) & 1, (b >> i) & 1
        resultado |= (x ^ y ^ acarreo) << i
        acarreo = (x & y) | ((x ^ y) & acarreo)
    return resultado, acarreo


def traducir(direccion, tabla, escritura=False):
    pagina, desplazamiento = divmod(direccion, 4096)
    marco, modificable = tabla[pagina]
    if escritura and not modificable:
        raise PermissionError(pagina)
    return marco * 4096 + desplazamiento


def aciertos(traza, capacidad):
    cache = OrderedDict()
    total = 0
    for pagina in traza:
        if pagina in cache:
            total += 1
            cache.move_to_end(pagina)
        else:
            cache[pagina] = True
            if len(cache) > capacidad:
                cache.popitem(last=False)
    return total


def mensajes(fragmentos):
    pendientes = bytearray()
    for bloque in fragmentos:
        pendientes.extend(bloque)
        while pendientes and len(pendientes) >= pendientes[0]+1:
            fin = pendientes[0]+1
            yield bytes(pendientes[1:fin])
            del pendientes[:fin]
    if pendientes:
        raise EOFError("Mensaje incompleto")


def causal(consultas, claves, valores):
    if not len(consultas) == len(claves) == len(valores):
        raise ValueError("Longitudes incompatibles")
    for i, q in enumerate(consultas):
        fila = [sum(a*b for a,b in zip(q,k,strict=True))/sqrt(len(q)) for k in claves[:i+1]]
        pico = max(fila)
        pesos = [exp(x-pico) for x in fila]
        yield sum(w*v for w,v in zip(pesos,valores))/sum(pesos)


if __name__ == "__main__":
    from math import log
    print("Aritmética", sumar(15,1), sumar(7,1))
    print("Dirección", hex(traducir(0x3A7C, {3:(9,False)})))
    print("TLB", [aciertos([3,4,3,5,4], c) for c in [2,3]])
    print("Flujo", list(mensajes([b"\x03A", b"BC\x03DE", b"F"])))
    print("Atención", list(causal([[1],[1]], [[0],[log(3)]], [2,10])))
