# Del préstamo al disco

[[F5 · Conjuntos y relaciones]] · [[Atlas por capas#SQL|SQL]] · [[Construir sin atajos]] · [[Capas.pdf|Hoja 5]]

## La misma pregunta, en ocho escalas

**¿Qué ejemplares tiene Ana?** Hazlo primero con las fichas de F5. Coloca A=1, B=2 y C=3. Añade 10 000 préstamos ficticios de otro lector. ¿Qué tendría que conservar una biblioteca para localizar a Ana sin revisar cada ficha? ¿Cuánto trabajo nuevo introduce dar de alta un préstamo?

| Capa | Qué desmontar | Comprobación |
|---|---|---|
| Identidad | Dos ejemplares pueden compartir título | Elige una clave por ejemplar |
| Relación | Pares de lector y ejemplar | Filtra por lector y conserva el ejemplar |
| Lenguaje | Una petición declarativa | Cambia una condición y predice las filas |
| Plan | Recorrido de tabla o acceso por índice | Compara EXPLAIN QUERY PLAN |
| Máquina virtual de SQLite | Operaciones de abrir, avanzar y emitir | Busca ResultRow y distingue Rewind de una búsqueda |
| Árbol y página | Claves ordenadas, celdas e hijos | Dibuja separadores y sigue una clave |
| Archivo y sistema operativo | Página del archivo, cachés y lecturas | Interpreta la cabecera y calcula el desplazamiento |
| Soporte físico | El controlador traduce bloques lógicos | Explica por qué una dirección en el archivo no identifica una celda de flash |

La motivación histórica de [[codd-1970]] es independizar la descripción lógica del acceso físico. SQL es un lenguaje. SQLite es una implementación concreta. Otros motores pueden escoger estructuras diferentes.

## Dos recorridos manuales

Crea las tarjetas (1,Ana), (2,Ana), (3,Luis), (4,Otro). Busca por lector una vez sin índice. Después crea un directorio ordenado con una entrada por par (lector, identificador). Busca el primer «Ana» y recorre las coincidencias consecutivas. ¿Qué cambia cuando el préstamo 2 pasa a Luis? Dibuja ambas actualizaciones.

Para entender un [[Atlas por capas#Árbol B|árbol B]] imagina un nodo con separadores 10, 20 y 30. Busca la clave 27. ¿A cuál de cuatro intervalos corresponde? Si cada visita a un nodo exige consultar una página, ¿por qué importaría cuántos hijos caben? Este modelo separa rangos. El formato real distingue árboles de tablas e índices.

## Contraste ejecutable

```sql
SELECT ejemplar FROM pago WHERE lector = 'Ana' ORDER BY ejemplar;
```

Desde la raíz, ejecuta `python3 campus/laboratorios/prestamos.py`. Crea una base temporal, compara resultados, muestra el plan, lista instrucciones, comprueba un valor NULL y lee los primeros 100 bytes del archivo. La base se descarta al terminar. No toca tus datos. El plan depende de versión, esquema y estadísticas.

> [!tip]- Qué buscar
> Los dos recorridos deben devolver 1 y 2 en ese orden. Un cambio de SCAN a SEARCH señala una estrategia alternativa. El índice puede cubrir la consulta porque en esta tabla INTEGER PRIMARY KEY coincide con rowid. No deduzcas una aceleración sin medir. Los bytes en posiciones 16 y 17 codifican en orden grande el tamaño de página. El valor especial 1 representa 65 536 bytes. La página n empieza en (n−1) por el tamaño.

**Variante**. Cambia el segundo «Ana» a «Luis» y ajusta la predicción antes de editar la prueba. Examina por separado «multa igual a cero» y «multa desconocida». Relaciona el resultado con [[F3 · Lógica y condiciones]]. Repite la consulta sin ORDER BY y explica por qué observar el mismo orden no lo garantiza.

## Bajar más y saber cuándo regresar

Una página de SQLite y una [[Def · Página|página de memoria virtual]] pertenecen a abstracciones distintas aunque ambas midan 4096 bytes en tu máquina. Una consulta puede hallar la página en la caché privada del motor. Una lectura de archivo puede satisfacerse en la caché del sistema operativo. La salida de EXPLAIN no te dice qué dispositivo atendió la lectura. Sigue [[Del puntero a la memoria física]] si necesitas entender la traducción.

**Defensa** · Sin mirar, traza un cambio que modifique el coste sin modificar los identificadores, otro que modifique el significado y uno que solo altere la representación física. Compara [planificador §1.3](https://www.sqlite.org/queryplanner.html#lookup_by_index), [arquitectura](https://www.sqlite.org/arch.html), [formato §§1.2 y 1.6](https://www.sqlite.org/fileformat2.html) y [códigos de operación](https://www.sqlite.org/opcode.html).
