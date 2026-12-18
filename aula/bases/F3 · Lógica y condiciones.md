# ¿Qué autoriza un préstamo?

[[F2 · Evidencia y modelos|Anterior]] · [[Antes de programar]] · [[F4 · Número y representación|Siguiente]]

Una biblioteca permite prestar un ejemplar si y solo si está disponible y el lector tiene credencial vigente. Dibuja las cuatro situaciones posibles antes de poner símbolos.

## De una frase a una regla

Una proposición admite verdadero o falso en el modelo clásico. Escribe D para «está disponible» y V para «la credencial está vigente». La conjunción D ∧ V exige ambas. La disyunción inclusiva D ∨ V acepta al menos una. La negación ¬D cambia el valor de D. Usa 1 y 0 como etiquetas de verdad.

| D | V | D ∧ V | D ∨ V | ¬(D ∧ V) |
|---|---|---|---|---|
| 0 | 0 | | | |
| 0 | 1 | | | |
| 1 | 0 | | | |
| 1 | 1 | | | |

> [!tip]- Contraste
> En orden de arriba abajo salen 0001, 0111 y 1110. La última columna coincide con ¬D ∨ ¬V. Compruébalo fila por fila. Una tabla completa decide la equivalencia para estas dos variables booleanas.

## Desmonta una implicación

«Si hubo préstamo autorizado, había credencial vigente» describe una condición necesaria. ¿Basta la credencial? Construye el caso que lo desmiente. Después intenta negar «todos los ejemplares están disponibles». Un solo ejemplar prestado alcanza. Decir que todos están prestados sería afirmar demasiado.

## Dónde deja de servir el modelo

Si la ficha está borrada, desconocer D difiere de haber comprobado que es falsa. Anota la política que adoptarías. Más adelante compara con NULL en [[Del préstamo al disco]].

**Origen** · Boole expresó razonamientos mediante operaciones algebraicas en el siglo XIX. [[shannon-1938]] conecta el cálculo lógico con circuitos de conmutación. Dibuja dos interruptores en serie y luego en paralelo. ¿Qué columnas representan?

**Defensa F3** · Redacta una política nueva que permita una excepción, construye su tabla y encuentra una fila donde cambie la decisión. Lectura opcional en [[SWE 17.1 - Lógica básica]] y [[lehman-mcs]].
