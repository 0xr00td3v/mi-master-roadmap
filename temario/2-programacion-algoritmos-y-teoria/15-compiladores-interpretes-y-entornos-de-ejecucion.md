---
area: 15
base: 11, 12, 14
nota: Para generar código nativo, añade la sección ISA de 19.
prueba: Crea un intérprete con variables, funciones y errores con posición. Ejecuta los mismos programas en un intérprete de árbol y una máquina de pila.
materiales: 138, 140, 139, 118
---
# Compiladores, intérpretes y entornos de ejecución

- Análisis léxico
  - 1 · Caracteres y tokens
  - 2 · Escáner por estados
  - 3 · Reglas y prioridades
  - 4 · Unicode y análisis incremental
  - 5 · Medir recuperación de texto incompleto
  - Token | Lexical analysis
  - Autómata del analizador léxico | Lexical analysis
- Sintaxis
  - 1 · Expresiones y árboles
  - 2 · Descenso recursivo
  - 3 · Precedencia y asociatividad
  - 4 · LR y recuperación de errores
  - 5 · Comparar análisis incremental y completo
  - Árbol de sintaxis abstracta | Abstract syntax tree
  - Analizador descendente recursivo | Recursive descent parser
  - Analizador LL | LL parser
  - Analizador LR | LR parser
- Análisis semántico
  - 1 · Tabla de símbolos
  - 2 · Resolución de nombres
  - 3 · Comprobación de tipos
  - 4 · Análisis de flujo de datos
  - 5 · Evaluar precisión de diagnósticos
- Representación intermedia
  - 1 · Árbol abstracto
  - 2 · Código de tres direcciones
  - 3 · Grafo de control
  - 4 · SSA y dominadores
  - 5 · Comparar representaciones en una optimización
  - Forma SSA | Static single-assignment form
  - LLVM
- Optimización
  - 1 · Plegado de constantes
  - 2 · Código muerto
  - 3 · Optimización de bucles
  - 4 · Vectorización y aliasing
  - 5 · Comprobar preservación semántica
  - Propagación de constantes | Constant folding
  - Eliminación de código muerto | Dead-code elimination
  - Asignación de registros | Register allocation
- Generación
  - 1 · Máquina de pila
  - 2 · Bytecode
  - 3 · Selección de instrucciones
  - 4 · Asignación de registros y ABI
  - 5 · Medir calidad del código emitido
  - Compilación justo a tiempo | Just-in-time compilation
- Ejecución
  - 1 · Marcos de llamada
  - 2 · Clausuras
  - 3 · Recolección de basura
  - 4 · JIT y desoptimización
  - 5 · Comparar pausas y rendimiento
  - Intérprete | Interpreter (computing)
  - Máquina virtual | Virtual machine
  - Registro de activación | Call stack
  - Formato ELF | Executable and Linkable Format
  - Carga dinámica | Dynamic linker
