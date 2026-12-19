# 06 · Grafo de conocimiento

## Qué hay hoy

| Vista | Implementación | Problema |
|---|---|---|
| Grafo local (“Conexiones”) | `web/estudiar.mjs:localGraph()`: SVG con los nodos en círculo fijo y 8 vecinos como máximo | Mezcla nueve fuentes de relación en `neighbors()` (requiere, relaciones, base/debajo/ayuda de `ideas.tsv`, padre, pasos, hijos, enlaces, aplicaciones y enlaces entrantes) sin distinguir el tipo. Incluye páginas que no son conceptos (“Glosario”). Sin física, arrastre ni zoom. Etiquetas cortadas a 11 caracteres |
| “Mapa conceptual” lateral | dagre, con las relaciones de `ideas.tsv` | Es un segundo grafo con otras relaciones en la misma página |
| Grafo global | `web/vistas.mjs:graph()` con dagre por capas | Solo 107 “ideas”, no las 182 fichas. Ilegible: aristas que cruzan toda la pantalla (captura `13`) |

## Tres vistas, tres preguntas

| Vista | Pregunta que responde | Relaciones | Diseño |
|---|---|---|---|
| **Local** (margen del artículo) | ¿Con qué está conectado esto? | Todas, con estilo por tipo | Fuerzas (d3-force), profundidad 1, opcionalmente 2 |
| **Global** (Explorar) | ¿Cómo está organizado el conocimiento? | Pertenencia a área más enlaces | Fuerzas agrupadas por área, con colores por rama |
| **Pedagógica** (“¿Qué necesito antes?”) | ¿En qué orden aprendo esto? | **Solo `requiere`** (y `recomienda` en gris) | **Árbol o lista sangrada, no fuerzas**: el orden es la información |

La vista pedagógica **no debe ser un grafo de fuerzas**. Un diseño de fuerzas pierde la dirección, y la dirección es justo lo que importa. Un árbol sangrado como el de tu ejemplo es la forma correcta: legible, imprimible y accesible por teclado.

## Qué relaciones tienen sentido pedagógico

| Relación | ¿Ordena el estudio? | Uso |
|---|---|---|
| `requiere` | **Sí** | Sin esto no se entiende el concepto. Grafo acíclico, validado |
| `recomienda` | No (orden suave) | Ayuda, pero se puede estudiar sin ello |
| `se_aplica_en` | No | Motivación: ¿para qué sirve? |
| `mecanismo` (cómo funciona por debajo) | No | Profundización opcional: puntero → memoria virtual |
| `contrasta_con` | No | Evitar confusiones: continuidad frente a diferenciabilidad |
| `parte_de` | No | Composición: ALU como parte de la CPU |
| Enlace de Wikipedia o wikilink suelto | **Nunca** | Solo asociación |

Estado personal sobre cada nodo (desde `eventos.db`): sin empezar · en curso · demostrado · repaso vencido · consolidado. “Comprendido” no es un estado: solo cuenta lo que tiene evidencia.

## Árboles reales calculados con los datos actuales

Generados desde `conceptos/*.md` con el script `herramientas/arboles.py` de esta auditoría:

```text
Derivada
├── Límite
│   ├── Función → Relación → Conjunto → Objeto
│   ├── Distancia → Número natural → Conjunto → Objeto      ✗ debería pasar por Número real y Valor absoluto
│   └── Cuantificador → Proposición, Conjunto
└── Fracción → Número natural, División → Multiplicación → Suma …

Puntero
├── Objeto
└── Memoria → Byte → Bit → Número natural …, Estado → Modelo
                                                     ✗ faltan Dirección, Tipo, Array

Aprendizaje automático
├── Función → Relación → Conjunto
└── Muestra estadística → Conjunto, Modelo
                                                     ✗ faltan Probabilidad, Vector/Matriz, Derivada/Gradiente, Optimización
```

Corrección propuesta para Derivada, que coincide con tu ejemplo y con el orden de OpenStax Calculus Vol. 1, capítulos 1–3:

```text
Derivada
├── Límite                       requiere
│   ├── Función                  requiere
│   │   └── Relación → Conjunto
│   ├── Número real              requiere
│   │   └── Fracción → Número natural
│   ├── Valor absoluto / distancia en ℝ
│   └── Cuantificador → Proposición
└── Pendiente de una recta       recomienda
```

Métricas del grafo actual: profundidad máxima 9 y mediana 3; 63 raíces, de las cuales **62 están aisladas** (sin requisitos ni dependientes). Son las Def importadas sin conectar.

## Tecnología

| Opción | Escala razonable | Veredicto |
|---|---|---|
| SVG con d3-force | Hasta unos 300–500 nodos con etiquetas | **Grafo local**: simple, accesible, estilizable con CSS |
| Canvas 2D con d3-force | Unos 2.000–5.000 nodos | Opción D para el global, si no se usa Quartz |
| PixiJS (WebGL) con d3-force | Decenas de miles de nodos | Lo que usa Quartz; **global** si gana la opción C |
| Sigma.js con Graphology | 10.000–100.000 nodos, con layouts en web worker | Solo si algún día hubiera 50.000 nodos |
| Cytoscape.js | Bueno para análisis con layouts jerárquicos | Pesado para lo que se necesita |
| dagre (el actual) | Árboles pequeños | Mantener **solo** para el árbol pedagógico, o sustituirlo por una lista sangrada |

**Mediciones frente a estimaciones.** Las cifras de escala de la tabla son **estimaciones** basadas en el tipo de renderizado y en la documentación de cada librería. No se midieron aquí. Lo único medido es el estado actual: 107 nodos y 163 aristas con dagre, legible solo con zoom.

**Plan de rendimiento según el tamaño:**

- **1.000 nodos** (todo Atlas en unos años): Pixi o canvas, sin trucos.
- **10.000 nodos** (si se importan los temas o Wikidata): agrupar por área por defecto, expandir con clic y filtrar por rama.
- **50.000 nodos:** no tiene sentido pedagógico mostrarlos a la vez. Se usan búsqueda, filtros y carga progresiva por vecindad.

## Requisitos de interacción del grafo local

Arrastrar, zoom, desplazamiento, hover que resalta vecinos, clic que navega, profundidad 1 o 2, ampliado (alternar diseño, no API de pantalla completa), temas claro y oscuro, lista textual equivalente para lector de pantalla y teclado (Tab entre nodos, Enter abre), y modo estático cuando `prefers-reduced-motion` está activo.

Con la opción C, casi todo esto viene en el plugin de grafo de Quartz. Lo que **sí** es propio es el árbol pedagógico: una página generada por el motor (`Prerrequisitos de X.md`) a partir de `requiere`.

## Lo que no se construyó

No se hizo un prototipo visual del grafo de fuerzas. El árbol pedagógico sí se calculó con datos reales; está arriba y lo genera `herramientas/arboles.py`.
