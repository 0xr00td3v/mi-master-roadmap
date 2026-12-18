# Laboratorios de sistemas

[[Campus]] · [[Proyectos externos y Git]] · [[Itinerario]]

## Laboratorio A · contador en C

Genera el proyecto externo, ejecuta make test e identifica qué caso detectaría tratar la entrada como una cadena. Antes de mirar el resultado predice el tamaño de una ñ en UTF-8. Compara `printf 'ñ' | ./contador` con `printf 'n' | ./contador`. Comprueba que el salto final cambia el recuento. Reimplementa el lector con fread y bloques de 64 bytes. Agrega casos de 63, 64 y 65 bytes. Acepta la variante si ambas implementaciones coinciden incluido un byte cero y explicas la diferencia entre EOF y un error de lectura.

## Laboratorio B · arquitectura y compilador

Usa [[04 · Laboratorio de compilación]]. Compila también con -O0 y -O2, compara la función main en objdump y explica qué operaciones observables se preservan. Después escribe un intérprete en C de números de una cifra, suma y producto. La regla expresión agrupa términos separados por suma y cada término agrupa factores separados por producto. Dibuja el árbol de 2+3*4. Debe dar 14. Rechaza 2+ y caracteres restantes y explica cómo añadir paréntesis. Amplía con [[06 · Procesador de juguete]] y [[07 · Lógica digital]].

## Laboratorio C · leer antes de cambiar

Trabaja en copias externas. Guarda el resultado de git rev-parse HEAD. Usa git grep para localizar el símbolo de entrada, git log -p para una decisión y git blame sobre pocas líneas para encontrar su contexto. Los nombres pueden cambiar entre versiones.

| Proyecto | Punto de entrada y pregunta | Experimento y criterio de cierre |
|---|---|---|
| [Linux](https://github.com/torvalds/linux) | Busca SYSCALL_DEFINE0(getpid) en kernel/sys.c y compara con xv6 | En una VM de desarrollo traza padre e hijo. Explica la diferencia entre PID del proceso y el identificador de hilo. No reemplaces tu kernel de uso diario. |
| [LLVM](https://github.com/llvm/llvm-project) | Sigue el [tutorial Kaleidoscope](https://llvm.org/docs/tutorial/MyFirstLanguageFrontend/index.html) desde lexer a AST | Con clang -S -emit-llvm sobre una función suma compara la IR a -O0 y -O2. Señala la operación y las cargas que desaparecen en tu versión. |
| [SQLite](https://github.com/sqlite/sqlite) | Sigue sqlite3_prepare_v2 en src/prepare.c y sqlite3_step en src/vdbeapi.c | Ejecuta la práctica siguiente. Describe cuándo se prepara y cuándo se avanza una fila. |
| [CPython](https://github.com/python/cpython) | Sigue len en Python/bltinmodule.c y PyObject_Size en Objects/abstract.c | Implementa un objeto con __len__ que devuelva 3 y después −1. Predice el ValueError y localiza dónde se valida en tu versión. |

### SQLite sin instalación adicional

```python
import sqlite3
db = sqlite3.connect(":memory:")
db.execute("CREATE TABLE libro(id INTEGER, titulo TEXT)")
db.executemany("INSERT INTO libro VALUES (?, ?)", ((i, str(i)) for i in range(1000)))
for index in (False, True):
    if index:
        db.execute("CREATE INDEX por_id ON libro(id)")
    sql = "SELECT titulo FROM libro WHERE id=417"
    print(db.execute("EXPLAIN QUERY PLAN " + sql).fetchall())
    assert db.execute(sql).fetchall() == [("417",)]
db.close()
```

Conserva ambos planes. Explica el cambio entre SCAN y SEARCH si aparece. Un plan diferente por sí solo no demuestra una aceleración medida.

## Contribución gradual

Empieza reproduciendo un ejemplo documentado. Después mejora una prueba o corrige una discrepancia demostrable en una copia. Consulta CONTRIBUTING, las políticas de autoría y las instrucciones específicas antes de enviar. Para Linux sigue [[12 · Primera contribución a Linux]] y el canal del mantenedor. Presenta el caso mínimo, el cambio y su verificación. No envíes parches artificiales solo para aumentar el número de contribuciones.
