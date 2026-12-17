[[Hoy]] · [[Itinerario]] · [[Catálogo]] · [[Glosario]] · [[Ruta - Programar con método]]

# ¿Qué debe garantizar quien llama a tu función?

**Base sugerida** · [[01 · Terminal y primer programa]] · Un bloque de 45–90 min por sesión. Divide el laboratorio si hace falta.

## Antes de consultar
Responde en papel y anota una predicción que puedas comprobar.

## Idea clave
Una [[Def · Cadena de C|cadena de C]] acaba en un [[Def · Byte|byte]] cero. Un [[Def · Puntero|puntero]] solo proporciona una dirección, sin garantizar un terminador ni una longitud. Un límite explícito permite acotar las lecturas si el llamador garantiza ese espacio.

Usa el [[Def · Cortocircuito|cortocircuito]] para proteger la lectura. Dibuja el puntero sobre la primera celda y avanza hasta el límite.

**Lectura focal** · [Beej · arrays y cadenas](https://beej.us/guide/bgc/html/split/). Busca el mecanismo que explica tu predicción.

## Laboratorio
Implementa longitud_acotada(const char *s, size_t n). Detente en cero o al alcanzar n. Prueba una cadena vacía y un [[Def · Array|array]] de tres letras sin terminador.

## Prueba sin ayuda
¿Qué cambia si compruebas s[i] antes de i < n?

> [!tip]- Contraste y criterio de salida
> Demuestra con assert que el array de tres letras devuelve 3 con límite 3 y 2 con límite 2. Explica el caso n igual a cero.

Guarda tu prueba en [[Bitácora de laboratorio]] o en tu proyecto. Para registrar el resultado usa el número 2 en [[Manual de estudio]].

**Para profundizar** · [[Del puntero a la memoria física]]
